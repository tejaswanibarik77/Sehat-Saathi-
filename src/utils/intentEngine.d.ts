import {
  ActiveTaskType,
  DoctorOption,
  DoctorSpecialty,
  FlowId,
  IntentType,
  LanguageCode,
  PendingFollowUpType,
  SymptomId,
  TaskStepType,
  WomensComfortOption,
} from '../types/health';

export interface IntentMemoryContext {
  activeTask?: ActiveTaskType;
  taskStep?: TaskStepType;
  lastSymptom?: SymptomId | null;
  lastSelectedDoctorType?: DoctorSpecialty | null;
  lastDoctorArea?: string | null;
  lastDoctor?: DoctorOption | null;
  lastDoctorList?: DoctorOption[];
  pendingFollowUp?: PendingFollowUpType;
  pendingLanguageConfirm?: LanguageCode | null;
}

export interface DetectedIntentResult {
  intent: IntentType;
  raw: string;
  matchedPhrase?: string;
  targetLanguage?: LanguageCode;
  confirmLanguage?: boolean;
  cancelLanguage?: boolean;
  symptom?: SymptomId;
  confirmed?: boolean;
  declined?: boolean;
  isFollowUp?: boolean;
  doctorType?: DoctorSpecialty | null;
  area?: string | null;
  isAreaFollowUp?: boolean;
  confirmedSpecialty?: boolean;
  askSpecialtyAgain?: boolean;
  confirmedSearch?: boolean;
  declinedSearchArea?: boolean;
  doctorIndex?: number;
  followUpAttribute?: 'clinic' | 'address' | 'fee' | 'distance' | 'timing';
  confirmBooking?: boolean;
  reportTerm?: string | null;
  subAction?:
    | 'start'
    | 'provide_medicine_name'
    | 'confirm_med_yes'
    | 'provide_time'
    | 'confirm_yes'
    | 'confirm_no'
    | 'mark_taken'
    | 'summary'
    | 'open_medicines'
    | 'open_reminders'
    | 'quick_water_reminder'
    | 'test_alert'
    | 'ask_last_period'
    | 'provide_last_period'
    | 'confirm_last_period_yes'
    | 'ask_cycle_length'
    | 'provide_cycle_length'
    | 'confirm_cycle_length_yes'
    | 'open';
  medicineName?: string;
  comfort?: WomensComfortOption | null;
  declinedFollowUp?: boolean;
}

export function detectIntent(
  rawText: string,
  memory?: IntentMemoryContext,
  currentFlow?: FlowId
): DetectedIntentResult;
