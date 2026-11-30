import { BellRing, Check, Clock, X } from 'lucide-react';
import { LANGUAGES } from '../config/languages';
import { LanguageCode, ReminderItem } from '../types/health';

interface ReminderAlertBannerProps {
  language: LanguageCode;
  reminder: ReminderItem;
  onSnooze: () => void;
  onComplete: () => void;
  onDismiss: () => void;
}

export function ReminderAlertBanner({
  language,
  reminder,
  onSnooze,
  onComplete,
  onDismiss,
}: ReminderAlertBannerProps) {
  const langConfig = LANGUAGES[language];

  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-[24px] border-2 border-[#0d6e52] bg-[#edf8f4] p-6 shadow-sm"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <BellRing className="mt-0.5 h-7 w-7 shrink-0 text-[#0d6e52]" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-[#0d6e52]">
              {langConfig.ui.reminderFiredTitle} · <span className="tabular-nums">{reminder.time}</span>
            </p>
            <h2 className="mt-1 text-xl font-bold text-[#14221d]">{reminder.title}</h2>
            <p className="mt-1 text-sm text-[#43574f]">
              {langConfig.ui.alwaysConsultDoctor}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={langConfig.ui.dismissBtn}
          className="focus-ring flex min-h-[48px] min-w-[48px] items-center justify-center rounded-2xl border border-[#b7ddd0] bg-white text-[#14221d] hover:bg-[#f5f7f6]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onComplete}
          className="health-btn focus-ring flex items-center justify-center gap-2 bg-[#0d6e52] px-5 text-lg font-bold text-white hover:bg-[#09543e]"
        >
          <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{langConfig.ui.markDone}</span>
        </button>

        <button
          type="button"
          onClick={onSnooze}
          className="health-btn focus-ring flex items-center justify-center gap-2 border border-[#b7ddd0] bg-white px-5 text-lg font-semibold text-[#14221d] hover:bg-[#f5f7f6]"
        >
          <Clock className="h-5 w-5 shrink-0 text-[#0d6e52]" aria-hidden="true" />
          <span>{langConfig.ui.snooze5Min}</span>
        </button>
      </div>
    </div>
  );
}
