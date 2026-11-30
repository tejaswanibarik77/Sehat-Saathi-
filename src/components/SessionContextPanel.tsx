import { BellRing, CalendarCheck, CheckCircle2, Pill, Trash2 } from 'lucide-react';
import { CONVERSATION_STRINGS } from '../config/conversationStrings';
import { LANGUAGES } from '../config/languages';
import {
  SAMPLE_MEDICINE_TRANSLATIONS,
  SAMPLE_REMINDER_TRANSLATIONS,
} from '../data/sampleData';
import { TranslationService } from '../services/TranslationService';
import { VoiceLocaleManager } from '../services/VoiceLocaleManager';
import {
  BookedAppointment,
  LanguageCode,
  MedicineItem,
  ReminderItem,
} from '../types/health';

interface SessionContextPanelProps {
  language: LanguageCode;
  reminders: ReminderItem[];
  medicines: MedicineItem[];
  bookedAppointments: BookedAppointment[];
  onToggleReminder: (id: string) => void;
  onDeleteReminder: (id: string) => void;
  onTestAlert: (id?: string) => void;
  onToggleMedicine: (id: string) => void;
}

export function SessionContextPanel({
  language,
  reminders,
  medicines,
  bookedAppointments,
  onToggleReminder,
  onDeleteReminder,
  onTestAlert,
  onToggleMedicine,
}: SessionContextPanelProps) {
  const lang = LANGUAGES[language];
  const conv = CONVERSATION_STRINGS[language];

  return (
    <aside className="space-y-5">
      {/* Active Reminders Card */}
      <section aria-labelledby="panel-reminders" className="health-card p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BellRing className="h-5 w-5 text-[#0d6e52]" aria-hidden="true" />
            <h2 id="panel-reminders" className="text-base font-bold text-[#14221d]">
              {conv.labels.remindersDrawerTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onTestAlert()}
            className="focus-ring min-h-[40px] rounded-xl border border-[#cfdcd5] bg-[#f5f7f6] px-3 text-xs font-bold text-[#0d6e52] hover:bg-[#e7f3ee]"
          >
            {lang.ui.ringNow}
          </button>
        </div>

        <div className="space-y-2.5">
          {reminders.map((rem) => {
            const title = SAMPLE_REMINDER_TRANSLATIONS[rem.id]?.[language] ?? rem.title;
            return (
              <div
                key={rem.id}
                className="flex items-center justify-between gap-2 rounded-2xl border border-[#dde6e1] bg-[#f8faf9] p-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-[#14221d]">{title}</p>
                  <p className="text-xs font-medium text-[#43574f]">
                    {rem.displayTime || rem.time}
                    {rem.scheduledDate
                      ? ` · ${VoiceLocaleManager.formatDate(new Date(`${rem.scheduledDate}T00:00:00`), language)}`
                      : ''}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onToggleReminder(rem.id)}
                    className={`focus-ring min-h-[38px] rounded-xl px-2.5 text-xs font-bold ${
                      rem.enabled
                        ? 'bg-[#edf8f4] text-[#0d6e52] border border-[#0d6e52]'
                        : 'bg-[#e2e8f0] text-[#475569]'
                    }`}
                  >
                    {rem.enabled ? lang.ui.reminderOn : lang.ui.reminderOff}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteReminder(rem.id)}
                    aria-label={TranslationService.getTapCommands(language).ariaDeleteReminder(title)}
                    className="focus-ring flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-[#e2e8f0] bg-white text-[#64748b] hover:text-[#b91c1c]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Booked Demo Appointments */}
      {bookedAppointments.length > 0 && (
        <section aria-labelledby="panel-bookings" className="health-card p-5">
          <div className="mb-3 flex items-center gap-2">
            <CalendarCheck className="h-5 w-5 text-[#0d6e52]" aria-hidden="true" />
            <h2 id="panel-bookings" className="text-base font-bold text-[#14221d]">
              {conv.labels.bookedDrawerTitle}
            </h2>
          </div>

          <div className="space-y-2.5">
            {bookedAppointments.map((apt) => (
              <div
                key={apt.id}
                className="rounded-2xl border border-[#0d6e52]/40 bg-[#edf8f4] p-3"
              >
                <p className="text-sm font-bold text-[#14221d]">{apt.doctorName}</p>
                <p className="text-xs text-[#43574f]">
                  {apt.clinic} · {apt.area} · {apt.fee}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#0d6e52]">
                  {TranslationService.formatTimings(apt.timings, language)}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Today's Medicines Quick Status */}
      <section aria-labelledby="panel-medicines" className="health-card p-5">
        <div className="mb-3 flex items-center gap-2">
          <Pill className="h-5 w-5 text-[#0d6e52]" aria-hidden="true" />
          <h2 id="panel-medicines" className="text-base font-bold text-[#14221d]">
            {conv.labels.medicinesDrawerTitle}
          </h2>
        </div>

        <div className="space-y-2">
          {medicines.map((med) => {
            const loc = SAMPLE_MEDICINE_TRANSLATIONS[med.id]?.[language];
            const isTaken = med.status === 'taken';
            return (
              <button
                key={med.id}
                type="button"
                onClick={() => onToggleMedicine(med.id)}
                className="focus-ring flex w-full items-center justify-between gap-2 rounded-2xl border border-[#dde6e1] bg-[#f8faf9] p-3 text-left hover:border-[#0d6e52]"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#14221d]">
                    {loc?.name ?? med.name}
                  </p>
                  <p className="text-xs text-[#43574f]">
                    {loc?.slotLabel ?? med.slotLabel}
                  </p>
                </div>
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold ${
                    isTaken
                      ? 'bg-[#edf8f4] text-[#0d6e52]'
                      : 'bg-white text-[#43574f] border border-[#cfdcd5]'
                  }`}
                >
                  {isTaken && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                  {isTaken ? lang.ui.takenLabel : lang.ui.pendingLabel}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </aside>
  );
}
