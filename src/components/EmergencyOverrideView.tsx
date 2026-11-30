import { AlertTriangle, ArrowLeft, PhoneCall, Volume2 } from 'lucide-react';
import { CONVERSATION_STRINGS } from '../config/conversationStrings';
import { LANGUAGES } from '../config/languages';
import { EMERGENCY_WARNING_SIGNS } from '../data/sampleData';
import { LanguageCode } from '../types/health';

interface EmergencyOverrideViewProps {
  language: LanguageCode;
  detectedPhrase?: string | null;
  onSpeakAlert: () => void;
  onReturnToAssistant: () => void;
}

export function EmergencyOverrideView({
  language,
  detectedPhrase,
  onSpeakAlert,
  onReturnToAssistant,
}: EmergencyOverrideViewProps) {
  const lang = LANGUAGES[language];
  const conv = CONVERSATION_STRINGS[language];
  const warningSigns = EMERGENCY_WARNING_SIGNS[language];

  return (
    <section aria-labelledby="emergency-override-heading" className="space-y-6">
      <div
        role="alert"
        aria-live="assertive"
        className="rounded-[24px] border-2 border-[#b91c1c] bg-[#fef2f2] p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-1 h-9 w-9 shrink-0 text-[#b91c1c]" aria-hidden="true" />
            <div className="space-y-2">
              <h1
                id="emergency-override-heading"
                className="text-2xl font-bold tracking-tight text-[#7f1d1d] sm:text-3xl"
              >
                {conv.emergencyImmediateSpeak}
              </h1>
              {detectedPhrase && (
                <p className="text-sm font-semibold text-[#991b1b]">
                  {lang.ui.detectedPhraseLabel}: “{detectedPhrase}”
                </p>
              )}
              <p className="text-base font-medium leading-relaxed text-[#7f1d1d]">
                {lang.ui.emergencyImportantNotice}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSpeakAlert}
            className="health-btn focus-ring inline-flex shrink-0 items-center justify-center gap-2 border border-[#e5b5b5] bg-white px-5 text-base font-bold text-[#7f1d1d] hover:bg-[#fff5f5]"
          >
            <Volume2 className="h-5 w-5" aria-hidden="true" />
            <span>{lang.ui.readAloud}</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <a
            href="tel:112"
            className="focus-ring flex min-h-[84px] items-center justify-center gap-3 rounded-[22px] bg-[#b91c1c] px-6 text-2xl font-extrabold text-white shadow-md hover:bg-[#991b1b]"
          >
            <PhoneCall className="h-7 w-7 shrink-0" aria-hidden="true" />
            <span>{conv.emergencyCall112}</span>
          </a>

          <a
            href="tel:108"
            className="focus-ring flex min-h-[84px] items-center justify-center gap-3 rounded-[22px] bg-[#991b1b] px-6 text-2xl font-extrabold text-white shadow-md hover:bg-[#7f1d1d]"
          >
            <PhoneCall className="h-7 w-7 shrink-0" aria-hidden="true" />
            <span>{conv.emergencyCall108}</span>
          </a>
        </div>
      </div>

      <article className="health-card space-y-4 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#14221d]">{lang.ui.emergencyWarningHeading}</h2>
        <ul className="space-y-2.5">
          {warningSigns.map((sign) => (
            <li
              key={sign}
              className="rounded-2xl bg-[#f5f7f6] px-4 py-3 text-base text-[#14221d]"
            >
              {sign}
            </li>
          ))}
        </ul>
        <p className="text-base font-bold text-[#00897B]">{lang.ui.alwaysConsultDoctor}</p>

        <button
          type="button"
          onClick={onReturnToAssistant}
          className="health-btn focus-ring inline-flex items-center justify-center gap-2 border border-[#cfdcd5] bg-[#f5f7f6] px-6 text-base font-bold text-[#14221d] hover:bg-[#e7f3ee]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>{conv.emergencyBackToAssistant}</span>
        </button>
      </article>
    </section>
  );
}
