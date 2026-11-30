import { Check, RotateCcw, Volume2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { LANGUAGE_LIST, LANGUAGES } from '../config/languages';
import { VOICE_FLOW_LABELS } from '../config/voiceLabels';
import { TranslationService } from '../services/TranslationService';
import { LanguageCode } from '../types/health';

interface LanguageSetupViewProps {
  selectedLanguage: LanguageCode;
  pendingLanguage: LanguageCode | null;
  onChoosePendingLanguage: (code: LanguageCode) => void;
  onConfirmLanguage: () => void;
  onCancelPendingLanguage: () => void;
  onPreviewLanguage: (code: LanguageCode) => void;
}

export function LanguageSetupView({
  selectedLanguage,
  pendingLanguage,
  onChoosePendingLanguage,
  onConfirmLanguage,
  onCancelPendingLanguage,
  onPreviewLanguage,
}: LanguageSetupViewProps) {
  const activeCode = pendingLanguage ?? selectedLanguage;
  const current = LANGUAGES[activeCode];
  const labels = VOICE_FLOW_LABELS[activeCode];
  const confirmBannerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (pendingLanguage && confirmBannerRef.current) {
      confirmBannerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [pendingLanguage]);

  return (
    <section aria-labelledby="lang-setup-heading" className="space-y-6">
      <div className="health-card p-6 sm:p-8">
        <h1
          id="lang-setup-heading"
          className="text-2xl font-bold tracking-tight text-[#14221d] sm:text-3xl"
        >
          {current.ui.chooseLanguageTitle}
        </h1>
        <p className="mt-2 text-base text-[#43574f]">
          {labels.whichLanguagePrompt} {current.ui.chooseLanguageSubtitle}
        </p>
        <p className="mt-3 text-sm font-medium text-[#0d6e52]">
          {current.ui.alwaysConsultDoctor}
        </p>
      </div>

      {pendingLanguage && (
        <div
          ref={confirmBannerRef}
          role="region"
          aria-live="polite"
          className="health-card border-2 border-[#0d6e52] bg-[#edf8f4] p-6 sm:p-8"
        >
          <h2 className="text-2xl font-bold text-[#14221d]">
            {labels.confirmLanguageQuestion(LANGUAGES[pendingLanguage].nativeName)}
          </h2>
          {pendingLanguage === 'en' && (
            <p className="mt-1 text-base text-[#43574f]">
              {LANGUAGES[pendingLanguage].nativeName}
            </p>
          )}

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={onConfirmLanguage}
              className="health-btn focus-ring flex items-center justify-center gap-2 bg-[#0d6e52] px-6 text-lg font-bold text-white hover:bg-[#09543e]"
            >
              <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{labels.yesBtn}</span>
            </button>

            <button
              type="button"
              onClick={onCancelPendingLanguage}
              className="health-btn focus-ring flex items-center justify-center gap-2 border border-[#cfdcd5] bg-white px-6 text-lg font-semibold text-[#14221d] hover:bg-[#f5f7f6]"
            >
              <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{labels.chooseAnotherBtn}</span>
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LANGUAGE_LIST.map((lang) => {
          const isSelected = lang.code === (pendingLanguage ?? selectedLanguage);
          return (
            <div
              key={lang.code}
              className={`health-card flex flex-col justify-between gap-4 p-5 transition-colors ${
                isSelected ? 'border-2 border-[#0d6e52] bg-[#f0f9f5]' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-[#14221d]">{lang.nativeName}</h2>
                  <p className="mt-1 text-sm text-[#43574f]">{lang.englishName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onPreviewLanguage(lang.code)}
                  aria-label={TranslationService.getTapCommands(lang.code).ariaListenInLang(lang.nativeName)}
                  className="focus-ring flex min-h-[48px] min-w-[48px] items-center justify-center rounded-2xl border border-[#cfdcd5] bg-white text-[#0d6e52] hover:bg-[#edf2ef]"
                >
                  <Volume2 className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onChoosePendingLanguage(lang.code)}
                className={`health-btn focus-ring flex w-full items-center justify-center gap-2 px-5 text-lg font-bold ${
                  isSelected
                    ? 'bg-[#0d6e52] text-white hover:bg-[#09543e]'
                    : 'bg-[#14221d] text-white hover:bg-[#243831]'
                }`}
              >
                {isSelected && <Check className="h-5 w-5 shrink-0" aria-hidden="true" />}
                <span>{lang.ui.continueBtn}</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
