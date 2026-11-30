import { CalendarHeart, Volume2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { LANGUAGES } from '../config/languages';
import { WOMENS_COMFORT_LABELS, WOMENS_HEALTH_TIPS } from '../data/sampleData';
import {
  LanguageCode,
  WomensComfortOption,
  WomensHealthData,
} from '../types/health';

interface WomensHealthFlowProps {
  language: LanguageCode;
  data: WomensHealthData;
  onUpdateData: (next: WomensHealthData) => void;
  onSpeakReply: (text: string) => void;
}

const COMFORT_OPTIONS: WomensComfortOption[] = [
  'comfortable',
  'cramps',
  'low_energy',
  'heavy_flow',
  'nausea',
];

function getCycleDay(lastPeriodStart: string): number {
  const start = new Date(lastPeriodStart);
  if (Number.isNaN(start.getTime())) return 1;
  const diffDays = Math.floor((Date.now() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays + 1);
}

export function WomensHealthFlow({
  language,
  data,
  onUpdateData,
  onSpeakReply,
}: WomensHealthFlowProps) {
  const lang = LANGUAGES[language];
  const [note, setNote] = useState('');
  const [selectedComfort, setSelectedComfort] = useState<WomensComfortOption>(
    data.checkins[0]?.comfort || 'comfortable'
  );

  const cycleDay = getCycleDay(data.lastPeriodStart);

  const handleSaveCheckin = (comfortChoice: WomensComfortOption, customNote: string) => {
    const today = new Date().toISOString().slice(0, 10);
    const comfortLabel = WOMENS_COMFORT_LABELS[comfortChoice][language];
    const updatedCheckin = {
      date: today,
      comfort: comfortChoice,
      note: customNote.trim() || comfortLabel,
    };
    const remaining = data.checkins.filter((c) => c.date !== today);
    onUpdateData({
      ...data,
      checkins: [updatedCheckin, ...remaining].slice(0, 10),
    });
    onSpeakReply(lang.replies.womensLoggedVoice(comfortLabel));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSaveCheckin(selectedComfort, note);
    setNote('');
  };

  return (
    <section aria-labelledby="womens-heading" className="space-y-6">
      <div className="health-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1
              id="womens-heading"
              className="text-2xl font-bold tracking-tight text-[#14221d] sm:text-3xl"
            >
              {lang.ui.flowWomensTitle}
            </h1>
            <p className="mt-2 text-base text-[#43574f]">
              {lang.ui.womensIntro} {lang.ui.alwaysConsultDoctor}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSpeakReply(lang.replies.womensSummaryVoice(cycleDay))}
            className="health-btn focus-ring inline-flex shrink-0 items-center justify-center gap-2 border border-[#cfdcd5] bg-[#f5f7f6] px-6 text-base font-bold text-[#14221d] hover:bg-[#e7f3ee]"
          >
            <Volume2 className="h-5 w-5 text-[#0d6e52]" aria-hidden="true" />
            <span>{lang.ui.readAloud}</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[20px] bg-[#f5f7f6] p-5">
            <p className="text-sm font-medium text-[#43574f]">{lang.ui.cycleDayLabel}</p>
            <p className="mt-1 text-3xl font-bold text-[#0d6e52] tabular-nums">
              {lang.ui.dayPrefix(cycleDay)}
            </p>
          </div>

          <label className="rounded-[20px] bg-[#f5f7f6] p-4 sm:p-5">
            <span className="block text-sm font-medium text-[#43574f]">
              {lang.ui.lastPeriodLabel}
            </span>
            <input
              type="date"
              value={data.lastPeriodStart}
              onChange={(e) =>
                onUpdateData({ ...data, lastPeriodStart: e.target.value })
              }
              className="focus-ring mt-2 min-h-[48px] w-full rounded-xl border border-[#cfdcd5] bg-white px-3 text-base font-semibold text-[#14221d] tabular-nums"
            />
          </label>

          <label className="rounded-[20px] bg-[#f5f7f6] p-4 sm:p-5">
            <span className="block text-sm font-medium text-[#43574f]">
              {lang.ui.cycleLengthLabel}
            </span>
            <input
              type="number"
              min={21}
              max={45}
              value={data.cycleLengthDays}
              onChange={(e) =>
                onUpdateData({
                  ...data,
                  cycleLengthDays: Math.min(45, Math.max(21, Number(e.target.value) || 28)),
                })
              }
              className="focus-ring mt-2 min-h-[48px] w-full rounded-xl border border-[#cfdcd5] bg-white px-3 text-base font-semibold text-[#14221d] tabular-nums"
            />
          </label>
        </div>
      </div>

      <form onSubmit={handleFormSubmit} className="health-card space-y-5 p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <CalendarHeart className="h-6 w-6 text-[#0d6e52]" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#14221d]">
            {lang.ui.todaysCheckinTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COMFORT_OPTIONS.map((option) => {
            const active = selectedComfort === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setSelectedComfort(option);
                  handleSaveCheckin(option, note);
                }}
                className={`health-btn focus-ring flex items-center justify-center px-5 text-base font-bold ${
                  active
                    ? 'bg-[#0d6e52] text-white'
                    : 'border border-[#cfdcd5] bg-[#f5f7f6] text-[#14221d] hover:bg-[#e7f3ee]'
                }`}
              >
                {WOMENS_COMFORT_LABELS[option][language]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={lang.ui.womensNotePlaceholder}
            aria-label={lang.ui.womensNotePlaceholder}
            className="focus-ring min-h-[60px] flex-1 rounded-[20px] border border-[#cfdcd5] bg-[#f8faf9] px-4 text-base text-[#14221d]"
          />
          <button
            type="submit"
            className="health-btn focus-ring bg-[#14221d] px-7 text-lg font-bold text-white hover:bg-[#243831]"
          >
            {lang.ui.saveNoteBtn}
          </button>
        </div>

        {data.checkins.length > 0 && (
          <div className="space-y-2 pt-2">
            <h3 className="text-sm font-semibold text-[#43574f]">
              {lang.ui.recentCheckinsTitle}
            </h3>
            <ul className="space-y-2">
              {data.checkins.slice(0, 4).map((entry) => (
                <li
                  key={entry.date}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#f5f7f6] px-4 py-3 text-base text-[#14221d]"
                >
                  <span className="font-semibold">
                    {WOMENS_COMFORT_LABELS[entry.comfort][language]}
                  </span>
                  <span className="text-sm text-[#43574f] tabular-nums">
                    {entry.date} · {entry.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {WOMENS_HEALTH_TIPS.map((tip) => (
          <article key={tip.id} className="health-card flex flex-col justify-between gap-3 p-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#14221d]">{tip.title[language]}</h3>
              <p className="text-base leading-relaxed text-[#43574f]">{tip.body[language]}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                onSpeakReply(`${tip.title[language]}. ${tip.body[language]} ${lang.doctorDisclaimer}`)
              }
              className="health-btn focus-ring mt-2 inline-flex items-center justify-center gap-2 border border-[#cfdcd5] bg-[#f5f7f6] px-4 text-base font-semibold text-[#14221d] hover:bg-[#e7f3ee]"
            >
              <Volume2 className="h-5 w-5 text-[#0d6e52]" aria-hidden="true" />
              <span>{lang.ui.readAloud}</span>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
