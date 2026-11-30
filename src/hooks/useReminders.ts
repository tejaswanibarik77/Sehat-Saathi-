import { useCallback, useEffect, useState } from 'react';
import { TranslationService } from '../services/TranslationService';
import { LanguageCode, ReminderItem } from '../types/health';
import { getStoredReminders, saveStoredReminders } from '../utils/storage';

function playGentleChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.18 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.18);
      osc.stop(ctx.currentTime + idx * 0.18 + 0.38);
    });
  } catch {
    // AudioContext may be blocked prior to gesture; safe to ignore
  }
}

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getCurrentTimeHHMM(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export interface AddReminderOptions {
  scheduledDate?: string;
  scheduledDateISO?: string;
  displayTime?: string;
}

export function useReminders(
  onAlertSpoken: (reminder: ReminderItem) => void,
  language: LanguageCode = 'en'
) {
  const [reminders, setReminders] = useState<ReminderItem[]>(() => getStoredReminders());
  const [activeAlert, setActiveAlert] = useState<ReminderItem | null>(null);

  useEffect(() => {
    saveStoredReminders(reminders);
  }, [reminders]);

  const fireReminder = useCallback(
    (reminder: ReminderItem) => {
      playGentleChime();
      setActiveAlert(reminder);
      onAlertSpoken(reminder);
    },
    [onAlertSpoken]
  );

  // Poll every 4 seconds for due reminders matching local YYYY-MM-DD and HH:MM
  useEffect(() => {
    const checkDue = () => {
      const today = getTodayDateString();
      const currentHHMM = getCurrentTimeHHMM();

      setReminders((prev) => {
        let triggered: ReminderItem | null = null;
        const next = prev.map((item) => {
          const matchesDate = !item.scheduledDate || item.scheduledDate === today;
          if (
            item.enabled &&
            matchesDate &&
            item.time === currentHHMM &&
            item.lastTriggeredDate !== today &&
            !triggered
          ) {
            triggered = { ...item, lastTriggeredDate: today };
            return triggered;
          }
          return item;
        });

        if (triggered) {
          const toFire = triggered;
          setTimeout(() => fireReminder(toFire), 50);
          return next;
        }
        return prev;
      });
    };

    const timer = window.setInterval(checkDue, 4000);
    return () => window.clearInterval(timer);
  }, [fireReminder]);

  const addReminder = useCallback(
    (title: string, time: string, options?: AddReminderOptions) => {
      const cleanTitle = title.trim();
      if (!cleanTitle || !time) return undefined;
      const newItem: ReminderItem = {
        id: `rem-${Date.now()}`,
        title: cleanTitle,
        time,
        scheduledDate: options?.scheduledDate,
        scheduledDateISO: options?.scheduledDateISO,
        displayTime: options?.displayTime,
        enabled: true,
        completedToday: false,
      };
      setReminders((prev) => [newItem, ...prev]);
      return newItem;
    },
    []
  );

  const toggleReminder = useCallback((id: string) => {
    setReminders((prev) =>
      prev.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item))
    );
  }, []);

  const deleteReminder = useCallback((id: string) => {
    setReminders((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const triggerTestAlert = useCallback(
    (reminderId?: string) => {
      const target =
        (reminderId && reminders.find((r) => r.id === reminderId)) ||
        reminders.find((r) => r.enabled) ||
        reminders[0] || {
          id: 'test-alert',
          title: TranslationService.getTapCommands(language).reminderFallbackTitle,
          time: getCurrentTimeHHMM(),
          enabled: true,
        };
      fireReminder(target);
    },
    [fireReminder, language, reminders]
  );

  const snoozeActiveReminder = useCallback(
    (minutes = 5) => {
      if (!activeAlert) return;
      const targetDate = new Date(Date.now() + minutes * 60_000);
      const hh = String(targetDate.getHours()).padStart(2, '0');
      const mm = String(targetDate.getMinutes()).padStart(2, '0');
      const snoozedTime = `${hh}:${mm}`;
      const y = targetDate.getFullYear();
      const m = String(targetDate.getMonth() + 1).padStart(2, '0');
      const d = String(targetDate.getDate()).padStart(2, '0');

      setReminders((prev) =>
        prev.map((item) =>
          item.id === activeAlert.id
            ? {
                ...item,
                time: snoozedTime,
                scheduledDate: `${y}-${m}-${d}`,
                scheduledDateISO: targetDate.toISOString(),
                lastTriggeredDate: undefined,
                enabled: true,
              }
            : item
        )
      );
      setActiveAlert(null);
    },
    [activeAlert]
  );

  const completeActiveReminder = useCallback(() => {
    if (!activeAlert) return;
    setReminders((prev) =>
      prev.map((item) =>
        item.id === activeAlert.id ? { ...item, completedToday: true } : item
      )
    );
    setActiveAlert(null);
  }, [activeAlert]);

  const dismissActiveReminder = useCallback(() => {
    setActiveAlert(null);
  }, []);

  return {
    reminders,
    activeAlert,
    addReminder,
    toggleReminder,
    deleteReminder,
    triggerTestAlert,
    snoozeActiveReminder,
    completeActiveReminder,
    dismissActiveReminder,
  };
}
