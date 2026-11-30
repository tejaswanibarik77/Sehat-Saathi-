import { Mic, MicOff, Send, Volume2, VolumeX } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { LANGUAGES } from '../config/languages';
import { VOICE_FLOW_LABELS } from '../config/voiceLabels';
import { TranslationService } from '../services/TranslationService';
import { LanguageCode, VoiceState } from '../types/health';

interface VoiceAssistantBarProps {
  language: LanguageCode;
  voiceState: VoiceState;
  showInterruptFailsafe: boolean;
  muted: boolean;
  transcript: string;
  voiceError: string | null;
  onMicTap: () => void;
  onReadScreen: () => void;
  onStopSpeaking: () => void;
  onToggleMute: () => void;
  onSubmitPhrase: (phrase: string) => void;
  quickPhrases?: string[];
}

export function VoiceAssistantBar({
  language,
  voiceState,
  showInterruptFailsafe,
  muted,
  transcript,
  voiceError,
  onMicTap,
  onReadScreen,
  onStopSpeaking,
  onToggleMute,
  onSubmitPhrase,
  quickPhrases,
}: VoiceAssistantBarProps) {
  const [typedPhrase, setTypedPhrase] = useState('');
  const langConfig = LANGUAGES[language];
  const labels = VOICE_FLOW_LABELS[language];

  const isListening = voiceState === 'LISTENING';
  const isSpeaking = voiceState === 'SPEAKING';
  const isProcessing = voiceState === 'PROCESSING';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!typedPhrase.trim()) return;
    onSubmitPhrase(typedPhrase);
    setTypedPhrase('');
  };

  const micLabel = (() => {
    switch (voiceState) {
      case 'LISTENING':
        return `${labels.stateListening}...`;
      case 'SPEAKING':
        return `${labels.stateSpeaking}...`;
      case 'PROCESSING':
        return `${labels.stateProcessing}...`;
      case 'IDLE':
      default:
        return langConfig.ui.tapToSpeak;
    }
  })();

  const stateHint = (() => {
    if (showInterruptFailsafe || isSpeaking) return labels.tapMicInterrupt;
    if (isListening) return langConfig.ui.listeningNow;
    if (isProcessing) return `${labels.stateProcessing}...`;
    return labels.tapMicPrompt;
  })();

  return (
    <section
      aria-label={TranslationService.getTapCommands(language).ariaVoiceControls}
      className="health-card flex flex-col items-center p-6 sm:p-8"
    >
      {/* Large 160x160 Circular Microphone Button with Ripple Effect */}
      <div className="relative flex h-[200px] w-[200px] items-center justify-center">
        {(voiceState === 'IDLE' || isListening || isSpeaking) && (
          <>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute h-[160px] w-[160px] rounded-full bg-[#00897B]/30 ${
                isListening ? 'mic-ripple-fast' : 'mic-ripple-ring'
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute h-[160px] w-[160px] rounded-full bg-[#00897B]/20 ${
                isListening ? 'mic-ripple-fast' : 'mic-ripple-ring-delayed'
              }`}
            />
          </>
        )}

        <button
          type="button"
          onClick={onMicTap}
          disabled={isProcessing}
          aria-label={micLabel}
          className={`focus-ring relative z-10 flex h-[160px] w-[160px] flex-col items-center justify-center gap-2 rounded-full border-4 border-white text-white transition-transform duration-150 active:scale-95 ${
            isProcessing
              ? 'cursor-not-allowed bg-[#00897B]/75 opacity-85 shadow-[0_12px_32px_rgba(0,137,123,0.28)]'
              : 'cursor-pointer bg-[#00897B] hover:bg-[#00796B] shadow-[0_14px_36px_rgba(0,137,123,0.42)]'
          }`}
        >
          {isListening ? (
            <MicOff className="h-14 w-14 text-white" aria-hidden="true" />
          ) : (
            <Mic className="h-14 w-14 text-white" aria-hidden="true" />
          )}
          <span className="px-3 text-center text-sm font-bold leading-tight text-white">
            {micLabel}
          </span>
        </button>
      </div>

      {/* Clear Single-Line State Feedback */}
      <div className="mt-2 text-center">
        <p className="text-lg font-bold text-[#14221d]">{micLabel}</p>
        <p className="mt-0.5 text-sm font-medium text-[#43574f]">{stateHint}</p>
      </div>

      {showInterruptFailsafe && (
        <div
          role="status"
          className="mt-3 rounded-2xl border border-[#e5b5b5] bg-[#fef2f2] px-4 py-2.5 text-center text-sm font-bold text-[#991b1b]"
        >
          {labels.tapMicInterrupt}
        </div>
      )}

      {/* Secondary Voice Utilities */}
      <div className="mt-5 grid w-full max-w-lg grid-cols-2 gap-3">
        <button
          type="button"
          onClick={isSpeaking ? onStopSpeaking : onReadScreen}
          className="health-btn focus-ring flex items-center justify-center gap-2 border border-[#cfdcd5] bg-[#f5f7f6] px-4 text-base font-semibold text-[#14221d] hover:bg-[#e7f3ee]"
        >
          <Volume2 className="h-5 w-5 shrink-0 text-[#00897B]" aria-hidden="true" />
          <span className="truncate">
            {isSpeaking ? langConfig.ui.stopSpeaking : langConfig.ui.readAloud}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          className="health-btn focus-ring flex items-center justify-center gap-2 border border-[#cfdcd5] bg-white px-4 text-base font-semibold text-[#14221d] hover:bg-[#f5f7f6]"
        >
          {muted ? (
            <>
              <VolumeX className="h-5 w-5 shrink-0 text-[#64748b]" aria-hidden="true" />
              <span className="truncate">{langConfig.ui.unmuteVoice}</span>
            </>
          ) : (
            <>
              <Volume2 className="h-5 w-5 shrink-0 text-[#00897B]" aria-hidden="true" />
              <span className="truncate">{langConfig.ui.muteVoice}</span>
            </>
          )}
        </button>
      </div>

      {/* Transcript & Backup Text Input */}
      <div className="mt-5 w-full space-y-3">
        {transcript && (
          <p className="rounded-2xl bg-[#edf2ef] px-4 py-3 text-center text-base font-medium text-[#14221d]">
            “{transcript}”
          </p>
        )}

        {voiceError && (
          <p className="rounded-2xl border border-[#f5d0a9] bg-[#fff8ed] px-4 py-3 text-center text-sm font-medium text-[#7c2d12]">
            {voiceError}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={typedPhrase}
            onChange={(e) => setTypedPhrase(e.target.value)}
            placeholder={langConfig.ui.speakInputPlaceholder}
            aria-label={langConfig.ui.speakInputPlaceholder}
            className="focus-ring min-h-[60px] flex-1 rounded-[20px] border border-[#cfdcd5] bg-[#f8faf9] px-4 text-base text-[#14221d] placeholder:text-[#667a72]"
          />
          <button
            type="submit"
            className="health-btn focus-ring inline-flex items-center justify-center gap-2 bg-[#14221d] px-6 text-base font-semibold text-white hover:bg-[#243831] sm:min-w-[140px]"
          >
            <Send className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{langConfig.ui.submitPhraseBtn}</span>
          </button>
        </form>

        {quickPhrases && quickPhrases.length > 0 && (
          <div className="pt-1">
            <p className="mb-2 text-sm font-medium text-[#43574f]">
              {langConfig.ui.voiceTrySaying}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {quickPhrases.map((phrase) => (
                <button
                  key={phrase}
                  type="button"
                  onClick={() => onSubmitPhrase(phrase)}
                  className="focus-ring min-h-[48px] rounded-2xl border border-[#cfdcd5] bg-[#f5f7f6] px-4 py-2 text-base font-medium text-[#14221d] hover:border-[#00897B] hover:bg-[#e7f3ee]"
                >
                  “{phrase}”
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
