import { useCallback, useEffect, useRef, useState } from 'react';
import { LANGUAGES } from '../config/languages';
import { VoiceLocaleManager } from '../services/VoiceLocaleManager';
import { LanguageCode, VoiceState } from '../types/health';

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onstart?: (() => void) | null;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort?: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function useVoiceEngine(
  language: LanguageCode,
  onTranscriptCommand: (phrase: string) => void
) {
  const [voiceState, setVoiceState] = useState<VoiceState>('IDLE');
  const [muted, setMuted] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [speakingSeconds, setSpeakingSeconds] = useState(0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const voiceStateRef = useRef<VoiceState>('IDLE');
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const onCommandRef = useRef(onTranscriptCommand);
  onCommandRef.current = onTranscriptCommand;

  const setStrictState = useCallback((next: VoiceState) => {
    voiceStateRef.current = next;
    setVoiceState(next);
  }, []);

  const isRecognitionSupported = Boolean(getSpeechRecognitionCtor());
  const isSynthesisSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    if (!isSynthesisSupported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) {
        setVoices(list);
      }
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, [isSynthesisSupported]);

  // Failsafe timer: tracks how long assistant has been speaking
  useEffect(() => {
    if (voiceState !== 'SPEAKING') {
      setSpeakingSeconds(0);
      return;
    }
    const interval = window.setInterval(() => {
      setSpeakingSeconds((sec) => sec + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [voiceState]);

  const stopRecognitionOnly = useCallback((useAbort = false) => {
    const active = recognitionRef.current;
    recognitionRef.current = null;
    if (!active) return;
    active.onstart = null;
    active.onresult = null;
    active.onerror = null;
    active.onend = null;
    try {
      if (useAbort && typeof active.abort === 'function') {
        active.abort();
      } else {
        active.stop();
      }
    } catch {
      // Ignore stop errors
    }
  }, []);

  const cancelSpeechSynthesisOnly = useCallback(() => {
    const activeUtterance = utteranceRef.current;
    utteranceRef.current = null;
    if (activeUtterance) {
      activeUtterance.onstart = null;
      activeUtterance.onend = null;
      activeUtterance.onerror = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    cancelSpeechSynthesisOnly();
    if (voiceStateRef.current === 'SPEAKING') {
      setStrictState('IDLE');
    }
  }, [cancelSpeechSynthesisOnly, setStrictState]);

  const stopListening = useCallback(() => {
    stopRecognitionOnly();
    if (voiceStateRef.current === 'LISTENING') {
      setStrictState('IDLE');
    }
  }, [setStrictState, stopRecognitionOnly]);

  useEffect(() => {
    const syncedLocale = VoiceLocaleManager.getLocale(language);

    if (recognitionRef.current) {
      recognitionRef.current.lang = syncedLocale;
    }
    if (utteranceRef.current) {
      utteranceRef.current.lang = syncedLocale;
    }

    if (voiceStateRef.current === 'LISTENING') {
      stopRecognitionOnly(true);
      setStrictState('IDLE');
    }
  }, [language, setStrictState, stopRecognitionOnly]);

  const startListening = useCallback(
    (overrideLang?: LanguageCode) => {
      const targetLang = typeof overrideLang === 'string' ? overrideLang : language;
      const errMsgs = LANGUAGES[targetLang].voiceErrors;

      setVoiceError(null);

      // Interrupt feature: detach utterance callbacks BEFORE cancelling so onend doesn't revert LISTENING -> IDLE
      if (voiceStateRef.current === 'SPEAKING' || utteranceRef.current) {
        cancelSpeechSynthesisOnly();
      }

      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        setStrictState('IDLE');
        setVoiceError(errMsgs.unsupported);
        return;
      }

      const beginRecognition = (locale: string, allowFallback: boolean) => {
        try {
          stopRecognitionOnly(true);
          const recognition = new Ctor();
          recognition.lang = locale;
          recognition.interimResults = false;
          recognition.maxAlternatives = 1;
          recognition.continuous = false;

          let gotResult = false;

          recognition.onstart = () => {
            recognition.lang = locale;
          };

          recognition.onresult = (event) => {
            recognition.lang = locale;
            gotResult = true;
            const spoken = event.results?.[0]?.[0]?.transcript?.trim() || '';
            stopRecognitionOnly();
            if (spoken) {
              setStrictState('PROCESSING');
              setTranscript(spoken);
              onCommandRef.current(spoken);
              // If the command handler did not trigger speak(), ensure we return to IDLE
              if (voiceStateRef.current === 'PROCESSING') {
                setStrictState('IDLE');
              }
            } else {
              setStrictState('IDLE');
            }
          };

          recognition.onerror = (event) => {
            if (event.error === 'language-not-supported' && allowFallback && locale !== 'en-IN') {
              stopRecognitionOnly(true);
              beginRecognition('en-IN', false);
              return;
            }
            if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
              setVoiceError(errMsgs.blocked);
            } else if (event.error !== 'no-speech' && event.error !== 'aborted') {
              setVoiceError(errMsgs.unclear);
            }
            stopRecognitionOnly();
            if (voiceStateRef.current === 'LISTENING') {
              setStrictState('IDLE');
            }
          };

          recognition.onend = () => {
            if (recognitionRef.current === recognition) {
              recognitionRef.current = null;
            }
            if (!gotResult && voiceStateRef.current === 'LISTENING') {
              setStrictState('IDLE');
            }
          };

          recognitionRef.current = recognition;
          setStrictState('LISTENING');
          recognition.lang = locale;
          recognition.start();
        } catch {
          stopRecognitionOnly(true);
          setStrictState('IDLE');
          setVoiceError(errMsgs.failedStart);
        }
      };

      const initialLocale = VoiceLocaleManager.getLocale(targetLang);
      beginRecognition(initialLocale, initialLocale !== 'en-IN');
    },
    [cancelSpeechSynthesisOnly, language, setStrictState, stopRecognitionOnly]
  );

  const speak = useCallback(
    (text: string, callback?: () => void, overrideLang?: LanguageCode) => {
      const targetLang = typeof overrideLang === 'string' ? overrideLang : language;

      // Rule 1: While SPEAKING, speech recognition MUST be OFF
      stopRecognitionOnly(true);
      cancelSpeechSynthesisOnly();

      if (muted || !isSynthesisSupported || !text.trim()) {
        setStrictState('IDLE');
        if (callback) callback();
        return;
      }

      try {
        const speechSynthesisUtterance = new SpeechSynthesisUtterance(text);
        speechSynthesisUtterance.lang = VoiceLocaleManager.getLocale(targetLang);
        speechSynthesisUtterance.rate = 0.95;
        speechSynthesisUtterance.pitch = 1.0;

        const availableVoices = voices.length > 0 ? voices : window.speechSynthesis.getVoices();
        const matchedVoice = VoiceLocaleManager.findBestVoice(availableVoices, targetLang);

        if (matchedVoice) {
          speechSynthesisUtterance.voice = matchedVoice;
        }

        let finished = false;
        const handleDone = () => {
          if (finished) return;
          finished = true;
          if (utteranceRef.current === speechSynthesisUtterance) {
            utteranceRef.current = null;
          }
          setStrictState('IDLE');
          if (callback) {
            callback();
          }
        };

        utteranceRef.current = speechSynthesisUtterance;
        setStrictState('SPEAKING');

        speechSynthesisUtterance.onstart = () => {
          speechSynthesisUtterance.lang = VoiceLocaleManager.getLocale(targetLang);
        };
        speechSynthesisUtterance.onend = () => {
          speechSynthesisUtterance.lang = VoiceLocaleManager.getLocale(targetLang);
          handleDone();
        };
        speechSynthesisUtterance.onerror = () => {
          speechSynthesisUtterance.lang = VoiceLocaleManager.getLocale(targetLang);
          handleDone();
        };

        speechSynthesisUtterance.lang = VoiceLocaleManager.getLocale(targetLang);
        window.speechSynthesis.speak(speechSynthesisUtterance);
      } catch {
        utteranceRef.current = null;
        setStrictState('IDLE');
        if (callback) callback();
      }
    },
    [
      cancelSpeechSynthesisOnly,
      isSynthesisSupported,
      language,
      muted,
      setStrictState,
      stopRecognitionOnly,
      voices,
    ]
  );

  const submitVoicePhrase = useCallback(
    (phrase: string) => {
      const clean = phrase.trim();
      if (!clean) return;
      stopRecognitionOnly(true);
      cancelSpeechSynthesisOnly();
      setVoiceError(null);
      setStrictState('PROCESSING');
      setTranscript(clean);
      onCommandRef.current(clean);
      if (voiceStateRef.current === 'PROCESSING') {
        setStrictState('IDLE');
      }
    },
    [cancelSpeechSynthesisOnly, setStrictState, stopRecognitionOnly]
  );

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      if (!prev) {
        stopSpeaking();
      }
      return !prev;
    });
  }, [stopSpeaking]);

  useEffect(() => {
    return () => {
      stopRecognitionOnly();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [stopRecognitionOnly]);

  return {
    voiceState,
    isListening: voiceState === 'LISTENING',
    isSpeaking: voiceState === 'SPEAKING',
    isProcessing: voiceState === 'PROCESSING',
    speakingSeconds,
    showInterruptFailsafe: voiceState === 'SPEAKING' && speakingSeconds >= 10,
    isRecognitionSupported,
    isSynthesisSupported,
    muted,
    transcript,
    voiceError,
    speak,
    stopSpeaking,
    startListening,
    stopListening,
    submitVoicePhrase,
    toggleMute,
    clearTranscript: () => setTranscript(''),
  };
}
