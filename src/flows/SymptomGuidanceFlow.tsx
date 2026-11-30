import { AlertCircle, CheckCircle2, Volume2 } from 'lucide-react';
import { LANGUAGES } from '../config/languages';
import { PREDEFINED_SYMPTOM_TOPICS } from '../data/sampleData';
import { LanguageCode } from '../types/health';

interface SymptomGuidanceFlowProps {
  language: LanguageCode;
  selectedTopicId: string;
  onSelectTopic: (topicId: string) => void;
  onSpeakReply: (text: string) => void;
}

export function SymptomGuidanceFlow({
  language,
  selectedTopicId,
  onSelectTopic,
  onSpeakReply,
}: SymptomGuidanceFlowProps) {
  const lang = LANGUAGES[language];
  const activeTopic =
    PREDEFINED_SYMPTOM_TOPICS.find((t) => t.id === selectedTopicId) ||
    PREDEFINED_SYMPTOM_TOPICS[0];

  const handleReadGuidance = () => {
    const steps = activeTopic.comfortSteps[language].join(' ');
    const text = lang.replies.symptomsSummaryVoice(
      activeTopic.titles[language],
      activeTopic.summary[language],
      steps,
      activeTopic.whenToSeekCare[language]
    );
    onSpeakReply(text);
  };

  return (
    <section aria-labelledby="symptoms-heading" className="space-y-6">
      <div className="health-card p-6 sm:p-8">
        <h1
          id="symptoms-heading"
          className="text-2xl font-bold tracking-tight text-[#14221d] sm:text-3xl"
        >
          {lang.ui.flowSymptomsTitle}
        </h1>
        <p className="mt-2 text-base text-[#43574f]">
          {lang.ui.symptomsIntro} {lang.ui.alwaysConsultDoctor}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PREDEFINED_SYMPTOM_TOPICS.map((topic) => {
            const isActive = topic.id === activeTopic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => {
                  onSelectTopic(topic.id);
                  onSpeakReply(
                    lang.replies.symptomsSummaryVoice(
                      topic.titles[language],
                      topic.summary[language],
                      '',
                      ''
                    )
                  );
                }}
                className={`health-btn focus-ring flex items-center justify-center px-5 text-center text-base font-bold ${
                  isActive
                    ? 'bg-[#0d6e52] text-white'
                    : 'border border-[#cfdcd5] bg-[#f5f7f6] text-[#14221d] hover:bg-[#e7f3ee]'
                }`}
              >
                {topic.titles[language]}
              </button>
            );
          })}
        </div>
      </div>

      <article className="health-card space-y-5 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-[#14221d]">
              {activeTopic.titles[language]}
            </h2>
            <p className="mt-1 text-base text-[#43574f]">
              {activeTopic.summary[language]}
            </p>
          </div>

          <button
            type="button"
            onClick={handleReadGuidance}
            className="health-btn focus-ring inline-flex shrink-0 items-center justify-center gap-2 border border-[#cfdcd5] bg-[#f5f7f6] px-6 text-base font-bold text-[#14221d] hover:bg-[#e7f3ee]"
          >
            <Volume2 className="h-5 w-5 text-[#0d6e52]" aria-hidden="true" />
            <span>{lang.ui.readAloud}</span>
          </button>
        </div>

        <ul className="space-y-3">
          {activeTopic.comfortSteps[language].map((step, index) => (
            <li
              key={index}
              className="flex items-start gap-3 rounded-2xl bg-[#f5f7f6] p-4 text-base leading-relaxed text-[#14221d]"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#0d6e52]"
                aria-hidden="true"
              />
              <span>{step}</span>
            </li>
          ))}
        </ul>

        <div className="rounded-[20px] border border-[#f5d0a9] bg-[#fff8ed] p-5">
          <div className="flex items-start gap-3">
            <AlertCircle
              className="mt-0.5 h-6 w-6 shrink-0 text-[#b45309]"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="text-base font-bold text-[#7c2d12]">
                {lang.ui.whenToSeekCareTitle}
              </p>
              <p className="text-base leading-relaxed text-[#7c2d12]">
                {activeTopic.whenToSeekCare[language]}
              </p>
            </div>
          </div>
        </div>

        <p className="text-base font-bold text-[#0d6e52]">
          {lang.ui.alwaysConsultDoctor}
        </p>
      </article>
    </section>
  );
}
