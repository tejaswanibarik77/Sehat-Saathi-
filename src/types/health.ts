export type LanguageCode = 'en' | 'hi' | 'bn' | 'or' | 'ta' | 'te' | 'mr';

export type VoiceState = 'IDLE' | 'SPEAKING' | 'LISTENING' | 'PROCESSING';

export type FlowId =
  | 'language'
  | 'home'
  | 'symptoms'
  | 'medicines'
  | 'reminders'
  | 'womens_health'
  | 'doctor_search'
  | 'report_explainer'
  | 'emergency';

export type SymptomId =
  | 'headache'
  | 'fever'
  | 'cough'
  | 'cold'
  | 'body_pain'
  | 'weakness'
  | 'dizziness'
  | 'stomach_pain';

export type DoctorSpecialty =
  | 'dermatologist'
  | 'cardiologist'
  | 'gynecologist'
  | 'physician'
  | 'pediatrician'
  | 'orthopedic'
  | 'ophthalmologist'
  | 'dentist'
  | 'ent'
  | 'neurologist'
  | 'general';

export type MedicineStatusValue = 'pending' | 'taken' | 'skipped';

export interface MedicineItem {
  id: string;
  name: string;
  slotLabel: string;
  scheduledTime: string;
  status: MedicineStatusValue;
  note: string;
  updatedAt?: string;
}

export interface ReminderItem {
  id: string;
  title: string;
  time: string; // HH:MM (24-hour)
  scheduledDate?: string; // YYYY-MM-DD
  scheduledDateISO?: string; // Full ISO string from parsed Date
  displayTime?: string; // Human readable label e.g. "Tomorrow at 10 AM"
  enabled: boolean;
  lastTriggeredDate?: string; // YYYY-MM-DD
  completedToday?: boolean;
}

export type WomensComfortOption =
  | 'comfortable'
  | 'cramps'
  | 'low_energy'
  | 'heavy_flow'
  | 'nausea';

export interface WomensHealthCheckin {
  date: string;
  comfort: WomensComfortOption;
  note: string;
}

export interface WomensHealthData {
  lastPeriodStart: string;
  cycleLengthDays: number;
  estimatedNextPeriod?: string;
  checkins: WomensHealthCheckin[];
}

export interface PredefinedSymptomTopic {
  id: SymptomId;
  keywords: string[];
  titles: Record<LanguageCode, string>;
  summary: Record<LanguageCode, string>;
  comfortSteps: Record<LanguageCode, string[]>;
  whenToSeekCare: Record<LanguageCode, string>;
}

export interface EmergencyDetectionResult {
  isEmergency: boolean;
  matchedPhrase?: string;
  category?:
    | 'cardiac'
    | 'breathing'
    | 'bleeding'
    | 'unconscious'
    | 'stroke_seizure'
    | 'crisis'
    | 'poison_allergy'
    | 'emergency_call';
}

export type IntentType =
  | 'HEALTH_QUESTION'
  | 'REPORT_EXPLAINER'
  | 'MEDICINE_HELP'
  | 'MEDICINE_REMINDER'
  | 'DOCTOR_SEARCH'
  | 'WOMENS_HEALTH'
  | 'EMERGENCY'
  | 'HOME'
  | 'REPEAT'
  | 'BACK'
  | 'CHANGE_LANGUAGE'
  | 'UNKNOWN';

export type ActiveTaskType =
  | 'NONE'
  | 'FIND_DOCTOR'
  | 'MEDICINE_REMINDER'
  | 'MEDICINE_CHECK'
  | 'SYMPTOM_CARE'
  | 'REPORT_EXPLAINER'
  | 'WOMENS_HEALTH'
  | 'EMERGENCY';

export type TaskStepType =
  | 'NONE'
  | 'CONFIRM_SYMPTOM'
  | 'SYMPTOM_NEXT'
  | 'ASK_SPECIALTY'
  | 'CONFIRM_SPECIALTY'
  | 'ASK_AREA'
  | 'CONFIRM_DOCTOR_SEARCH'
  | 'SELECT_DOCTOR'
  | 'CONFIRM_BOOKING'
  | 'ASK_MED_NAME'
  | 'CONFIRM_MED_NAME'
  | 'ASK_REMINDER_TIME'
  | 'CONFIRM_REMINDER'
  | 'CONFIRM_MEDICINE_CHECK'
  | 'CONFIRM_REPORT_EXPLAIN'
  | 'REPORT_FOLLOWUP'
  | 'CONFIRM_WOMENS_START'
  | 'ASK_LAST_PERIOD'
  | 'CONFIRM_LAST_PERIOD'
  | 'ASK_CYCLE_LENGTH'
  | 'CONFIRM_CYCLE_LENGTH'
  | 'WOMENS_FOLLOWUP';

export type PendingFollowUpType =
  | 'symptom_next'
  | 'doctor_area'
  | 'doctor_select'
  | 'doctor_book'
  | 'report_find_doctor'
  | 'medicine_set_reminder'
  | 'womens_save_info'
  | null;

export interface DoctorOption {
  id: string;
  name: string;
  specialty: DoctorSpecialty;
  specialtyLabels: Record<LanguageCode, string>;
  clinic: string;
  area: string;
  address: string;
  distance: string;
  fee: string;
  timings: string;
  areaHint: string;
}

export interface BookedAppointment {
  id: string;
  doctorId: string;
  doctorName: string;
  specialtyLabel: string;
  clinic: string;
  area: string;
  fee: string;
  timings: string;
  bookedAt: string;
}

export interface ReminderDraft {
  medicineName: string;
  timeHHMM: string;
  scheduledDate: string;
  scheduledDateISO: string;
  displayTime: string;
}

export type ReportRangeStatus = 'within' | 'above' | 'below';

export interface SampleReportValue {
  id: string;
  testName: Record<LanguageCode, string>;
  value: string;
  normalRange: string;
  status: ReportRangeStatus;
  statusLabels: Record<LanguageCode, string>;
  plainNote: Record<LanguageCode, string>;
}

export interface ChatCardAttachment {
  type:
    | 'doctors'
    | 'doctor_detail'
    | 'booking_confirmed'
    | 'reminder_saved'
    | 'medicines_list'
    | 'report_values'
    | 'womens_estimate'
    | 'emergency_card';
  doctors?: DoctorOption[];
  doctor?: DoctorOption;
  booking?: BookedAppointment;
  reminder?: ReminderItem;
  reportValues?: SampleReportValue[];
  womensEstimate?: {
    lastPeriodStart: string;
    cycleLengthDays: number;
    estimatedNextPeriod: string;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  language: LanguageCode;
  attachment?: ChatCardAttachment;
}

export interface ConversationMemory {
  currentIntent: IntentType | null;
  lastIntent: IntentType | null;
  activeTask: ActiveTaskType;
  lastTask: ActiveTaskType;
  taskStep: TaskStepType;
  lastQuestion: string;
  lastSymptom: SymptomId | null;
  lastSelectedDoctorType: DoctorSpecialty | null;
  lastDoctorArea: string | null;
  lastDoctor: DoctorOption | null;
  lastDoctorList: DoctorOption[];
  lastClinic: string | null;
  lastMedicine: string | null;
  lastMedicineStatus: string | null;
  pendingReminderDraft: ReminderDraft | null;
  pendingWomensLastPeriod: string | null;
  pendingWomensCycleLength: number | null;
  bookedAppointments: BookedAppointment[];
  activeWorkflow: FlowId;
  previousWorkflow: FlowId | null;
  pendingFollowUp: PendingFollowUpType;
  lastAssistantSpeech: string;
  messages: ChatMessage[];
}

export interface ReportTermInfo {
  id: string;
  keywords: string[];
  titles: Record<LanguageCode, string>;
  plainExplanation: Record<LanguageCode, string>;
  doctorNote: Record<LanguageCode, string>;
}
