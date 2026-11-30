import { AlertTriangle, PhoneCall, Volume2 } from 'lucide-react';
import { LANGUAGES } from '../config/languages';
import { EMERGENCY_HELPLINES, EMERGENCY_WARNING_SIGNS } from '../data/sampleData';
import { LanguageCode } from '../types/health';

interface EmergencyFlowProps {
  language: LanguageCode;
  detectedPhrase?: string;
  onSpeakReply: (text: string) => void;
  onBackHome: () => void;
}

export function EmergencyFlow({
  language,
  detectedPhrase,
  onSpeakReply,
  onBackHome,
}: EmergencyFlowProps) {
  const lang = LANGUAGES[language];
  const warningSigns = EMERGENCY_WARNING_SIGNS[language];

  const handleReadEmergency = () => {
    onSpeakReply(lang.replies.emergencyVoiceAlert);
  };

  return (
    <section aria-labelledby="emergency-heading" className="space-y-6">
      <div className="rounded-[24px] border-2 border-[#b91c1c] bg-[#fef2f2] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-1 h-8 w-8 shrink-0 text-[#b91c1c]" aria-hidden="true" />
            <div className="space-y-2">
              <h1
                id="emergency-heading"
                className="text-2xl font-bold tracking-tight text-[#7f1d1d] sm:text-3xl"
              >
                {lang.ui.flowEmergencyTitle}
              </h1>
              {detectedPhrase && (
                <p className="text-base font-bold text-[#991b1b]">
                  {lang.ui.detectedPhraseLabel}: “{detectedPhrase}”
                </p>
              )}
              <p className="text-base font-semibold leading-relaxed text-[#7f1d1d]">
                {lang.ui.emergencyImportantNotice}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReadEmergency}
            className="health-btn focus-ring inline-flex shrink-0 items-center justify-center gap-2 border border-[#e5b5b5] bg-white px-6 text-base font-bold text-[#7f1d1d] hover:bg-[#fff5f5]"
          >
            <Volume2 className="h-5 w-5" aria-hidden="true" />
            <span>{lang.ui.readAloud}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {EMERGENCY_HELPLINES.map((line) => (
          <article key={line.id} className="health-card flex flex-col justify-between gap-4 p-6">
            <div>
              <p className="text-3xl font-bold text-[#b91c1c] tabular-nums">{line.number}</p>
              <h2 className="mt-1 text-xl font-bold text-[#14221d]">
                {line.labels[language]}
              </h2>
              <p className="mt-1 text-base text-[#43574f]">{line.details[language]}</p>
            </div>

            <a
              href={`tel:${line.number}`}
              className="health-btn focus-ring flex w-full items-center justify-center gap-3 bg-[#b91c1c] px-6 text-lg font-bold text-white hover:bg-[#991b1b]"
            >
              <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{lang.ui.callPrefix(line.number)}</span>
            </a>
          </article>
        ))}
      </div>

      <article className="health-card space-y-4 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#14221d]">
          {lang.ui.emergencyWarningHeading}
        </h2>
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
        <p className="text-base font-bold text-[#0d6e52]">
          {lang.ui.alwaysConsultDoctor}
        </p>

        <button
          type="button"
          onClick={onBackHome}
          className="health-btn focus-ring w-full border border-[#cfdcd5] bg-[#f5f7f6] px-6 text-lg font-bold text-[#14221d] hover:bg-[#e7f3ee] sm:w-auto"
        >
          {lang.ui.homeBtn}
        </button>
      </article>
    </section>
  );
}
