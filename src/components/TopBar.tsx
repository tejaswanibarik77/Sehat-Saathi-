import { Globe, HeartPulse, PhoneCall, RotateCcw } from 'lucide-react';
import { CONVERSATION_STRINGS } from '../config/conversationStrings';
import { LANGUAGES } from '../config/languages';
import { LanguageCode } from '../types/health';

interface TopBarProps {
  language: LanguageCode;
  isLanguageSetup: boolean;
  isEmergencyScreen: boolean;
  hasActiveTask: boolean;
  onOpenLanguageSetup: () => void;
  onResetTopic: () => void;
  onTriggerEmergency: () => void;
}

export function TopBar({
  language,
  isLanguageSetup,
  isEmergencyScreen,
  hasActiveTask,
  onOpenLanguageSetup,
  onResetTopic,
  onTriggerEmergency,
}: TopBarProps) {
  const langConfig = LANGUAGES[language];
  const conv = CONVERSATION_STRINGS[language];

  return (
    <header className="sticky top-0 z-30 border-b border-[#dde6e1] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#00897B] text-white">
            <HeartPulse className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="block truncate text-lg font-bold tracking-tight text-[#14221d] whitespace-nowrap">
              {langConfig.ui.appName}
            </span>
            <span className="block truncate text-xs font-medium text-[#00897B] whitespace-nowrap">
              {conv.tagline}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!isLanguageSetup && !isEmergencyScreen && hasActiveTask && (
            <button
              type="button"
              onClick={onResetTopic}
              className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border border-[#cfdcd5] bg-[#f5f7f6] px-3.5 text-sm font-semibold text-[#14221d] hover:bg-[#e7f3ee] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4 text-[#00897B]" aria-hidden="true" />
              <span className="hidden sm:inline">{conv.labels.clearContextBtn}</span>
            </button>
          )}

          {!isLanguageSetup && !isEmergencyScreen && (
            <button
              type="button"
              onClick={onTriggerEmergency}
              className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border border-[#e5b5b5] bg-[#fef2f2] px-3.5 text-sm font-bold text-[#991b1b] hover:bg-[#fee2e2] whitespace-nowrap shrink-0"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>112</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenLanguageSetup}
            className="focus-ring inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border border-[#cfdcd5] bg-white px-3.5 text-sm font-semibold text-[#14221d] hover:bg-[#f5f7f6] whitespace-nowrap shrink-0"
          >
            <Globe className="h-4 w-4 text-[#00897B]" aria-hidden="true" />
            <span>{langConfig.nativeName}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
