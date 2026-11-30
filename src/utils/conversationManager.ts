import { CONVERSATION_STRINGS } from '../config/conversationStrings';
import { LANGUAGES } from '../config/languages';
import {
  PREDEFINED_SYMPTOM_TOPICS,
  SAMPLE_DOCTORS,
  SAMPLE_MEDICINE_TRANSLATIONS,
  SAMPLE_REPORT_VALUES,
} from '../data/sampleData';
import { TranslationService } from '../services/TranslationService';
import { VoiceLocaleManager } from '../services/VoiceLocaleManager';
import {
  BookedAppointment,
  ChatCardAttachment,
  ConversationMemory,
  DoctorOption,
  DoctorSpecialty,
  LanguageCode,
  MedicineItem,
  ReminderItem,
  SymptomId,
} from '../types/health';
import { DetectedIntentResult } from './intentEngine';
import {
  parseCycleLengthDays,
  parseNaturalReminderTime,
  parseSpokenCalendarDate,
} from './naturalDateParser';

export interface ConversationTurnContext {
  rawPhrase: string;
  detected: DetectedIntentResult;
  language: LanguageCode;
  memory: ConversationMemory;
  medicines: MedicineItem[];
}

export interface ConversationSideEffects {
  triggerEmergencyScreen?: boolean;
  emergencyMatchedPhrase?: string;
  toggleNextMedicine?: boolean;
  saveReminder?: {
    title: string;
    timeHHMM: string;
    scheduledDate: string;
    scheduledDateISO: string;
    displayTime: string;
  };
  saveWomensPeriodData?: {
    lastPeriodStart: string;
    cycleLengthDays: number;
    estimatedNextPeriod: string;
  };
  triggerTestAlert?: boolean;
}

export interface ConversationTurnResult {
  replyText: string;
  attachment?: ChatCardAttachment;
  memoryPatch: Partial<ConversationMemory>;
  sideEffects: ConversationSideEffects;
}

function getDoctorsForSpecialtyAndArea(
  specialty: DoctorSpecialty,
  area: string
): DoctorOption[] {
  const cleanArea = area.trim();
  const matchedSpec = SAMPLE_DOCTORS.filter((d) => d.specialty === specialty);
  const pool = matchedSpec.length > 0 ? matchedSpec : SAMPLE_DOCTORS.slice(0, 3);

  return pool.slice(0, 3).map((doc) => {
    const exactAreaMatch = doc.area.toLowerCase() === cleanArea.toLowerCase();
    return exactAreaMatch
      ? doc
      : {
          ...doc,
          area: cleanArea,
          address: `${doc.clinic}, ${cleanArea}`,
        };
  });
}

function extractInlineMedicineFromReminderPhrase(raw: string): string | null {
  const genericReminderOnly = [
    'medicine reminder',
    'add medicine reminder',
    'set medicine reminder',
    'set a reminder',
    'add reminder',
    'remind me',
    'reminder',
    'दवा रिमाइंडर',
    'दवा का रिमाइंडर जोड़ें',
    'दवा का रिमाइंडर',
    'रिमाइंडर जोड़ें',
    'रिमाइंडर लगाएँ',
    'रिमाइंडर',
    'ওষুধের রিমাইন্ডার যোগ করুন',
    'ওষুধের রিমাইন্ডার',
    'রিমাইন্ডার',
    'ଔଷଧ ରିମାଇଣ୍ଡର ଯୋଗ କରନ୍ତୁ',
    'ଔଷଧ ରିମାଇଣ୍ଡର',
    'ରିମାଇଣ୍ଡର',
    'மருந்து நினைவூட்டல் சேர்',
    'மருந்து நினைவூட்டல்',
    'நினைவூட்டல்',
    'మందు రిమైండర్ జోడించు',
    'మందుల రిమైండర్',
    'రిమైండర్',
    'औषधाचे रिमाइंडर जोडा',
    'औषध रिमाइंडर',
  ];
  const lower = raw.trim().toLowerCase().replace(/[.!?।]+$/, '').trim();
  if (!lower || genericReminderOnly.some((p) => lower === p.toLowerCase())) {
    return null;
  }

  const cleaned = raw
    .replace(/^(please\s+)?(add|set|create)\s+(a\s+)?(medicine\s+)?reminder(\s+for|\s+to|\s+about)?\s*/i, '')
    .replace(/^(remind\s+me\s+(to\s+take\s+)?)/i, '')
    .replace(/(?:का\s+)?रिमाइंडर(?:\s+(?:जोड़ें|लगाएँ|लगाओ|सेट\s*करें))?/gi, '')
    .replace(/(?:ের\s+)?রিমাইন্ডার(?:\s+(?:যোগ\s*করুন|সেট\s*করুন))?/gi, '')
    .replace(/ରିମାଇଣ୍ଡର(?:\s+(?:ଯୋଗ\s*କରନ୍ତୁ|ସେଟ୍\s*କରନ୍ତୁ))?/gi, '')
    .replace(/நினைவூட்டல்(?:\s+(?:சேர்|அமை))?/gi, '')
    .replace(/రిమైండర్(?:\s+(?:జోడించు|పెట్టు|సెట్\s*చేయి))?/gi, '')
    .replace(/(?:चे\s+)?रिमाइंडर(?:\s+(?:जोडा|लावा))?/gi, '')
    .trim();

  if (!cleaned) return null;

  const withoutTime = cleaned
    .replace(/\b(tomorrow|today|tonight|morning|afternoon|evening|night)\b.*$/i, '')
    .replace(/\b(at|in|after)\s+\d{1,2}.*$/i, '')
    .replace(/[.!?।]+$/, '')
    .trim();

  if (
    withoutTime.length >= 2 &&
    !/^(medicine|tablet|pill|dose|दवा|दवाइयाँ|गोली|ওষুধ|ଔଷଧ|மருந்து|మందు|औषध)$/i.test(
      withoutTime
    )
  ) {
    return withoutTime;
  }
  return null;
}

function computeNextPeriodDate(
  lastPeriodISO: string,
  cycleLengthDays: number,
  language: LanguageCode
): {
  iso: string;
  display: string;
} {
  const base = new Date(`${lastPeriodISO}T00:00:00`);
  if (Number.isNaN(base.getTime())) {
    const fallback = new Date(Date.now() + cycleLengthDays * 86_400_000);
    return {
      iso: fallback.toISOString().slice(0, 10),
      display: VoiceLocaleManager.formatDate(fallback, language),
    };
  }
  const next = new Date(base);
  next.setDate(next.getDate() + cycleLengthDays);
  const y = next.getFullYear();
  const m = String(next.getMonth() + 1).padStart(2, '0');
  const d = String(next.getDate()).padStart(2, '0');
  return {
    iso: `${y}-${m}-${d}`,
    display: VoiceLocaleManager.formatDate(next, language),
  };
}

export function processConversationTurn(
  ctx: ConversationTurnContext
): ConversationTurnResult {
  const { rawPhrase, detected, language, memory, medicines } = ctx;
  const active = LANGUAGES[language];
  const conv = CONVERSATION_STRINGS[language];

  const finishTurn = (
    replyText: string,
    memoryPatch: Partial<ConversationMemory>,
    attachment?: ChatCardAttachment,
    sideEffects: ConversationSideEffects = {}
  ): ConversationTurnResult => ({
    replyText,
    attachment,
    memoryPatch: {
      currentIntent: detected.intent,
      lastIntent: detected.intent,
      lastTask: memory.activeTask !== 'NONE' ? memory.activeTask : memory.lastTask,
      lastQuestion: replyText,
      ...memoryPatch,
    },
    sideEffects,
  });

  switch (detected.intent) {
    case 'EMERGENCY': {
      // Immediate Emergency Override: NO confirmation required
      return finishTurn(
        conv.emergencyImmediateSpeak,
        {
          activeTask: 'EMERGENCY',
          taskStep: 'NONE',
          pendingFollowUp: null,
        },
        { type: 'emergency_card' },
        {
          triggerEmergencyScreen: true,
          emergencyMatchedPhrase: detected.matchedPhrase || rawPhrase,
        }
      );
    }

    case 'REPEAT': {
      const repeatText = memory.lastAssistantSpeech || conv.welcomePrompt;
      return finishTurn(repeatText, {});
    }

    case 'HOME': {
      const reply = detected.declinedFollowUp ? conv.followUpDeclinedNext : conv.welcomePrompt;
      return finishTurn(reply, {
        activeTask: 'NONE',
        taskStep: 'NONE',
        pendingFollowUp: null,
      });
    }

    case 'DOCTOR_SEARCH': {
      // Follow-up attribute question ("Tell me the clinic name", "What is the fee?")
      if (detected.followUpAttribute) {
        const targetDoc = memory.lastDoctor || memory.lastDoctorList[0];
        if (targetDoc) {
          let answer = '';
          switch (detected.followUpAttribute) {
            case 'clinic':
              answer = conv.doctorFollowUpClinic(targetDoc);
              break;
            case 'address':
              answer = conv.doctorFollowUpAddress(targetDoc);
              break;
            case 'fee':
              answer = conv.doctorFollowUpFee(targetDoc);
              break;
            case 'distance':
              answer = conv.doctorFollowUpDistance(targetDoc);
              break;
            case 'timing':
              answer = conv.doctorFollowUpTiming(targetDoc);
              break;
          }
          const alreadyBooked = memory.bookedAppointments.some(
            (b) => b.doctorId === targetDoc.id
          );
          const nextPrompt =
            memory.taskStep === 'CONFIRM_BOOKING' && !alreadyBooked
              ? conv.doctorAskBook
              : conv.whatNext;
          return finishTurn(
            `${answer} ${nextPrompt}`,
            { lastDoctor: targetDoc, lastClinic: targetDoc.clinic },
            { type: 'doctor_detail', doctor: targetDoc }
          );
        }
      }

      // Ask specialty again if user declined specialty confirmation
      if (detected.askSpecialtyAgain) {
        return finishTurn(conv.doctorAskSpecialty, {
          activeTask: 'FIND_DOCTOR',
          taskStep: 'ASK_SPECIALTY',
          lastSelectedDoctorType: null,
        });
      }

      // Specialty confirmed -> ask area
      if (detected.confirmedSpecialty) {
        const spec = memory.lastSelectedDoctorType || 'physician';
        const specSample = SAMPLE_DOCTORS.find((d) => d.specialty === spec) || SAMPLE_DOCTORS[0];
        return finishTurn(conv.doctorAskArea(specSample.specialtyLabels[language]), {
          activeTask: 'FIND_DOCTOR',
          taskStep: 'ASK_AREA',
          lastSelectedDoctorType: spec,
        });
      }

      // Area declined -> ask area again
      if (detected.declinedSearchArea) {
        return finishTurn(conv.doctorAskAreaAgain, {
          activeTask: 'FIND_DOCTOR',
          taskStep: 'ASK_AREA',
          lastDoctorArea: null,
        });
      }

      // Area & search confirmed -> execute doctor search and list 3 doctors
      if (detected.confirmedSearch) {
        const spec = memory.lastSelectedDoctorType || 'physician';
        const area = memory.lastDoctorArea || 'Bistupur';
        const specSample = SAMPLE_DOCTORS.find((d) => d.specialty === spec) || SAMPLE_DOCTORS[0];
        const specLabel = specSample.specialtyLabels[language];
        const results = getDoctorsForSpecialtyAndArea(spec, area);
        const intro = `${conv.doctorSearchingArea(area)} ${conv.doctorFoundListIntro(
          results.length,
          specLabel
        )}`;
        const lines = results.map((doc, idx) => conv.doctorLineItem(idx + 1, doc)).join(' ');
        return finishTurn(
          `${intro} ${lines} ${conv.doctorAskDetails}`,
          {
            activeTask: 'FIND_DOCTOR',
            taskStep: 'SELECT_DOCTOR',
            lastSelectedDoctorType: spec,
            lastDoctorArea: area,
            lastDoctorList: results,
            lastDoctor: results[0] || null,
            lastClinic: results[0]?.clinic || null,
          },
          { type: 'doctors', doctors: results }
        );
      }

      // Confirm booking -> save demo appointment & continue conversation
      if (detected.confirmBooking) {
        const list = memory.lastDoctorList;
        const chosenDoc =
          typeof detected.doctorIndex === 'number' && list[detected.doctorIndex]
            ? list[detected.doctorIndex]
            : memory.lastDoctor || list[0] || SAMPLE_DOCTORS[0];

        const booking: BookedAppointment = {
          id: `apt-${Date.now()}`,
          doctorId: chosenDoc.id,
          doctorName: chosenDoc.name,
          specialtyLabel: chosenDoc.specialtyLabels[language],
          clinic: chosenDoc.clinic,
          area: chosenDoc.area,
          fee: chosenDoc.fee,
          timings: chosenDoc.timings,
          bookedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        return finishTurn(
          conv.doctorBookingSuccess(chosenDoc),
          {
            activeTask: 'NONE',
            lastTask: 'FIND_DOCTOR',
            taskStep: 'NONE',
            lastDoctor: chosenDoc,
            lastClinic: chosenDoc.clinic,
            bookedAppointments: [booking, ...memory.bookedAppointments].slice(0, 10),
            pendingFollowUp: null,
          },
          { type: 'booking_confirmed', booking, doctor: chosenDoc }
        );
      }

      // Details for Doctor 1 / 2 / 3 -> explain and ask booking confirmation
      if (typeof detected.doctorIndex === 'number') {
        const list = memory.lastDoctorList;
        const selected = list[detected.doctorIndex];
        if (!selected) {
          return finishTurn(conv.doctorWhichOneUnclear, {
            activeTask: 'FIND_DOCTOR',
            taskStep: 'SELECT_DOCTOR',
          });
        }
        const details = conv.doctorDetailsReadout(selected, language);
        return finishTurn(
          `${details} ${conv.doctorAskBook}`,
          {
            activeTask: 'FIND_DOCTOR',
            taskStep: 'CONFIRM_BOOKING',
            lastDoctor: selected,
            lastClinic: selected.clinic,
          },
          { type: 'doctor_detail', doctor: selected }
        );
      }

      // Specialty missing -> ask specialty
      const spec =
        detected.doctorType ||
        (detected.isAreaFollowUp ? memory.lastSelectedDoctorType : null);
      if (!spec) {
        return finishTurn(conv.doctorAskSpecialty, {
          activeTask: 'FIND_DOCTOR',
          taskStep: 'ASK_SPECIALTY',
        });
      }

      const specSample = SAMPLE_DOCTORS.find((d) => d.specialty === spec) || SAMPLE_DOCTORS[0];
      const specLabel = specSample.specialtyLabels[language];
      const area = detected.area;

      // Both specialty & area provided -> Global Confirmation before searching!
      if (area) {
        return finishTurn(conv.doctorConfirmSpecialtyAndArea(specLabel, area), {
          activeTask: 'FIND_DOCTOR',
          taskStep: 'CONFIRM_DOCTOR_SEARCH',
          lastSelectedDoctorType: spec,
          lastDoctorArea: area,
        });
      }

      // Only specialty provided -> Global Confirmation first before asking area
      return finishTurn(conv.doctorConfirmSpecialty(specLabel), {
        activeTask: 'FIND_DOCTOR',
        taskStep: 'CONFIRM_SPECIALTY',
        lastSelectedDoctorType: spec,
        lastDoctorArea: null,
      });
    }

    case 'MEDICINE_REMINDER': {
      // Final YES -> Save reminder to sessionStorage
      if (detected.subAction === 'confirm_yes' && memory.pendingReminderDraft) {
        const draft = memory.pendingReminderDraft;
        const savedPreview: ReminderItem = {
          id: `rem-preview-${Date.now()}`,
          title: draft.medicineName,
          time: draft.timeHHMM,
          scheduledDate: draft.scheduledDate,
          scheduledDateISO: draft.scheduledDateISO,
          displayTime: draft.displayTime,
          enabled: true,
        };
        return finishTurn(
          conv.reminderSavedSuccess,
          {
            activeTask: 'NONE',
            lastTask: 'MEDICINE_REMINDER',
            taskStep: 'NONE',
            lastMedicine: draft.medicineName,
            pendingReminderDraft: null,
          },
          { type: 'reminder_saved', reminder: savedPreview },
          {
            saveReminder: {
              title: draft.medicineName,
              timeHHMM: draft.timeHHMM,
              scheduledDate: draft.scheduledDate,
              scheduledDateISO: draft.scheduledDateISO,
              displayTime: draft.displayTime,
            },
          }
        );
      }

      // Medicine name confirmed -> Ask time
      if (detected.subAction === 'confirm_med_yes') {
        const medName =
          memory.lastMedicine || TranslationService.getTapCommands(language).medicineFallback;
        return finishTurn(conv.reminderAskTime(medName), {
          activeTask: 'MEDICINE_REMINDER',
          taskStep: 'ASK_REMINDER_TIME',
        });
      }

      // Declined -> Ask again
      if (detected.subAction === 'confirm_no') {
        return finishTurn(conv.reminderCancelledAskAgain, {
          activeTask: 'MEDICINE_REMINDER',
          taskStep: 'ASK_MED_NAME',
          pendingReminderDraft: null,
        });
      }

      // Time provided -> Read back and require YES confirmation
      if (detected.subAction === 'provide_time') {
        const parsed = parseNaturalReminderTime(rawPhrase);
        const medName =
          memory.lastMedicine || TranslationService.getTapCommands(language).medicineFallback;
        if (!parsed) {
          return finishTurn(conv.reminderInvalidTime, {
            activeTask: 'MEDICINE_REMINDER',
            taskStep: 'ASK_REMINDER_TIME',
          });
        }
        const humanTime = parsed.displayTime[language];
        return finishTurn(conv.reminderReadBack(medName, humanTime), {
          activeTask: 'MEDICINE_REMINDER',
          taskStep: 'CONFIRM_REMINDER',
          pendingReminderDraft: {
            medicineName: medName,
            timeHHMM: parsed.timeHHMM,
            scheduledDate: parsed.scheduledDate,
            scheduledDateISO: parsed.scheduledDateISO,
            displayTime: humanTime,
          },
        });
      }

      // Medicine name provided -> Confirm medicine name first!
      const extractedMed =
        detected.subAction === 'provide_medicine_name'
          ? detected.medicineName || rawPhrase.trim()
          : extractInlineMedicineFromReminderPhrase(rawPhrase);

      if (!extractedMed) {
        return finishTurn(conv.reminderAskMedicine, {
          activeTask: 'MEDICINE_REMINDER',
          taskStep: 'ASK_MED_NAME',
          pendingReminderDraft: null,
        });
      }

      const inlineTime = parseNaturalReminderTime(rawPhrase);
      if (inlineTime) {
        const humanTime = inlineTime.displayTime[language];
        return finishTurn(conv.reminderReadBack(extractedMed, humanTime), {
          activeTask: 'MEDICINE_REMINDER',
          taskStep: 'CONFIRM_REMINDER',
          lastMedicine: extractedMed,
          pendingReminderDraft: {
            medicineName: extractedMed,
            timeHHMM: inlineTime.timeHHMM,
            scheduledDate: inlineTime.scheduledDate,
            scheduledDateISO: inlineTime.scheduledDateISO,
            displayTime: humanTime,
          },
        });
      }

      return finishTurn(conv.reminderConfirmMedicine(extractedMed), {
        activeTask: 'MEDICINE_REMINDER',
        taskStep: 'CONFIRM_MED_NAME',
        lastMedicine: extractedMed,
        pendingReminderDraft: null,
      });
    }

    case 'MEDICINE_HELP': {
      if (detected.subAction === 'test_alert') {
        return finishTurn(
          `${active.replies.remindersOpenedVoice} ${conv.whatNext}`,
          { activeTask: 'NONE', taskStep: 'NONE' },
          undefined,
          { triggerTestAlert: true }
        );
      }

      if (detected.subAction === 'quick_water_reminder') {
        const d = new Date(Date.now() + 60_000);
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        const timeStr = `${hh}:${mm}`;
        return finishTurn(
          `${active.replies.reminderAddedVoice(active.ui.presetWaterTitle, timeStr)} ${conv.whatNext}`,
          { activeTask: 'NONE', taskStep: 'NONE' },
          undefined,
          {
            saveReminder: {
              title: active.ui.presetWaterTitle,
              timeHHMM: timeStr,
              scheduledDate: d.toISOString().slice(0, 10),
              scheduledDateISO: d.toISOString(),
              displayTime: timeStr,
            },
          }
        );
      }

      if (detected.subAction === 'mark_taken') {
        const nextPending = medicines.find((m) => m.status !== 'taken');
        if (nextPending) {
          const medName =
            SAMPLE_MEDICINE_TRANSLATIONS[nextPending.id]?.[language]?.name ?? nextPending.name;
          return finishTurn(
            `${active.replies.medicineMarkedTakenVoice(medName)} ${conv.whatNext}`,
            {
              activeTask: 'NONE',
              lastTask: 'MEDICINE_CHECK',
              taskStep: 'NONE',
              lastMedicine: medName,
            },
            { type: 'medicines_list' },
            { toggleNextMedicine: true }
          );
        }
        return finishTurn(
          `${active.replies.medicineAllTakenVoice} ${conv.whatNext}`,
          { activeTask: 'NONE', taskStep: 'NONE' },
          { type: 'medicines_list' }
        );
      }

      // If not confirmed yet, ask confirmation before reading medicines
      if (!detected.confirmed) {
        return finishTurn(conv.medicineCheckConfirm, {
          activeTask: 'MEDICINE_CHECK',
          taskStep: 'CONFIRM_MEDICINE_CHECK',
        });
      }

      const taken = medicines.filter((m) => m.status === 'taken').length;
      const remaining = medicines
        .filter((m) => m.status !== 'taken')
        .map((m) => SAMPLE_MEDICINE_TRANSLATIONS[m.id]?.[language]?.name ?? m.name)
        .join(', ');
      return finishTurn(
        `${active.replies.medicineSummaryVoice(taken, medicines.length, remaining)} ${conv.whatNext}`,
        {
          activeTask: 'NONE',
          lastTask: 'MEDICINE_CHECK',
          taskStep: 'NONE',
          lastMedicineStatus: `${taken}/${medicines.length}`,
        },
        { type: 'medicines_list' }
      );
    }

    case 'HEALTH_QUESTION': {
      if (detected.declined) {
        return finishTurn(conv.symptomAskAgain, {
          activeTask: 'NONE',
          taskStep: 'NONE',
        });
      }

      const symptomId: SymptomId = detected.symptom || memory.lastSymptom || 'headache';
      const topic =
        PREDEFINED_SYMPTOM_TOPICS.find((t) => t.id === symptomId) ||
        PREDEFINED_SYMPTOM_TOPICS[0];

      // Global Confirmation before delivering health guidance
      if (!detected.confirmed) {
        return finishTurn(conv.symptomConfirm(topic.titles[language]), {
          activeTask: 'SYMPTOM_CARE',
          taskStep: 'CONFIRM_SYMPTOM',
          lastSymptom: symptomId,
        });
      }

      const guidance = conv.symptomSafeGuidance(
        topic.titles[language],
        topic.summary[language],
        topic.comfortSteps[language].join(' '),
        topic.whenToSeekCare[language]
      );

      return finishTurn(`${guidance} ${conv.whatNext}`, {
        activeTask: 'NONE',
        lastTask: 'SYMPTOM_CARE',
        taskStep: 'NONE',
        lastSymptom: symptomId,
      });
    }

    case 'REPORT_EXPLAINER': {
      // Global Confirmation before explaining sample report values
      if (!detected.confirmed) {
        return finishTurn(conv.reportExplainConfirm, {
          activeTask: 'REPORT_EXPLAINER',
          taskStep: 'CONFIRM_REPORT_EXPLAIN',
        });
      }

      const lines = SAMPLE_REPORT_VALUES.map(
        (item) =>
          `${item.testName[language]}: ${item.value} (${item.statusLabels[language]}). ${item.plainNote[language]}`
      ).join(' ');

      return finishTurn(
        `${conv.reportExplainSummaryPrefix} ${lines} ${conv.reportExplainSummarySuffix} ${conv.whatNext}`,
        {
          activeTask: 'NONE',
          lastTask: 'REPORT_EXPLAINER',
          taskStep: 'NONE',
        },
        { type: 'report_values', reportValues: SAMPLE_REPORT_VALUES }
      );
    }

    case 'WOMENS_HEALTH': {
      if (detected.subAction === 'ask_last_period') {
        return finishTurn(conv.womensAskLastPeriod, {
          activeTask: 'WOMENS_HEALTH',
          taskStep: 'ASK_LAST_PERIOD',
        });
      }

      if (detected.subAction === 'provide_last_period') {
        const parsed = parseSpokenCalendarDate(rawPhrase, language);
        if (!parsed) {
          return finishTurn(conv.womensInvalidDate, {
            activeTask: 'WOMENS_HEALTH',
            taskStep: 'ASK_LAST_PERIOD',
          });
        }
        return finishTurn(conv.womensConfirmLastPeriod(parsed.displayDate), {
          activeTask: 'WOMENS_HEALTH',
          taskStep: 'CONFIRM_LAST_PERIOD',
          pendingWomensLastPeriod: parsed.isoDate,
        });
      }

      if (detected.subAction === 'confirm_last_period_yes') {
        return finishTurn(conv.womensAskCycleLength, {
          activeTask: 'WOMENS_HEALTH',
          taskStep: 'ASK_CYCLE_LENGTH',
        });
      }

      if (detected.subAction === 'provide_cycle_length') {
        const days = parseCycleLengthDays(rawPhrase);
        if (!days) {
          return finishTurn(conv.womensInvalidCycleLength, {
            activeTask: 'WOMENS_HEALTH',
            taskStep: 'ASK_CYCLE_LENGTH',
          });
        }
        return finishTurn(conv.womensConfirmCycleLength(days), {
          activeTask: 'WOMENS_HEALTH',
          taskStep: 'CONFIRM_CYCLE_LENGTH',
          pendingWomensCycleLength: days,
        });
      }

      if (detected.subAction === 'confirm_cycle_length_yes') {
        const lastStart =
          memory.pendingWomensLastPeriod || new Date(Date.now() - 14 * 86_400_000).toISOString().slice(0, 10);
        const cycleDays = memory.pendingWomensCycleLength || 28;
        const estimate = computeNextPeriodDate(lastStart, cycleDays, language);

        return finishTurn(
          `${conv.womensEstimateResult(estimate.display)} ${conv.whatNext}`,
          {
            activeTask: 'NONE',
            lastTask: 'WOMENS_HEALTH',
            taskStep: 'NONE',
          },
          {
            type: 'womens_estimate',
            womensEstimate: {
              lastPeriodStart: lastStart,
              cycleLengthDays: cycleDays,
              estimatedNextPeriod: estimate.display,
            },
          },
          {
            saveWomensPeriodData: {
              lastPeriodStart: lastStart,
              cycleLengthDays: cycleDays,
              estimatedNextPeriod: estimate.iso,
            },
          }
        );
      }

      // Initial Women's Health confirmation
      return finishTurn(conv.womensConfirmStart, {
        activeTask: 'WOMENS_HEALTH',
        taskStep: 'CONFIRM_WOMENS_START',
      });
    }

    case 'UNKNOWN':
    default:
      return finishTurn(`${active.replies.unknownCommandVoice} ${conv.whatNext}`, {});
  }
}
