import {
  SAMPLE_MEDICINES,
  SAMPLE_REMINDERS,
  SAMPLE_WOMENS_HEALTH,
} from '../data/sampleData';
import {
  ConversationMemory,
  LanguageCode,
  MedicineItem,
  ReminderItem,
  WomensHealthData,
} from '../types/health';

const KEYS = {
  language: 'sehatsaathi_language',
  medicines: 'sehatsaathi_medicines',
  reminders: 'sehatsaathi_reminders',
  womensHealth: 'sehatsaathi_womens_health',
  conversationMemory: 'sehatsaathi_conversation_memory',
} as const;

export const INITIAL_CONVERSATION_MEMORY: ConversationMemory = {
  currentIntent: null,
  lastIntent: null,
  activeTask: 'NONE',
  lastTask: 'NONE',
  taskStep: 'NONE',
  lastQuestion: '',
  lastSymptom: null,
  lastSelectedDoctorType: null,
  lastDoctorArea: null,
  lastDoctor: null,
  lastDoctorList: [],
  lastClinic: null,
  lastMedicine: null,
  lastMedicineStatus: null,
  pendingReminderDraft: null,
  pendingWomensLastPeriod: null,
  pendingWomensCycleLength: null,
  bookedAppointments: [],
  activeWorkflow: 'home',
  previousWorkflow: null,
  pendingFollowUp: null,
  lastAssistantSpeech: '',
  messages: [],
};

/**
 * Guard against storing government identity numbers (Aadhaar 12-digit, PAN 10-char).
 * We never ask for identity documents and scrub any accidental ID-like patterns.
 */
export function sanitizeNoIdentityNumbers(text: string): string {
  const aadhaarPattern = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g;
  const panPattern = /\b[A-Z]{5}\d{4}[A-Z]\b/gi;
  return text
    .replace(aadhaarPattern, '[redacted]')
    .replace(panPattern, '[redacted]');
}

export function getStoredLanguage(): LanguageCode | null {
  try {
    const raw = sessionStorage.getItem(KEYS.language);
    if (raw && ['en', 'hi', 'bn', 'or', 'ta', 'te', 'mr'].includes(raw)) {
      return raw as LanguageCode;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveStoredLanguage(lang: LanguageCode): void {
  try {
    sessionStorage.setItem(KEYS.language, lang);
  } catch {
    // Ignore storage quota errors in restricted frames
  }
}

export function getStoredMedicines(): MedicineItem[] {
  try {
    const raw = sessionStorage.getItem(KEYS.medicines);
    if (!raw) {
      sessionStorage.setItem(KEYS.medicines, JSON.stringify(SAMPLE_MEDICINES));
      return SAMPLE_MEDICINES;
    }
    const parsed = JSON.parse(raw) as MedicineItem[];
    return Array.isArray(parsed) ? parsed : SAMPLE_MEDICINES;
  } catch {
    return SAMPLE_MEDICINES;
  }
}

export function saveStoredMedicines(items: MedicineItem[]): void {
  try {
    const cleaned = items.map((item) => ({
      ...item,
      name: sanitizeNoIdentityNumbers(item.name),
      note: sanitizeNoIdentityNumbers(item.note),
    }));
    sessionStorage.setItem(KEYS.medicines, JSON.stringify(cleaned));
  } catch {
    // Ignore storage errors
  }
}

export function getStoredReminders(): ReminderItem[] {
  try {
    const raw = sessionStorage.getItem(KEYS.reminders);
    if (!raw) {
      sessionStorage.setItem(KEYS.reminders, JSON.stringify(SAMPLE_REMINDERS));
      return SAMPLE_REMINDERS;
    }
    const parsed = JSON.parse(raw) as ReminderItem[];
    return Array.isArray(parsed) ? parsed : SAMPLE_REMINDERS;
  } catch {
    return SAMPLE_REMINDERS;
  }
}

export function saveStoredReminders(items: ReminderItem[]): void {
  try {
    const cleaned = items.map((item) => ({
      ...item,
      title: sanitizeNoIdentityNumbers(item.title),
    }));
    sessionStorage.setItem(KEYS.reminders, JSON.stringify(cleaned));
  } catch {
    // Ignore storage errors
  }
}

export function getStoredWomensHealth(): WomensHealthData {
  try {
    const raw = sessionStorage.getItem(KEYS.womensHealth);
    if (!raw) {
      sessionStorage.setItem(KEYS.womensHealth, JSON.stringify(SAMPLE_WOMENS_HEALTH));
      return SAMPLE_WOMENS_HEALTH;
    }
    const parsed = JSON.parse(raw) as WomensHealthData;
    if (parsed && typeof parsed.lastPeriodStart === 'string') {
      return parsed;
    }
    return SAMPLE_WOMENS_HEALTH;
  } catch {
    return SAMPLE_WOMENS_HEALTH;
  }
}

export function saveStoredWomensHealth(data: WomensHealthData): void {
  try {
    const cleaned: WomensHealthData = {
      ...data,
      checkins: data.checkins.map((c) => ({
        ...c,
        note: sanitizeNoIdentityNumbers(c.note),
      })),
    };
    sessionStorage.setItem(KEYS.womensHealth, JSON.stringify(cleaned));
  } catch {
    // Ignore storage errors
  }
}

export function getStoredConversationMemory(defaultFlow: ConversationMemory['activeWorkflow']): ConversationMemory {
  try {
    const raw = sessionStorage.getItem(KEYS.conversationMemory);
    if (!raw) {
      return { ...INITIAL_CONVERSATION_MEMORY, activeWorkflow: defaultFlow };
    }
    const parsed = JSON.parse(raw) as ConversationMemory;
    if (parsed && Array.isArray(parsed.messages)) {
      return {
        ...INITIAL_CONVERSATION_MEMORY,
        ...parsed,
        messages: parsed.messages.slice(-50),
      };
    }
    return { ...INITIAL_CONVERSATION_MEMORY, activeWorkflow: defaultFlow };
  } catch {
    return { ...INITIAL_CONVERSATION_MEMORY, activeWorkflow: defaultFlow };
  }
}

export function saveStoredConversationMemory(memory: ConversationMemory): void {
  try {
    const cleaned: ConversationMemory = {
      ...memory,
      lastDoctorArea: memory.lastDoctorArea
        ? sanitizeNoIdentityNumbers(memory.lastDoctorArea)
        : null,
      lastMedicine: memory.lastMedicine
        ? sanitizeNoIdentityNumbers(memory.lastMedicine)
        : null,
      messages: memory.messages.slice(-50).map((m) => ({
        ...m,
        text: sanitizeNoIdentityNumbers(m.text),
      })),
    };
    sessionStorage.setItem(KEYS.conversationMemory, JSON.stringify(cleaned));
  } catch {
    // Ignore storage errors
  }
}
