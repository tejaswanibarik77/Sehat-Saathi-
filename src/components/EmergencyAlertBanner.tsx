import { AlertTriangle, PhoneCall } from 'lucide-react';
import { LANGUAGES } from '../config/languages';
import { LanguageCode } from '../types/health';

interface EmergencyAlertBannerProps {
  language: LanguageCode;
  matchedPhrase?: string;
  onOpenEmergency: () => void;
  onDismiss: () => void;
}

export function EmergencyAlertBanner({
  language,
  matchedPhrase,
  onOpenEmergency,
  onDismiss,
}: EmergencyAlertBannerProps) {
  const langConfig = LANGUAGES[language];

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="rounded-[24px] border-2 border-[#b91c1c] bg-[#fef2f2] p-6 shadow-sm"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-7 w-7 shrink-0 text-[#b91c1c]" aria-hidden="true" />
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-[#7f1d1d]">
              {langConfig.ui.emergencyBannerTitle}
            </h2>
            {matchedPhrase && (
              <p className="text-sm font-semibold text-[#991b1b]">
                {langConfig.ui.detectedPhraseLabel}: “{matchedPhrase}”
              </p>
            )}
            <p className="text-base leading-relaxed text-[#7f1d1d]">
              {langConfig.ui.emergencyBannerBody}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onOpenEmergency}
            className="health-btn focus-ring flex items-center justify-center gap-3 bg-[#b91c1c] px-5 text-lg font-bold text-white hover:bg-[#991b1b]"
          >
            <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{langConfig.ui.openEmergencyBtn}</span>
          </button>

          <button
            type="button"
            onClick={onDismiss}
            className="health-btn focus-ring flex items-center justify-center border border-[#e5b5b5] bg-white px-5 text-lg font-semibold text-[#7f1d1d] hover:bg-[#fff5f5]"
          >
            {langConfig.ui.dismissBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
