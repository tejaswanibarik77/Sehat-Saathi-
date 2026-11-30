import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ConversationChat } from './components/ConversationChat';
import { EmergencyOverrideView } from './components/EmergencyOverrideView';
import { LanguageSetupView } from './components/LanguageSetupView';
import { QuickBackupCards } from './components/QuickBackupCards';
import { ReminderAlertBanner } from './components/ReminderAlertBanner';
import { SafetyFooter } from './components/SafetyFooter';
import { SessionContextPanel } from './components/SessionContextPanel';
import { TopBar } from './components/TopBar';
import { VoiceAssistantBar } from './components/VoiceAssistantBar';
import { CONVERSATION_STRINGS } from './config/conversationStrings';
import { LANGUAGES } from './config/languages';
import { VOICE_FLOW_LABELS } from './config/voiceLabels';
import { SAMPLE_REMINDER_TRANSLATIONS } from './data/sampleData';
import { useLanguage } from './context/LanguageContext';
import { useReminders } from './hooks/useReminders';
import { useVoiceEngine } from './hooks/useVoiceEngine';
import { MultilingualIntentMatcher } from './services/MultilingualIntentMatcher';
import { TranslationService } from './services/TranslationService';
import { VoiceLocaleManager } from './services/VoiceLocaleManager';
import {
  ChatCardAttachment,
  ChatMessage,
  ConversationMemory,
  DoctorOption,
  LanguageCode,
  MedicineItem,
  ReminderItem,
  WomensHealthData,
} from './types/health';
import { processConversationTurn } from './utils/conversationManager';
import {
  getStoredConversationMemory,
  getStoredMedicines,
  getStoredWomensHealth,
  sanitizeNoIdentityNumbers,
  saveStoredConversationMemory,
  saveStoredMedicines,
  saveStoredWomensHealth,
} from './utils/storage';

function formatNowTimestamp(language: LanguageCode): string {
  return new Date().toLocaleTimeString(VoiceLocaleManager.getLocale(language), {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function App() {
  const { language, hasPersistedLanguage, setLanguage } = useLanguage();
  const [mode, setMode] = useState<'language' | 'assistant' | 'emergency'>(
    hasPersistedLanguage ? 'assistant' : 'language'
  );
  const [pendingLanguage, setPendingLanguage] = useState<LanguageCode | null>(null);

  const [medicines, setMedicines] = useState<MedicineItem[]>(() => getStoredMedicines());
  const [, setWomensHealth] = useState<WomensHealthData>(() => getStoredWomensHealth());
  const [memory, setMemory] = useState<ConversationMemory>(() =>
    getStoredConversationMemory(hasPersistedLanguage ? 'home' : 'language')
  );
  const [emergencyDetectedPhrase, setEmergencyDetectedPhrase] = useState<string | null>(null);
  const tapCommands = useMemo(() => TranslationService.getTapCommands(language), [language]);

  const voiceMutedRef = useRef(false);
  const voiceRef = useRef<ReturnType<typeof useVoiceEngine> | null>(null);
  const languagePromptedRef = useRef(false);
  const assistantGreetedRef = useRef(false);
  const skipNextWelcomeRef = useRef(false);

  useEffect(() => {
    saveStoredMedicines(medicines);
  }, [medicines]);

  useEffect(() => {
    saveStoredConversationMemory(memory);
  }, [memory]);

  const appendMessages = useCallback(
    (
      entries: Array<{
        sender: 'user' | 'assistant';
        text: string;
        lang?: LanguageCode;
        attachment?: ChatCardAttachment;
      }>,
      patch?: Partial<ConversationMemory>
    ) => {
      const timestamp = formatNowTimestamp(language);
      setMemory((prev) => {
        const added: ChatMessage[] = entries.map((entry, idx) => ({
          id: `msg-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
          sender: entry.sender,
          text: sanitizeNoIdentityNumbers(entry.text),
          timestamp,
          language: entry.lang ?? language,
          attachment: entry.attachment,
        }));
        const lastAssistant = [...entries].reverse().find((e) => e.sender === 'assistant');
        return {
          ...prev,
          ...patch,
          lastAssistantSpeech: lastAssistant ? lastAssistant.text : prev.lastAssistantSpeech,
          messages: [...prev.messages, ...added].slice(-50),
        };
      });
    },
    [language]
  );

  const handleReminderSpoken = useCallback(
    (reminder: ReminderItem) => {
      const activeLang = LANGUAGES[language];
      const localizedTitle =
        SAMPLE_REMINDER_TRANSLATIONS[reminder.id]?.[language] ?? reminder.title;
      const replyText = activeLang.replies.reminderAlertVoice(localizedTitle);
      appendMessages([{ sender: 'assistant', text: replyText }]);

      if (voiceMutedRef.current) return;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const msg = new SpeechSynthesisUtterance(replyText);
        msg.lang = VoiceLocaleManager.getLocale(language);
        const preferredVoice = VoiceLocaleManager.findBestVoice(
          window.speechSynthesis.getVoices(),
          language
        );
        if (preferredVoice) {
          msg.voice = preferredVoice;
        }
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(msg);
      }
    },
    [appendMessages, language]
  );

  const {
    reminders,
    activeAlert,
    addReminder,
    toggleReminder,
    deleteReminder,
    triggerTestAlert,
    snoozeActiveReminder,
    completeActiveReminder,
    dismissActiveReminder,
  } = useReminders(handleReminderSpoken, language);

  const toggleMedicineStatus = useCallback((id: string) => {
    setMedicines((prev) => {
      const next = prev.map((m) =>
        m.id === id
          ? {
              ...m,
              status: (m.status === 'taken' ? 'pending' : 'taken') as MedicineItem['status'],
              updatedAt: new Date().toISOString(),
            }
          : m
      );
      const takenCount = next.filter((m) => m.status === 'taken').length;
      setMemory((mPrev) => ({
        ...mPrev,
        lastMedicineStatus: `${takenCount}/${next.length}`,
      }));
      return next;
    });
  }, []);

  const handleVoiceCommand = useCallback(
    (rawPhrase: string) => {
      const detected = MultilingualIntentMatcher.match(
        rawPhrase,
        {
          activeTask: memory.activeTask,
          taskStep: memory.taskStep,
          lastSymptom: memory.lastSymptom,
          lastSelectedDoctorType: memory.lastSelectedDoctorType,
          lastDoctorArea: memory.lastDoctorArea,
          lastDoctor: memory.lastDoctor,
          lastDoctorList: memory.lastDoctorList,
          pendingFollowUp: memory.pendingFollowUp,
          pendingLanguageConfirm: pendingLanguage,
        },
        mode === 'language' ? 'language' : 'home',
        language
      );

      // Immediate Emergency Override from any mode (NO confirmation asked)
      if (detected.intent === 'EMERGENCY') {
        const alertSpeech = CONVERSATION_STRINGS[language].emergencyImmediateSpeak;
        setEmergencyDetectedPhrase(detected.matchedPhrase || rawPhrase);
        setMode('emergency');
        appendMessages(
          [
            { sender: 'user', text: rawPhrase },
            { sender: 'assistant', text: alertSpeech, attachment: { type: 'emergency_card' } },
          ],
          {
            currentIntent: 'EMERGENCY',
            lastIntent: 'EMERGENCY',
            activeTask: 'EMERGENCY',
            taskStep: 'NONE',
          }
        );
        voiceRef.current?.speak(alertSpeech, undefined, language);
        return;
      }

      // Handle Language Switching inside any mode
      if (detected.intent === 'CHANGE_LANGUAGE') {
        if (detected.cancelLanguage) {
          setPendingLanguage(null);
          const prompt = VOICE_FLOW_LABELS[language].whichLanguagePrompt;
          voiceRef.current?.speak(prompt, undefined, language);
          return;
        }

        if (detected.confirmLanguage && detected.targetLanguage) {
          const target = detected.targetLanguage;
          setLanguage(target);
          setPendingLanguage(null);
          skipNextWelcomeRef.current = true;
          assistantGreetedRef.current = true;
          setMode('assistant');

          const welcomePrompt = CONVERSATION_STRINGS[target].welcomePrompt;
          appendMessages(
            [{ sender: 'assistant', text: welcomePrompt, lang: target }],
            {
              currentIntent: 'CHANGE_LANGUAGE',
              lastIntent: 'CHANGE_LANGUAGE',
              activeTask: 'NONE',
              taskStep: 'NONE',
              activeWorkflow: 'home',
              pendingFollowUp: null,
            }
          );
          voiceRef.current?.speak(welcomePrompt, undefined, target);
          return;
        }

        if (detected.targetLanguage) {
          const target = detected.targetLanguage;
          setPendingLanguage(target);
          setMode('language');
          const confirmMsg = VOICE_FLOW_LABELS[target].confirmLanguageQuestion(
            LANGUAGES[target].nativeName
          );
          voiceRef.current?.speak(confirmMsg, undefined, target);
          return;
        }

        setPendingLanguage(null);
        languagePromptedRef.current = true;
        setMode('language');
        voiceRef.current?.speak(VOICE_FLOW_LABELS[language].whichLanguagePrompt, undefined, language);
        return;
      }

      // If in language setup and user spoke something unrelated, repeat prompt gently once
      if (mode === 'language') {
        const prompt = pendingLanguage
          ? VOICE_FLOW_LABELS[pendingLanguage].confirmLanguageQuestion(
              LANGUAGES[pendingLanguage].nativeName
            )
          : VOICE_FLOW_LABELS[language].whichLanguagePrompt;
        voiceRef.current?.speak(prompt, undefined, pendingLanguage ?? language);
        return;
      }

      // Exit emergency view automatically if user asks a non-emergency question
      if (mode === 'emergency') {
        setMode('assistant');
      }

      // Unified Conversational Assistant Turn
      const result = processConversationTurn({
        rawPhrase,
        detected,
        language,
        memory,
        medicines,
      });

      if (result.sideEffects.triggerEmergencyScreen) {
        setEmergencyDetectedPhrase(result.sideEffects.emergencyMatchedPhrase || rawPhrase);
        setMode('emergency');
      }

      if (result.sideEffects.toggleNextMedicine) {
        const nextPending = medicines.find((m) => m.status !== 'taken');
        if (nextPending) {
          toggleMedicineStatus(nextPending.id);
        }
      }

      if (result.sideEffects.saveReminder) {
        const sr = result.sideEffects.saveReminder;
        addReminder(sr.title, sr.timeHHMM, {
          scheduledDate: sr.scheduledDate,
          scheduledDateISO: sr.scheduledDateISO,
          displayTime: sr.displayTime,
        });
      }

      if (result.sideEffects.saveWomensPeriodData) {
        const wp = result.sideEffects.saveWomensPeriodData;
        setWomensHealth((prev) => {
          const updated: WomensHealthData = {
            ...prev,
            lastPeriodStart: wp.lastPeriodStart,
            cycleLengthDays: wp.cycleLengthDays,
            estimatedNextPeriod: wp.estimatedNextPeriod,
          };
          saveStoredWomensHealth(updated);
          return updated;
        });
      }

      appendMessages(
        [
          { sender: 'user', text: rawPhrase },
          { sender: 'assistant', text: result.replyText, attachment: result.attachment },
        ],
        result.memoryPatch
      );

      if (result.sideEffects.triggerTestAlert) {
        triggerTestAlert();
      } else {
        voiceRef.current?.speak(result.replyText, undefined, language);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      addReminder,
      appendMessages,
      language,
      medicines,
      memory,
      mode,
      pendingLanguage,
      setLanguage,
      toggleMedicineStatus,
      triggerTestAlert,
    ]
  );

  const voice = useVoiceEngine(pendingLanguage ?? language, handleVoiceCommand);
  voiceRef.current = voice;
  voiceMutedRef.current = voice.muted;

  // Speak ONLY ONCE when Language Setup opens
  useEffect(() => {
    if (mode === 'language' && !languagePromptedRef.current && !pendingLanguage) {
      languagePromptedRef.current = true;
      voice.speak(VOICE_FLOW_LABELS[language].whichLanguagePrompt, undefined, language);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  // Speak ONLY ONCE when entering Conversational Assistant
  useEffect(() => {
    if (mode === 'assistant') {
      if (skipNextWelcomeRef.current) {
        skipNextWelcomeRef.current = false;
        assistantGreetedRef.current = true;
        return;
      }
      if (!assistantGreetedRef.current) {
        assistantGreetedRef.current = true;
        const welcome = CONVERSATION_STRINGS[language].welcomePrompt;
        if (memory.messages.length === 0) {
          appendMessages([{ sender: 'assistant', text: welcome }], {
            activeTask: 'NONE',
            taskStep: 'NONE',
          });
        }
        voice.speak(welcome, undefined, language);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const handleMicTap = useCallback(() => {
    if (voice.voiceState === 'LISTENING') {
      voice.stopListening();
    } else {
      // Immediately cancels speech if SPEAKING and starts listening from IDLE
      voice.startListening();
    }
  }, [voice]);

  const handleChoosePendingLanguage = (code: LanguageCode) => {
    setPendingLanguage(code);
    const question = VOICE_FLOW_LABELS[code].confirmLanguageQuestion(LANGUAGES[code].nativeName);
    voice.speak(question, undefined, code);
  };

  const handleConfirmLanguage = () => {
    const target = pendingLanguage ?? language;
    setLanguage(target);
    setPendingLanguage(null);
    skipNextWelcomeRef.current = true;
    assistantGreetedRef.current = true;
    setMode('assistant');

    const welcomePrompt = CONVERSATION_STRINGS[target].welcomePrompt;
    appendMessages([{ sender: 'assistant', text: welcomePrompt, lang: target }], {
      activeTask: 'NONE',
      taskStep: 'NONE',
      activeWorkflow: 'home',
      pendingFollowUp: null,
    });
    voice.speak(welcomePrompt, undefined, target);
  };

  const handleCancelPendingLanguage = () => {
    setPendingLanguage(null);
    voice.speak(VOICE_FLOW_LABELS[language].whichLanguagePrompt, undefined, language);
  };

  const handlePreviewLanguage = (code: LanguageCode) => {
    voice.speak(
      VOICE_FLOW_LABELS[code].confirmLanguageQuestion(LANGUAGES[code].nativeName),
      undefined,
      code
    );
  };

  // Contextual quick-reply chips matched to confirmation and multi-step prompts
  const quickPhrases = useMemo(
    () => TranslationService.getQuickReplies(mode, memory.taskStep, language, pendingLanguage),
    [language, memory.taskStep, mode, pendingLanguage]
  );

  const localizedAlert = useMemo(() => {
    if (!activeAlert) return null;
    return {
      ...activeAlert,
      title: SAMPLE_REMINDER_TRANSLATIONS[activeAlert.id]?.[language] ?? activeAlert.title,
    };
  }, [activeAlert, language]);

  return (
    <div className="min-h-screen bg-[#f5f7f6] text-[#14221d]">
      <TopBar
        language={language}
        isLanguageSetup={mode === 'language'}
        isEmergencyScreen={mode === 'emergency'}
        hasActiveTask={memory.activeTask !== 'NONE'}
        onOpenLanguageSetup={() => {
          const alreadyInLanguageMode = mode === 'language';
          setPendingLanguage(null);
          languagePromptedRef.current = false;
          setMode('language');
          if (alreadyInLanguageMode) {
            languagePromptedRef.current = true;
            voice.speak(VOICE_FLOW_LABELS[language].whichLanguagePrompt, undefined, language);
          }
        }}
        onResetTopic={() => {
          const prompt = CONVERSATION_STRINGS[language].whatNext;
          appendMessages([{ sender: 'assistant', text: prompt }], {
            activeTask: 'NONE',
            taskStep: 'NONE',
            pendingReminderDraft: null,
            pendingFollowUp: null,
          });
          voice.speak(prompt, undefined, language);
        }}
        onTriggerEmergency={() => voice.submitVoicePhrase(tapCommands.emergency)}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {localizedAlert && (
          <ReminderAlertBanner
            language={language}
            reminder={localizedAlert}
            onSnooze={() => snoozeActiveReminder(5)}
            onComplete={completeActiveReminder}
            onDismiss={dismissActiveReminder}
          />
        )}

        {mode === 'emergency' ? (
          <EmergencyOverrideView
            language={language}
            detectedPhrase={emergencyDetectedPhrase}
            onSpeakAlert={() =>
              voice.speak(CONVERSATION_STRINGS[language].emergencyImmediateSpeak, undefined, language)
            }
            onReturnToAssistant={() => {
              setMode('assistant');
              const nextPrompt = CONVERSATION_STRINGS[language].whatNext;
              voice.speak(nextPrompt, undefined, language);
            }}
          />
        ) : (
          <>
            <VoiceAssistantBar
              language={language}
              voiceState={voice.voiceState}
              showInterruptFailsafe={voice.showInterruptFailsafe}
              muted={voice.muted}
              transcript={voice.transcript}
              voiceError={voice.voiceError}
              onMicTap={handleMicTap}
              onReadScreen={() => {
                const toRead =
                  memory.lastAssistantSpeech ||
                  (mode === 'language'
                    ? VOICE_FLOW_LABELS[language].whichLanguagePrompt
                    : CONVERSATION_STRINGS[language].welcomePrompt);
                voice.speak(toRead, undefined, language);
              }}
              onStopSpeaking={voice.stopSpeaking}
              onToggleMute={voice.toggleMute}
              onSubmitPhrase={voice.submitVoicePhrase}
              quickPhrases={quickPhrases}
            />

            {mode === 'language' ? (
              <LanguageSetupView
                selectedLanguage={language}
                pendingLanguage={pendingLanguage}
                onChoosePendingLanguage={handleChoosePendingLanguage}
                onConfirmLanguage={handleConfirmLanguage}
                onCancelPendingLanguage={handleCancelPendingLanguage}
                onPreviewLanguage={handlePreviewLanguage}
              />
            ) : (
              <>
                <QuickBackupCards
                  language={language}
                  onSelectCommand={(cmd) => voice.submitVoicePhrase(cmd)}
                />

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <ConversationChat
                      language={language}
                      messages={memory.messages}
                      medicines={medicines}
                      onSelectDoctorDetails={(idx) =>
                        voice.submitVoicePhrase(tapCommands.doctorDetails(idx + 1))
                      }
                      onBookDoctor={(doc: DoctorOption) => {
                        const idx = memory.lastDoctorList.findIndex((d) => d.id === doc.id);
                        if (idx >= 0) {
                          voice.submitVoicePhrase(tapCommands.bookDoctorByIndex(idx + 1));
                        } else {
                          voice.submitVoicePhrase(tapCommands.bookDoctorByName(doc.name));
                        }
                      }}
                      onToggleMedicine={toggleMedicineStatus}
                    />
                  </div>

                  <div className="lg:col-span-4">
                    <SessionContextPanel
                      language={language}
                      reminders={reminders}
                      medicines={medicines}
                      bookedAppointments={memory.bookedAppointments}
                      onToggleReminder={toggleReminder}
                      onDeleteReminder={deleteReminder}
                      onTestAlert={(id) => triggerTestAlert(id)}
                      onToggleMedicine={toggleMedicineStatus}
                    />
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </main>

      <SafetyFooter language={language} />
    </div>
  );
}
