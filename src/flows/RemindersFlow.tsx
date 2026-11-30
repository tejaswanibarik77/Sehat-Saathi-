import { Bell, BellOff, BellRing, Plus, Trash2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { LANGUAGES } from '../config/languages';
import { SAMPLE_REMINDER_TRANSLATIONS } from '../data/sampleData';
import { LanguageCode, ReminderItem } from '../types/health';

interface RemindersFlowProps {
  language: LanguageCode;
  reminders: ReminderItem[];
  onAddReminder: (title: string, time: string) => void;
  onToggleReminder: (id: string) => void;
  onDeleteReminder: (id: string) => void;
  onTestAlert: (id?: string) => void;
  onSpeakReply: (text: string) => void;
}

function getTimeInMinutes(minutesAhead: number): string {
  const d = new Date(Date.now() + minutesAhead * 60_000);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export function RemindersFlow({
  language,
  reminders,
  onAddReminder,
  onToggleReminder,
  onDeleteReminder,
  onTestAlert,
  onSpeakReply,
}: RemindersFlowProps) {
  const lang = LANGUAGES[language];
  const [title, setTitle] = useState('');
  const [time, setTime] = useState(() => getTimeInMinutes(1));

  const getLocalizedTitle = (rem: ReminderItem) =>
    SAMPLE_REMINDER_TRANSLATIONS[rem.id]?.[language] ?? rem.title;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !time) return;
    onAddReminder(title.trim(), time);
    onSpeakReply(lang.replies.reminderAddedVoice(title.trim(), time));
    setTitle('');
  };

  const quickPresets = [
    {
      label: lang.ui.presetWaterLabel,
      title: lang.ui.presetWaterTitle,
      isRelative: true,
      time: getTimeInMinutes(1),
    },
    {
      label: lang.ui.presetEveningMedLabel,
      title: lang.ui.presetEveningMedTitle,
      isRelative: false,
      time: '20:30',
    },
    {
      label: lang.ui.presetDoctorPrepLabel,
      title: lang.ui.presetDoctorPrepTitle,
      isRelative: false,
      time: '10:00',
    },
  ];

  return (
    <section aria-labelledby="reminders-heading" className="space-y-6">
      <div className="health-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1
              id="reminders-heading"
              className="text-2xl font-bold tracking-tight text-[#14221d] sm:text-3xl"
            >
              {lang.ui.flowRemindersTitle}
            </h1>
            <p className="mt-2 text-base text-[#43574f]">
              {lang.ui.remindersIntro} {lang.ui.alwaysConsultDoctor}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onTestAlert()}
            className="health-btn focus-ring inline-flex shrink-0 items-center justify-center gap-2 bg-[#0d6e52] px-6 text-lg font-bold text-white hover:bg-[#09543e]"
          >
            <BellRing className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{lang.ui.testAlertNow}</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="health-card space-y-4 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#14221d]">{lang.ui.addReminder}</h2>

        <div className="flex flex-wrap gap-2.5">
          {quickPresets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                const nextTime = preset.isRelative ? getTimeInMinutes(1) : preset.time;
                onAddReminder(preset.title, nextTime);
                onSpeakReply(lang.replies.reminderAddedVoice(preset.title, nextTime));
              }}
              className="focus-ring min-h-[48px] rounded-2xl border border-[#cfdcd5] bg-[#f5f7f6] px-4 py-2 text-base font-medium text-[#14221d] hover:border-[#0d6e52] hover:bg-[#e7f3ee]"
            >
              + {preset.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={lang.ui.reminderPlaceholder}
            aria-label={lang.ui.reminderPlaceholder}
            className="focus-ring min-h-[60px] rounded-[20px] border border-[#cfdcd5] bg-[#f8faf9] px-4 text-base text-[#14221d] sm:col-span-2"
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            aria-label="Reminder time"
            className="focus-ring min-h-[60px] rounded-[20px] border border-[#cfdcd5] bg-[#f8faf9] px-4 text-base text-[#14221d] tabular-nums"
          />
        </div>

        <button
          type="submit"
          className="health-btn focus-ring inline-flex w-full items-center justify-center gap-2 bg-[#14221d] px-6 text-lg font-bold text-white hover:bg-[#243831] sm:w-auto"
        >
          <Plus className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{lang.ui.addReminder}</span>
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4">
        {reminders.map((rem) => {
          const displayTitle = getLocalizedTitle(rem);
          return (
            <article
              key={rem.id}
              className="health-card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-medium text-[#43574f] tabular-nums">
                  {rem.time} · {rem.enabled ? lang.ui.reminderActive : lang.ui.reminderPaused}
                  {rem.completedToday ? ` · ${lang.ui.reminderDoneToday}` : ''}
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#14221d]">{displayTitle}</h3>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onToggleReminder(rem.id)}
                  className={`health-btn focus-ring inline-flex min-w-[150px] items-center justify-center gap-2 px-5 text-base font-bold ${
                    rem.enabled
                      ? 'bg-[#e7f3ee] text-[#0d6e52] hover:bg-[#d7ebe2]'
                      : 'border border-[#cfdcd5] bg-[#f5f7f6] text-[#43574f]'
                  }`}
                >
                  {rem.enabled ? (
                    <>
                      <Bell className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>{lang.ui.reminderOn}</span>
                    </>
                  ) : (
                    <>
                      <BellOff className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>{lang.ui.reminderOff}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onTestAlert(rem.id)}
                  className="health-btn focus-ring inline-flex items-center justify-center border border-[#cfdcd5] bg-white px-5 text-base font-semibold text-[#14221d] hover:bg-[#f5f7f6]"
                >
                  {lang.ui.ringNow}
                </button>

                <button
                  type="button"
                  onClick={() => onDeleteReminder(rem.id)}
                  aria-label={`Delete ${displayTitle}`}
                  className="health-btn focus-ring inline-flex min-w-[62px] items-center justify-center border border-[#efb8b8] bg-[#fff7f7] px-4 text-[#b91c1c] hover:bg-[#fee2e2]"
                >
                  <Trash2 className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
