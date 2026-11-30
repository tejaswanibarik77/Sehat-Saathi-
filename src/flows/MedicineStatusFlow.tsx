import { Check, Plus, RotateCcw, Volume2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { LANGUAGES } from '../config/languages';
import { SAMPLE_MEDICINE_TRANSLATIONS } from '../data/sampleData';
import { LanguageCode, MedicineItem } from '../types/health';

interface MedicineStatusFlowProps {
  language: LanguageCode;
  medicines: MedicineItem[];
  onToggleStatus: (id: string) => void;
  onAddMedicine: (name: string, slotLabel: string, scheduledTime: string) => void;
  onSpeakReply: (text: string) => void;
}

export function MedicineStatusFlow({
  language,
  medicines,
  onToggleStatus,
  onAddMedicine,
  onSpeakReply,
}: MedicineStatusFlowProps) {
  const lang = LANGUAGES[language];
  const [name, setName] = useState('');
  const [slotLabel, setSlotLabel] = useState(lang.ui.mealMorning);
  const [scheduledTime, setScheduledTime] = useState('09:00');

  const takenCount = medicines.filter((m) => m.status === 'taken').length;

  const getLocalizedMed = (med: MedicineItem) => {
    const tr = SAMPLE_MEDICINE_TRANSLATIONS[med.id]?.[language];
    return tr ?? { name: med.name, slotLabel: med.slotLabel, note: med.note };
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddMedicine(name.trim(), slotLabel, scheduledTime);
    onSpeakReply(lang.replies.medicineAddedVoice(name.trim()));
    setName('');
  };

  const handleReadSummary = () => {
    const pendingNames = medicines
      .filter((m) => m.status !== 'taken')
      .map((m) => `${getLocalizedMed(m).name} (${m.scheduledTime})`);
    onSpeakReply(
      lang.replies.medicineSummaryVoice(takenCount, medicines.length, pendingNames.join(', '))
    );
  };

  return (
    <section aria-labelledby="medicines-heading" className="space-y-6">
      <div className="health-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1
              id="medicines-heading"
              className="text-2xl font-bold tracking-tight text-[#14221d] sm:text-3xl"
            >
              {lang.ui.flowMedicinesTitle}
            </h1>
            <p className="mt-2 text-base text-[#43574f] tabular-nums">
              {lang.ui.medicinesProgress(takenCount, medicines.length)} {lang.ui.alwaysConsultDoctor}
            </p>
          </div>

          <button
            type="button"
            onClick={handleReadSummary}
            className="health-btn focus-ring inline-flex shrink-0 items-center justify-center gap-2 border border-[#cfdcd5] bg-[#f5f7f6] px-6 text-base font-bold text-[#14221d] hover:bg-[#e7f3ee]"
          >
            <Volume2 className="h-5 w-5 text-[#0d6e52]" aria-hidden="true" />
            <span>{lang.ui.readAloud}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {medicines.map((med) => {
          const isTaken = med.status === 'taken';
          const display = getLocalizedMed(med);
          return (
            <article
              key={med.id}
              className={`health-card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center ${
                isTaken ? 'border-[#0d6e52] bg-[#f1faf6]' : ''
              }`}
            >
              <div className="space-y-1.5">
                <p className="text-sm font-medium text-[#43574f] tabular-nums">
                  {display.slotLabel} · {med.scheduledTime} ·{' '}
                  <span className={isTaken ? 'font-bold text-[#0d6e52]' : 'font-semibold text-[#9a3412]'}>
                    {isTaken ? lang.ui.takenLabel : lang.ui.pendingLabel}
                  </span>
                </p>
                <h2 className="text-xl font-bold text-[#14221d]">{display.name}</h2>
                <p className="text-sm text-[#43574f]">{display.note}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onToggleStatus(med.id);
                  onSpeakReply(
                    isTaken
                      ? lang.replies.medicineMarkedPendingVoice(display.name)
                      : lang.replies.medicineMarkedTakenVoice(display.name)
                  );
                }}
                className={`health-btn focus-ring inline-flex min-w-[200px] items-center justify-center gap-2 px-6 text-lg font-bold ${
                  isTaken
                    ? 'border border-[#cfdcd5] bg-white text-[#14221d] hover:bg-[#f5f7f6]'
                    : 'bg-[#0d6e52] text-white hover:bg-[#09543e]'
                }`}
              >
                {isTaken ? (
                  <>
                    <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{lang.ui.markPending}</span>
                  </>
                ) : (
                  <>
                    <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{lang.ui.markTaken}</span>
                  </>
                )}
              </button>
            </article>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="health-card space-y-4 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#14221d]">{lang.ui.addMedicine}</h2>
        <p className="text-sm text-[#43574f]">
          {lang.ui.medicinesAddNote} {lang.ui.alwaysConsultDoctor}
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={lang.ui.medicinePlaceholder}
            aria-label={lang.ui.medicinePlaceholder}
            className="focus-ring min-h-[60px] rounded-[20px] border border-[#cfdcd5] bg-[#f8faf9] px-4 text-base text-[#14221d]"
          />
          <select
            value={slotLabel}
            onChange={(e) => setSlotLabel(e.target.value)}
            aria-label={lang.ui.mealMorning}
            className="focus-ring min-h-[60px] rounded-[20px] border border-[#cfdcd5] bg-[#f8faf9] px-4 text-base text-[#14221d]"
          >
            <option value={lang.ui.mealMorning}>{lang.ui.mealMorning}</option>
            <option value={lang.ui.mealAfternoon}>{lang.ui.mealAfternoon}</option>
            <option value={lang.ui.mealEvening}>{lang.ui.mealEvening}</option>
          </select>
          <input
            type="time"
            value={scheduledTime}
            onChange={(e) => setScheduledTime(e.target.value)}
            aria-label="Scheduled time"
            className="focus-ring min-h-[60px] rounded-[20px] border border-[#cfdcd5] bg-[#f8faf9] px-4 text-base text-[#14221d] tabular-nums"
          />
        </div>

        <button
          type="submit"
          className="health-btn focus-ring inline-flex w-full items-center justify-center gap-2 bg-[#14221d] px-6 text-lg font-bold text-white hover:bg-[#243831] sm:w-auto"
        >
          <Plus className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{lang.ui.addMedicine}</span>
        </button>
      </form>
    </section>
  );
}
