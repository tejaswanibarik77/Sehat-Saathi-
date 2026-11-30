import { FileText, Stethoscope, Volume2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { LANGUAGES } from '../config/languages';
import { REPORT_TERMS } from '../data/sampleData';
import { LanguageCode } from '../types/health';

interface ReportExplainerFlowProps {
  language: LanguageCode;
  selectedTermId: string;
  onSelectTerm: (termId: string) => void;
  onSpeakReply: (text: string) => void;
  onFindDoctor: () => void;
}

export function ReportExplainerFlow({
  language,
  selectedTermId,
  onSelectTerm,
  onSpeakReply,
  onFindDoctor,
}: ReportExplainerFlowProps) {
  const lang = LANGUAGES[language];
  const [query, setQuery] = useState('');

  const activeTerm =
    REPORT_TERMS.find((t) => t.id === selectedTermId) || REPORT_TERMS[0];

  const handleExplainTerm = (termId: string) => {
    const found = REPORT_TERMS.find((t) => t.id === termId) || REPORT_TERMS[0];
    onSelectTerm(found.id);
    onSpeakReply(
      lang.replies.reportExplainedVoice(
        found.titles[language],
        found.plainExplanation[language],
        found.doctorNote[language]
      )
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    const match =
      REPORT_TERMS.find((t) => t.keywords.some((k) => q.includes(k.toLowerCase()))) ||
      REPORT_TERMS[0];
    handleExplainTerm(match.id);
    setQuery('');
  };

  return (
    <section aria-labelledby="report-heading" className="space-y-6">
      <div className="health-card space-y-5 p-6 sm:p-8">
        <div>
          <h1
            id="report-heading"
            className="text-2xl font-bold tracking-tight text-[#14221d] sm:text-3xl"
          >
            {lang.ui.flowReportTitle}
          </h1>
          <p className="mt-2 text-base text-[#43574f]">
            {lang.ui.reportIntro} {lang.ui.alwaysConsultDoctor}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {REPORT_TERMS.map((term) => {
            const active = term.id === activeTerm.id;
            return (
              <button
                key={term.id}
                type="button"
                onClick={() => handleExplainTerm(term.id)}
                className={`health-btn focus-ring flex items-center justify-center px-4 text-center text-base font-bold ${
                  active
                    ? 'bg-[#0d6e52] text-white'
                    : 'border border-[#cfdcd5] bg-[#f5f7f6] text-[#14221d] hover:bg-[#e7f3ee]'
                }`}
              >
                {term.titles[language]}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang.ui.reportAskPlaceholder}
            aria-label={lang.ui.reportAskPlaceholder}
            className="focus-ring min-h-[60px] flex-1 rounded-[20px] border border-[#cfdcd5] bg-[#f8faf9] px-4 text-base text-[#14221d]"
          />
          <button
            type="submit"
            className="health-btn focus-ring inline-flex items-center justify-center gap-2 bg-[#14221d] px-6 text-lg font-bold text-white hover:bg-[#243831]"
          >
            <FileText className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{lang.ui.reportExplainBtn}</span>
          </button>
        </form>
      </div>

      <article className="health-card space-y-5 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="text-2xl font-bold text-[#14221d]">
            {activeTerm.titles[language]}
          </h2>
          <button
            type="button"
            onClick={() => handleExplainTerm(activeTerm.id)}
            className="health-btn focus-ring inline-flex shrink-0 items-center justify-center gap-2 border border-[#cfdcd5] bg-[#f5f7f6] px-6 text-base font-bold text-[#14221d] hover:bg-[#e7f3ee]"
          >
            <Volume2 className="h-5 w-5 text-[#0d6e52]" aria-hidden="true" />
            <span>{lang.ui.readAloud}</span>
          </button>
        </div>

        <p className="rounded-[20px] bg-[#f5f7f6] p-5 text-lg leading-relaxed text-[#14221d]">
          {activeTerm.plainExplanation[language]}
        </p>

        <p className="text-base font-semibold text-[#0d6e52]">
          {activeTerm.doctorNote[language]}
        </p>

        <div className="rounded-[20px] border border-[#d6e2dc] bg-[#f2f9f6] p-5">
          <p className="text-base font-bold text-[#14221d]">
            {lang.replies.reportAskDoctorFollowUp}
          </p>
          <button
            type="button"
            onClick={onFindDoctor}
            className="health-btn focus-ring mt-3 inline-flex items-center justify-center gap-2 bg-[#0d6e52] px-6 text-lg font-bold text-white hover:bg-[#09543e]"
          >
            <Stethoscope className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{lang.ui.flowDoctorTitle}</span>
          </button>
        </div>
      </article>
    </section>
  );
}
