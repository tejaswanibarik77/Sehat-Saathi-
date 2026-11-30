import { LanguageCode } from '../types/health';

export interface LanguageConfig {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  speechLang: string;
  greetingVoice: string;
  voicePromptHint: string;
  doctorDisclaimer: string;
  ui: {
    appName: string;
    appSubtitle: string;
    chooseLanguageTitle: string;
    chooseLanguageSubtitle: string;
    continueBtn: string;
    homeBtn: string;
    backBtn: string;
    changeLanguageBtn: string;
    tapToSpeak: string;
    listeningNow: string;
    stopListening: string;
    readAloud: string;
    stopSpeaking: string;
    muteVoice: string;
    unmuteVoice: string;
    autoListenOn: string;
    autoListenOff: string;
    voiceTrySaying: string;
    sessionPrivacyNote: string;
    alwaysConsultDoctor: string;
    homeTitle: string;
    homeSubtitle: string;
    homeExamples: string[];
    flowSymptomsTitle: string;
    flowSymptomsDesc: string;
    flowMedicinesTitle: string;
    flowMedicinesDesc: string;
    flowRemindersTitle: string;
    flowRemindersDesc: string;
    flowWomensTitle: string;
    flowWomensDesc: string;
    flowDoctorTitle: string;
    flowDoctorDesc: string;
    flowReportTitle: string;
    flowReportDesc: string;
    flowEmergencyTitle: string;
    flowEmergencyDesc: string;
    emergencyBannerTitle: string;
    emergencyBannerBody: string;
    detectedPhraseLabel: string;
    openEmergencyBtn: string;
    dismissBtn: string;
    markTaken: string;
    markPending: string;
    takenLabel: string;
    pendingLabel: string;
    skippedLabel: string;
    addMedicine: string;
    addReminder: string;
    testAlertNow: string;
    reminderFiredTitle: string;
    snooze5Min: string;
    markDone: string;
    speakInputPlaceholder: string;
    submitPhraseBtn: string;
    chatTitle: string;
    chatEmpty: string;
    youLabel: string;
    assistantLabel: string;
    nextOptionsLabel: string;
    homeMetaSymptoms: string;
    homeMetaMedicines: (taken: number, total: number) => string;
    homeMetaReminders: (count: number) => string;
    homeMetaWomens: (day: number) => string;
    homeMetaDoctor: string;
    homeMetaReport: string;
    homeMetaEmergency: string;
    symptomsIntro: string;
    whenToSeekCareTitle: string;
    medicinesProgress: (taken: number, total: number) => string;
    medicinesAddNote: string;
    medicinePlaceholder: string;
    mealMorning: string;
    mealAfternoon: string;
    mealEvening: string;
    remindersIntro: string;
    reminderPlaceholder: string;
    reminderActive: string;
    reminderPaused: string;
    reminderDoneToday: string;
    reminderOn: string;
    reminderOff: string;
    ringNow: string;
    presetWaterLabel: string;
    presetWaterTitle: string;
    presetEveningMedLabel: string;
    presetEveningMedTitle: string;
    presetDoctorPrepLabel: string;
    presetDoctorPrepTitle: string;
    womensIntro: string;
    cycleDayLabel: string;
    dayPrefix: (day: number) => string;
    lastPeriodLabel: string;
    cycleLengthLabel: string;
    todaysCheckinTitle: string;
    womensNotePlaceholder: string;
    saveNoteBtn: string;
    recentCheckinsTitle: string;
    doctorSearchIntro: string;
    doctorAreaPlaceholder: string;
    doctorSearchBtn: string;
    doctorBookBtn: string;
    doctorBookedLabel: string;
    reportIntro: string;
    reportAskPlaceholder: string;
    reportExplainBtn: string;
    emergencyImportantNotice: string;
    emergencyWarningHeading: string;
    callPrefix: (num: string) => string;
  };
  replies: {
    emergencyVoiceAlert: string;
    emergencyOpenedVoice: string;
    symptomsSummaryVoice: (title: string, summary: string, steps: string, warning: string) => string;
    symptomNextQuestion: string;
    whatNextQuestion: string;
    doctorAskAreaVoice: (specialtyLabel: string) => string;
    doctorResultsVoice: (specialtyLabel: string, area: string, count: number) => string;
    doctorBookingConfirmedVoice: (doctorName: string, area: string) => string;
    reportExplainedVoice: (title: string, explanation: string, note: string) => string;
    reportAskDoctorFollowUp: string;
    medicinesOpenedVoice: string;
    medicineMarkedTakenVoice: (name: string) => string;
    medicineMarkedPendingVoice: (name: string) => string;
    medicineAllTakenVoice: string;
    medicineAddedVoice: (name: string) => string;
    medicineSummaryVoice: (taken: number, total: number, remaining: string) => string;
    remindersOpenedVoice: string;
    remindersSummaryVoice: (count: number) => string;
    reminderAddedVoice: (title: string, time: string) => string;
    reminderAlertVoice: (title: string) => string;
    womensOpenedVoice: string;
    womensSummaryVoice: (day: number) => string;
    womensLoggedVoice: (comfortLabel: string) => string;
    unknownCommandVoice: string;
    languagePromptVoice: string;
    homeSummaryVoice: string;
  };
  voiceErrors: {
    unsupported: string;
    blocked: string;
    unclear: string;
    failedStart: string;
  };
  quickPhrases: {
    home: string[];
    symptoms: string[];
    medicines: string[];
    reminders: string[];
    womens_health: string[];
    doctor_search: string[];
    report_explainer: string[];
    emergency: string[];
  };
}

export const LANGUAGES: Record<LanguageCode, LanguageConfig> = {
  en: {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    speechLang: 'en-IN',
    greetingVoice:
      "Welcome to Swasthya Saathi AI. Please tell me your health concern. For example: I have a headache, I need a doctor, Explain my report, Medicine reminder, Women's health, or say Emergency.",
    voicePromptHint: 'Speak naturally: "I have a headache", "I need a heart doctor", "Explain my blood report", or "I forgot my medicine"',
    doctorDisclaimer: 'This information is general guidance only. Please consult a doctor for medical advice.',
    ui: {
      appName: 'Swasthya Saathi AI',
      appSubtitle: 'Conversational Voice Health Assistant',
      chooseLanguageTitle: 'Choose Your Language',
      chooseLanguageSubtitle: 'Tap a large card below or say the language name aloud.',
      continueBtn: 'Continue',
      homeBtn: 'Home',
      backBtn: 'Back',
      changeLanguageBtn: 'Language',
      tapToSpeak: 'Tap to Speak',
      listeningNow: 'Listening… Speak naturally',
      stopListening: 'Stop Listening',
      readAloud: 'Read Aloud',
      stopSpeaking: 'Stop Voice',
      muteVoice: 'Voice On',
      unmuteVoice: 'Voice Muted',
      autoListenOn: 'Auto-Listen: On',
      autoListenOff: 'Auto-Listen: Off',
      voiceTrySaying: 'Try saying:',
      sessionPrivacyNote:
        'Saved only in this browser session. We never ask for or store Aadhaar, PAN, or identity numbers.',
      alwaysConsultDoctor: 'This information is general guidance only. Please consult a doctor for medical advice.',
      homeTitle: 'Please tell me your health concern.',
      homeSubtitle: 'Speak naturally using the microphone, or tap any option below.',
      homeExamples: [
        'I have a headache.',
        'I need a doctor.',
        'Explain my report.',
        'Medicine reminder.',
        "Women's health.",
        'Or say Emergency.',
      ],
      flowSymptomsTitle: 'Symptom & Care Guide',
      flowSymptomsDesc: 'Safe non-diagnostic guidance for common symptoms',
      flowMedicinesTitle: 'My Medicines',
      flowMedicinesDesc: 'Check off your doctor-prescribed daily medicines',
      flowRemindersTitle: 'Reminders',
      flowRemindersDesc: 'Set spoken alerts for medicines and water breaks',
      flowWomensTitle: "Women's Health",
      flowWomensDesc: 'Track cycle dates, comfort notes, and safe care tips',
      flowDoctorTitle: 'Find Doctor',
      flowDoctorDesc: 'Search by specialist and area, then save an appointment request',
      flowReportTitle: 'Report Explainer',
      flowReportDesc: 'Understand common blood report terms in plain language',
      flowEmergencyTitle: 'Emergency Help',
      flowEmergencyDesc: 'Urgent warning signs and emergency helpline numbers',
      emergencyBannerTitle: 'Urgent Warning Signs Detected',
      emergencyBannerBody:
        'If someone has severe symptoms, call emergency services right away. This app does not dispatch ambulances. Please consult a doctor.',
      detectedPhraseLabel: 'Detected phrase',
      openEmergencyBtn: 'Open Emergency Numbers',
      dismissBtn: 'Close',
      markTaken: 'Mark Taken',
      markPending: 'Reset to Pending',
      takenLabel: 'Taken',
      pendingLabel: 'Pending',
      skippedLabel: 'Skipped',
      addMedicine: 'Add Medicine Note',
      addReminder: 'Add Reminder',
      testAlertNow: 'Test Voice Alert',
      reminderFiredTitle: 'Reminder Alert',
      snooze5Min: 'Remind in 5 min',
      markDone: 'Done',
      speakInputPlaceholder: 'Ask naturally (e.g. "I have a headache", "I need a heart doctor")',
      submitPhraseBtn: 'Send',
      chatTitle: 'Conversation',
      chatEmpty: 'Your voice or text conversation will appear here.',
      youLabel: 'You',
      assistantLabel: 'Swasthya Saathi',
      nextOptionsLabel: 'What would you like to do next?',
      homeMetaSymptoms: '8 safe symptom guides · Non-diagnostic',
      homeMetaMedicines: (taken, total) => `${taken} of ${total} taken today`,
      homeMetaReminders: (count) => `${count} active alerts`,
      homeMetaWomens: (day) => `Cycle Day ${day} · Session log`,
      homeMetaDoctor: 'Cardiologist · Gynecologist · Physician',
      homeMetaReport: 'Hemoglobin · Glucose · Platelets · Lipids',
      homeMetaEmergency: 'Helplines 112 · 108 · 104 · 181',
      symptomsIntro:
        'Choose a predefined symptom or describe how you feel. We never diagnose conditions.',
      whenToSeekCareTitle: 'When to get immediate medical attention',
      medicinesProgress: (taken, total) =>
        `${taken} of ${total} marked taken in this session · Follow only your doctor’s prescription.`,
      medicinesAddNote:
        'Record only medicines already prescribed by your doctor. We never prescribe or recommend medicines.',
      medicinePlaceholder: 'Medicine label (e.g. Morning Vitamin)',
      mealMorning: 'Morning · After Meal',
      mealAfternoon: 'Afternoon · With Lunch',
      mealEvening: 'Evening · After Dinner',
      remindersIntro:
        'Active reminders chime and speak aloud automatically when the clock matches.',
      reminderPlaceholder: 'Reminder title (e.g. Drink warm water)',
      reminderActive: 'Active',
      reminderPaused: 'Paused',
      reminderDoneToday: 'Done today',
      reminderOn: 'On',
      reminderOff: 'Paused',
      ringNow: 'Ring Now',
      presetWaterLabel: 'Drink Water (+1 min)',
      presetWaterTitle: 'Drink Clean Water',
      presetEveningMedLabel: 'Evening Medicine (20:30)',
      presetEveningMedTitle: 'Evening Medicine Check',
      presetDoctorPrepLabel: 'Doctor Call Prep (10:00)',
      presetDoctorPrepTitle: 'Prepare Questions for Doctor',
      womensIntro:
        'Simple session log for cycle dates and daily comfort. Does not diagnose conditions.',
      cycleDayLabel: 'Current Cycle Day',
      dayPrefix: (day) => `Day ${day}`,
      lastPeriodLabel: 'Last Period Start Date',
      cycleLengthLabel: 'Usual Cycle Length (Days)',
      todaysCheckinTitle: "Today's Comfort Check-in",
      womensNotePlaceholder: 'Optional personal comfort note (no ID numbers)',
      saveNoteBtn: 'Save Note',
      recentCheckinsTitle: 'Recent Session Check-ins',
      doctorSearchIntro: 'Select a doctor specialty and enter your area or city.',
      doctorAreaPlaceholder: 'Enter area or city (e.g. Central Sector, Bhubaneswar)',
      doctorSearchBtn: 'Search Doctors',
      doctorBookBtn: 'Request Appointment',
      doctorBookedLabel: 'Appointment request saved in this session',
      reportIntro: 'Tap a lab test term or type what appears on your blood report for a plain-language explanation.',
      reportAskPlaceholder: 'Type a report term (e.g. Hemoglobin, Sugar, Platelets)',
      reportExplainBtn: 'Explain Term',
      emergencyImportantNotice:
        'Important: Emergency services have NOT been dispatched automatically. Please call a helpline below or visit the nearest hospital immediately. Please consult a doctor.',
      emergencyWarningHeading: 'Recognize Urgent Warning Signs',
      callPrefix: (num) => `Call ${num}`,
    },
    replies: {
      emergencyVoiceAlert:
        'Urgent warning signs detected. Emergency services are not dispatched automatically. Please call 112 or 108 right away. Please consult a doctor.',
      emergencyOpenedVoice:
        'Opening Emergency Help. This app does not dispatch ambulances. Call 112 or 108. Please consult a doctor.',
      symptomsSummaryVoice: (title, summary, steps, warning) =>
        `${title}. ${summary} ${steps} ${warning} Would you like me to find a doctor, check medicines, or answer another health question? What would you like to do next?`,
      symptomNextQuestion:
        'Would you like me to find a doctor, check medicines, or answer another health question? What would you like to do next?',
      whatNextQuestion: 'What next can I help you with?',
      doctorAskAreaVoice: (specialtyLabel) =>
        `I can help you find a ${specialtyLabel}. What area are you looking in?`,
      doctorResultsVoice: (specialtyLabel, area, count) =>
        `I found ${count} options for ${specialtyLabel} near ${area}. Would you like to book this appointment?`,
      doctorBookingConfirmedVoice: (doctorName, area) =>
        `Your appointment request with ${doctorName} in ${area} is noted for this session. Please confirm directly with the clinic and consult a doctor. What next can I help you with?`,
      reportExplainedVoice: (title, explanation, note) =>
        `${title}. ${explanation} ${note} Would you like to find a doctor? What next can I help you with?`,
      reportAskDoctorFollowUp: 'Would you like to find a doctor? What next can I help you with?',
      medicinesOpenedVoice:
        'Opening My Medicines. Follow only your doctor prescription. Would you like me to set a reminder? What next can I help you with?',
      medicineMarkedTakenVoice: (name) =>
        `Marked ${name} as taken. Would you like me to set a reminder? Please consult a doctor. What next can I help you with?`,
      medicineMarkedPendingVoice: (name) =>
        `${name} reset to pending. Would you like me to set a reminder? Please consult a doctor.`,
      medicineAllTakenVoice:
        'All listed medicines are marked taken today. Would you like me to set a reminder? Please consult a doctor. What next can I help you with?',
      medicineAddedVoice: (name) =>
        `Added ${name} to your daily checklist. Would you like me to set a reminder? Please consult a doctor.`,
      medicineSummaryVoice: (taken, total, remaining) =>
        remaining
          ? `You have ${taken} of ${total} medicines taken today. Remaining: ${remaining}. Would you like me to set a reminder? Please consult a doctor.`
          : `All ${total} listed medicines are marked taken today. Would you like me to set a reminder? Please consult a doctor.`,
      remindersOpenedVoice:
        'Opening Reminders. Say remind me to drink water, or tap Add Reminder. What next can I help you with?',
      remindersSummaryVoice: (count) =>
        `You have ${count} active reminders. What would you like to do next?`,
      reminderAddedVoice: (title, time) =>
        `Reminder added for ${title} at ${time}. Please consult a doctor. What next can I help you with?`,
      reminderAlertVoice: (title) =>
        `Reminder: ${title}. Please consult a doctor for medical advice.`,
      womensOpenedVoice:
        "Opening Women's Health. Would you like to save this information or log how you feel today? Please consult a doctor. What next can I help you with?",
      womensSummaryVoice: (day) =>
        `You are on cycle day ${day}. Would you like to save this information? Please consult a doctor. What next can I help you with?`,
      womensLoggedVoice: (comfortLabel) =>
        `Saved ${comfortLabel} in Women's Health. Would you like to save another note or find a doctor? Please consult a doctor. What next can I help you with?`,
      unknownCommandVoice:
        'I did not understand that. Please tell me your health concern. For example: I have fever. I need a doctor. Explain my report. Medicine reminder.',
      languagePromptVoice:
        'Choose your language. Say English, Hindi, Bengali, Odia, Tamil, Telugu, or Marathi.',
      homeSummaryVoice:
        "Please tell me your health concern. For example: I have a headache, I need a doctor, Explain my report, Medicine reminder, Women's health, or say Emergency.",
    },
    voiceErrors: {
      unsupported:
        'Microphone speech recognition is not supported in this browser. Use the quick phrases or type below.',
      blocked:
        'Microphone access was blocked. Tap any quick phrase or type below.',
      unclear: 'Could not hear clearly. Please speak again or use a quick phrase.',
      failedStart: 'Unable to start microphone. Please use the quick phrases or text box.',
    },
    quickPhrases: {
      home: [
        'I have a headache',
        'I need a heart doctor',
        'Explain my blood report',
        'I forgot my medicine',
        "Women's health",
      ],
      symptoms: ['I have fever', 'What should I do?', 'I need a doctor', 'Go home'],
      medicines: ['Mark morning taken', 'Set a reminder', 'Read medicines', 'Go home'],
      reminders: ['Remind me to drink water', 'Test alert', 'Go home'],
      womens_health: ['Mild cramps', 'Comfortable', 'Save', 'Go home'],
      doctor_search: ['Heart doctor', 'Gynecologist', 'Central Sector', 'Go home'],
      report_explainer: ['Hemoglobin', 'Blood sugar', 'Find a doctor', 'Go home'],
      emergency: ['Repeat', 'Go home'],
    },
  },
  hi: {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    speechLang: 'hi-IN',
    greetingVoice:
      'स्वास्थ्य साथी एआई में आपका स्वागत है। कृपया अपनी स्वास्थ्य समस्या बताएँ। उदाहरण के लिए: मुझे सिर दर्द है, मुझे डॉक्टर चाहिए, मेरी रिपोर्ट समझाएँ, दवा रिमाइंडर, महिला स्वास्थ्य, या आपातकाल बोलें।',
    voicePromptHint: 'स्वाभाविक रूप से बोलें: "मुझे सिर दर्द है", "हृदय रोग डॉक्टर चाहिए", "मेरी रिपोर्ट समझाएँ"',
    doctorDisclaimer: 'यह जानकारी केवल सामान्य मार्गदर्शन है। चिकित्सा सलाह के लिए कृपया डॉक्टर से मिलें।',
    ui: {
      appName: 'स्वास्थ्य साथी AI',
      appSubtitle: 'संवादात्मक वॉइस स्वास्थ्य सहायक',
      chooseLanguageTitle: 'अपनी भाषा चुनें',
      chooseLanguageSubtitle: 'नीचे दिए बड़े कार्ड पर टैप करें या भाषा का नाम बोलें।',
      continueBtn: 'आगे बढ़ें',
      homeBtn: 'होम',
      backBtn: 'वापस',
      changeLanguageBtn: 'भाषा',
      tapToSpeak: 'बोलने के लिए दबाएँ',
      listeningNow: 'सुन रहे हैं… अपनी बात साफ बोलें',
      stopListening: 'सुनना रोकें',
      readAloud: 'सुनें (आवाज़)',
      stopSpeaking: 'आवाज़ रोकें',
      muteVoice: 'आवाज़ चालू',
      unmuteVoice: 'आवाज़ बंद',
      autoListenOn: 'ऑटो-सुनना: चालू',
      autoListenOff: 'ऑटो-सुनना: बंद',
      voiceTrySaying: 'यह बोलकर देखें:',
      sessionPrivacyNote:
        'जानकारी केवल इस सेशन में सुरक्षित है। हम कभी आधार, पैन या पहचान नंबर नहीं पूछते।',
      alwaysConsultDoctor: 'यह जानकारी केवल सामान्य मार्गदर्शन है। कृपया डॉक्टर से सलाह लें।',
      homeTitle: 'कृपया अपनी स्वास्थ्य समस्या बताएँ।',
      homeSubtitle: 'माइक दबाकर स्वाभाविक रूप से बोलें, या नीचे से कोई विकल्प चुनें।',
      homeExamples: [
        'मुझे सिर दर्द है।',
        'मुझे डॉक्टर चाहिए।',
        'मेरी रिपोर्ट समझाएँ।',
        'दवा रिमाइंडर।',
        'महिला स्वास्थ्य।',
        'या आपातकाल बोलें।',
      ],
      flowSymptomsTitle: 'लक्षण और देखभाल गाइड',
      flowSymptomsDesc: 'सामान्य लक्षणों के लिए सुरक्षित गैर-निदान मार्गदर्शन',
      flowMedicinesTitle: 'मेरी दवाइयाँ',
      flowMedicinesDesc: 'डॉक्टर द्वारा लिखी दैनिक दवाइयों की स्थिति देखें',
      flowRemindersTitle: 'रिमाइंडर',
      flowRemindersDesc: 'दवा और पानी के लिए बोलने वाला अलर्ट सेट करें',
      flowWomensTitle: 'महिला स्वास्थ्य',
      flowWomensDesc: 'पीरियड की तारीख, आराम नोट्स और देखभाल जानकारी',
      flowDoctorTitle: 'डॉक्टर खोजें',
      flowDoctorDesc: 'विशेषज्ञ और क्षेत्र के अनुसार डॉक्टर खोजें',
      flowReportTitle: 'रिपोर्ट समझें',
      flowReportDesc: 'ब्लड रिपोर्ट के शब्दों को सरल भाषा में समझें',
      flowEmergencyTitle: 'आपातकालीन मदद',
      flowEmergencyDesc: 'गंभीर चेतावनी संकेत और हेल्पलाइन नंबर',
      emergencyBannerTitle: 'गंभीर लक्षण की चेतावनी',
      emergencyBannerBody:
        'यदि गंभीर समस्या है, तो तुरंत आपातकालीन नंबर पर कॉल करें। यह ऐप एम्बुलेंस नहीं भेजता। कृपया डॉक्टर से सलाह लें।',
      detectedPhraseLabel: 'पहचाना गया वाक्य',
      openEmergencyBtn: 'आपातकालीन नंबर देखें',
      dismissBtn: 'बंद करें',
      markTaken: 'दवा ले ली',
      markPending: 'बाकी रखें',
      takenLabel: 'ली गई',
      pendingLabel: 'बाकी',
      skippedLabel: 'छूटी',
      addMedicine: 'दवा का नाम जोड़ें',
      addReminder: 'रिमाइंडर जोड़ें',
      testAlertNow: 'आवाज़ अलर्ट जाँचें',
      reminderFiredTitle: 'रिमाइंडर अलर्ट',
      snooze5Min: '5 मिनट बाद याद दिलाएँ',
      markDone: 'पूरा हुआ',
      speakInputPlaceholder: 'स्वाभाविक रूप से लिखें (जैसे "मुझे सिर दर्द है", "हृदय रोग डॉक्टर")',
      submitPhraseBtn: 'भेजें',
      chatTitle: 'बातचीत (चैट इतिहास)',
      chatEmpty: 'आपकी आवाज़ या संदेश की बातचीत यहाँ दिखाई देगी।',
      youLabel: 'आप',
      assistantLabel: 'स्वास्थ्य साथी',
      nextOptionsLabel: 'अब आप आगे क्या करना चाहेंगे?',
      homeMetaSymptoms: '8 सुरक्षित लक्षण गाइड · कोई निदान नहीं',
      homeMetaMedicines: (taken, total) => `आज ${total} में से ${taken} दवाइयाँ ली गईं`,
      homeMetaReminders: (count) => `${count} सक्रिय अलर्ट`,
      homeMetaWomens: (day) => `साइकल दिन ${day} · सेशन लॉग`,
      homeMetaDoctor: 'हृदय रोग · महिला रोग · सामान्य चिकित्सक',
      homeMetaReport: 'हीमोग्लोबिन · शुगर · प्लेटलेट्स',
      homeMetaEmergency: 'हेल्पलाइन 112 · 108 · 104 · 181',
      symptomsIntro: 'नीचे से लक्षण चुनें या अपनी समस्या बोलें। हम बीमारी का निदान नहीं करते।',
      whenToSeekCareTitle: 'तुरंत डॉक्टर को कब दिखाएँ',
      medicinesProgress: (taken, total) =>
        `इस सेशन में ${total} में से ${taken} ली गई हैं · केवल डॉक्टर की पर्ची के अनुसार लें।`,
      medicinesAddNote: 'केवल डॉक्टर द्वारा लिखी दवाइयाँ ही यहाँ लिखें। हम कोई दवा नहीं लिखते।',
      medicinePlaceholder: 'दवा का नाम (जैसे सुबह का विटामिन)',
      mealMorning: 'सुबह · नाश्ते के बाद',
      mealAfternoon: 'दोपहर · खाने के साथ',
      mealEvening: 'शाम · रात के खाने के बाद',
      remindersIntro: 'समय पूरा होने पर सक्रिय रिमाइंडर घंटी और आवाज़ के साथ याद दिलाते हैं।',
      reminderPlaceholder: 'रिमाइंडर लिखें (जैसे गुनगुना पानी पिएँ)',
      reminderActive: 'सक्रिय',
      reminderPaused: 'रुका हुआ',
      reminderDoneToday: 'आज पूरा हुआ',
      reminderOn: 'चालू',
      reminderOff: 'बंद',
      ringNow: 'अभी बजाएँ',
      presetWaterLabel: 'पानी पिएँ (+1 मिनट)',
      presetWaterTitle: 'साफ पानी पिएँ',
      presetEveningMedLabel: 'शाम की दवा (20:30)',
      presetEveningMedTitle: 'शाम की दवा जाँच',
      presetDoctorPrepLabel: 'डॉक्टर से बात (10:00)',
      presetDoctorPrepTitle: 'डॉक्टर से पूछने के सवाल लिखें',
      womensIntro: 'पीरियड की तारीख और दैनिक आराम लिखने के लिए सरल लॉग। यह बीमारी का निदान नहीं करता।',
      cycleDayLabel: 'वर्तमान साइकल दिन',
      dayPrefix: (day) => `दिन ${day}`,
      lastPeriodLabel: 'पिछले पीरियड की शुरुआत',
      cycleLengthLabel: 'सामान्य साइकल अवधि (दिन)',
      todaysCheckinTitle: 'आज का आराम चेक-इन',
      womensNotePlaceholder: 'वैकल्पिक नोट लिखें (कोई पहचान नंबर न लिखें)',
      saveNoteBtn: 'नोट सहेजें',
      recentCheckinsTitle: 'हाल के सेशन चेक-इन',
      doctorSearchIntro: 'डॉक्टर की श्रेणी चुनें और अपना क्षेत्र या शहर लिखें।',
      doctorAreaPlaceholder: 'क्षेत्र या शहर लिखें (जैसे सेंट्रल सेक्टर)',
      doctorSearchBtn: 'डॉक्टर खोजें',
      doctorBookBtn: 'अपॉइंटमेंट अनुरोध करें',
      doctorBookedLabel: 'इस सेशन में अपॉइंटमेंट अनुरोध सहेजा गया',
      reportIntro: 'सरल व्याख्या के लिए अपनी ब्लड रिपोर्ट का शब्द चुनें या टाइप करें।',
      reportAskPlaceholder: 'रिपोर्ट शब्द लिखें (जैसे हीमोग्लोबिन, शुगर)',
      reportExplainBtn: 'समझाएँ',
      emergencyImportantNotice:
        'ज़रूरी सूचना: यह ऐप अपने आप एम्बुलेंस नहीं भेजता। कृपया नीचे दिए हेल्पलाइन नंबर पर कॉल करें या तुरंत नजदीकी अस्पताल जाएँ। कृपया डॉक्टर से सलाह लें।',
      emergencyWarningHeading: 'गंभीर चेतावनी संकेतों को पहचानें',
      callPrefix: (num) => `${num} पर कॉल करें`,
    },
    replies: {
      emergencyVoiceAlert:
        'गंभीर चेतावनी संकेत पहचाने गए हैं। यह ऐप एम्बुलेंस नहीं भेजता। कृपया तुरंत 112 या 108 पर कॉल करें। कृपया डॉक्टर से सलाह लें।',
      emergencyOpenedVoice:
        'आपातकालीन मदद खोली गई है। यह ऐप एम्बुलेंस नहीं भेजता। कृपया 112 या 108 पर कॉल करें और डॉक्टर से सलाह लें।',
      symptomsSummaryVoice: (title, summary, steps, warning) =>
        `${title}। ${summary} ${steps} ${warning} क्या आप चाहेंगे कि मैं डॉक्टर खोजूँ, दवाइयाँ देखूँ, या कोई और सवाल पूछें? अब आप आगे क्या करना चाहेंगे?`,
      symptomNextQuestion:
        'क्या आप चाहेंगे कि मैं डॉक्टर खोजूँ, दवाइयाँ देखूँ, या कोई और स्वास्थ्य सवाल पूछें? अब आप आगे क्या करना चाहेंगे?',
      whatNextQuestion: 'अब आगे मैं आपकी क्या मदद कर सकता हूँ?',
      doctorAskAreaVoice: (specialtyLabel) =>
        `मैं ${specialtyLabel} खोजने में आपकी मदद कर सकता हूँ। आप किस क्षेत्र में देख रहे हैं?`,
      doctorResultsVoice: (specialtyLabel, area, count) =>
        `${area} के पास ${specialtyLabel} के लिए ${count} विकल्प मिले। क्या आप यह अपॉइंटमेंट बुक करना चाहेंगे?`,
      doctorBookingConfirmedVoice: (doctorName, area) =>
        `${area} में ${doctorName} के लिए आपका अपॉइंटमेंट अनुरोध इस सेशन में दर्ज कर लिया गया है। कृपया क्लिनिक से सीधे पुष्टि करें और डॉक्टर से मिलें। अब आगे मैं आपकी क्या मदद कर सकता हूँ?`,
      reportExplainedVoice: (title, explanation, note) =>
        `${title}। ${explanation} ${note} क्या आप डॉक्टर खोजना चाहेंगे? अब आगे मैं आपकी क्या मदद कर सकता हूँ?`,
      reportAskDoctorFollowUp: 'क्या आप डॉक्टर खोजना चाहेंगे? अब आगे मैं आपकी क्या मदद कर सकता हूँ?',
      medicinesOpenedVoice:
        'मेरी दवाइयाँ खोली गई हैं। क्या आप चाहेंगे कि मैं रिमाइंडर सेट करूँ? कृपया डॉक्टर से सलाह लें। अब आगे मैं आपकी क्या मदद कर सकता हूँ?',
      medicineMarkedTakenVoice: (name) =>
        `${name} को ली गई के रूप में दर्ज किया गया। क्या आप चाहेंगे कि मैं रिमाइंडर सेट करूँ? कृपया डॉक्टर से सलाह लें।`,
      medicineMarkedPendingVoice: (name) =>
        `${name} को फिर से बाकी में रखा गया। कृपया डॉक्टर से सलाह लें।`,
      medicineAllTakenVoice:
        'आज की सभी दवाइयाँ ली जा चुकी हैं। क्या आप चाहेंगे कि मैं रिमाइंडर सेट करूँ? कृपया डॉक्टर से सलाह लें।',
      medicineAddedVoice: (name) =>
        `${name} को सूची में जोड़ा गया। क्या आप चाहेंगे कि मैं रिमाइंडर सेट करूँ? कृपया डॉक्टर से सलाह लें।`,
      medicineSummaryVoice: (taken, total, remaining) =>
        remaining
          ? `आज ${total} में से ${taken} दवाइयाँ ली गई हैं। बाकी: ${remaining}। क्या आप चाहेंगे कि मैं रिमाइंडर सेट करूँ? कृपया डॉक्टर से सलाह लें।`
          : `आज की सभी ${total} दवाइयाँ ली जा चुकी हैं। क्या आप चाहेंगे कि मैं रिमाइंडर सेट करूँ? कृपया डॉक्टर से सलाह लें।`,
      remindersOpenedVoice:
        'रिमाइंडर खोले गए हैं। पानी पीने का रिमाइंडर बोलें या नया रिमाइंडर जोड़ें। अब आगे मैं आपकी क्या मदद कर सकता हूँ?',
      remindersSummaryVoice: (count) =>
        `आपके ${count} सक्रिय रिमाइंडर हैं। अब आप आगे क्या करना चाहेंगे?`,
      reminderAddedVoice: (title, time) =>
        `${title} के लिए ${time} बजे का रिमाइंडर सेट कर दिया गया है। अब आगे मैं आपकी क्या मदद कर सकता हूँ?`,
      reminderAlertVoice: (title) =>
        `रिमाइंडर: ${title}। कृपया चिकित्सा सलाह के लिए डॉक्टर से संपर्क करें।`,
      womensOpenedVoice:
        'महिला स्वास्थ्य खोला गया है। क्या आप यह जानकारी सहेजना चाहेंगे? कृपया डॉक्टर से सलाह लें। अब आगे मैं आपकी क्या मदद कर सकता हूँ?',
      womensSummaryVoice: (day) =>
        `आपका साइकल दिन ${day} चल रहा है। क्या आप यह जानकारी सहेजना चाहेंगे? कृपया डॉक्टर से सलाह लें।`,
      womensLoggedVoice: (comfortLabel) =>
        `महिला स्वास्थ्य में ${comfortLabel} सहेजा गया। कृपया डॉक्टर से सलाह लें। अब आगे मैं आपकी क्या मदद कर सकता हूँ?`,
      unknownCommandVoice:
        'मैं वह समझ नहीं पाया। कृपया अपनी स्वास्थ्य समस्या बताएँ। उदाहरण के लिए: मुझे बुखार है। मुझे डॉक्टर चाहिए। मेरी रिपोर्ट समझाएँ। दवा रिमाइंडर।',
      languagePromptVoice:
        'अपनी भाषा चुनें। हिन्दी, अंग्रेजी, बंगाली, उड़िया, तमिल, तेलुगु या मराठी बोलें।',
      homeSummaryVoice:
        'कृपया अपनी स्वास्थ्य समस्या बताएँ। उदाहरण के लिए: मुझे सिर दर्द है, मुझे डॉक्टर चाहिए, मेरी रिपोर्ट समझाएँ, दवा रिमाइंडर, महिला स्वास्थ्य, या आपातकाल बोलें।',
    },
    voiceErrors: {
      unsupported: 'इस ब्राउज़र में माइक्रोफ़ोन स्पीच पहचान उपलब्ध नहीं है। नीचे दिए बटन दबाएँ या लिखें।',
      blocked: 'माइक्रोफ़ोन की अनुमति नहीं मिली। आप आसान वाक्य दबा सकते हैं या नीचे लिख सकते हैं।',
      unclear: 'साफ सुनाई नहीं दिया। कृपया फिर से बोलें या आसान वाक्य चुनें।',
      failedStart: 'माइक्रोफ़ोन शुरू नहीं हो सका। आसान बटन या टेक्स्ट बॉक्स का उपयोग करें।',
    },
    quickPhrases: {
      home: ['मुझे सिर दर्द है', 'मुझे दिल का डॉक्टर चाहिए', 'मेरी रिपोर्ट समझाएँ', 'दवा रिमाइंडर', 'महिला स्वास्थ्य'],
      symptoms: ['मुझे बुखार है', 'क्या करूं?', 'मुझे डॉक्टर चाहिए', 'होम'],
      medicines: ['दवा ले ली', 'रिमाइंडर लगाएँ', 'दवाइयाँ पढ़कर सुनाओ', 'होम'],
      reminders: ['पानी पीने का रिमाइंडर', 'अलर्ट जाँचें', 'होम'],
      womens_health: ['हल्का पेट दर्द', 'आरामदायक', 'होम'],
      doctor_search: ['हृदय रोग डॉक्टर', 'महिला डॉक्टर', 'सेंट्रल सेक्टर', 'होम'],
      report_explainer: ['हीमोग्लोबिन', 'शुगर', 'डॉक्टर खोजें', 'होम'],
      emergency: ['दोबारा बोलो', 'होम'],
    },
  },
  bn: {
    code: 'bn',
    nativeName: 'বাংলা',
    englishName: 'Bengali',
    speechLang: 'bn-IN',
    greetingVoice:
      'স্বাস্থ্য সাথী এআই-তে স্বাগতম। অনুগ্রহ করে আপনার স্বাস্থ্য সমস্যার কথা বলুন। যেমন: আমার মাথাব্যথা হয়েছে, ডাক্তার দরকার, রিপোর্ট বুঝিয়ে দিন, ওষুধের রিমাইন্ডার, নারী স্বাস্থ্য, অথবা জরুরি বলুন।',
    voicePromptHint: 'স্বাভাবিকভাবে বলুন: "আমার মাথাব্যথা হয়েছে", "হৃদরোগ ডাক্তার দরকার", "রিপোর্ট বুঝিয়ে দিন"',
    doctorDisclaimer: 'এই তথ্য কেবল সাধারণ নির্দেশনার জন্য। চিকিৎসা পরামর্শের জন্য অনুগ্রহ করে ডাক্তার দেখান।',
    ui: {
      appName: 'স্বাস্থ্য সাথী AI',
      appSubtitle: 'কথোপকথন ভয়েস স্বাস্থ্য সহকারী',
      chooseLanguageTitle: 'আপনার ভাষা বেছে নিন',
      chooseLanguageSubtitle: 'নিচের বড় কার্ডে ট্যাপ করুন অথবা ভাষার নাম বলুন।',
      continueBtn: 'এগিয়ে যান',
      homeBtn: 'হোম',
      backBtn: 'ফিরুন',
      changeLanguageBtn: 'ভাষা',
      tapToSpeak: 'কথা বলতে চাপুন',
      listeningNow: 'শুনছি… স্বাভাবিকভাবে বলুন',
      stopListening: 'থামান',
      readAloud: 'শুনে নিন',
      stopSpeaking: 'ভয়েস থামান',
      muteVoice: 'ভয়েস চালু',
      unmuteVoice: 'ভয়েস বন্ধ',
      autoListenOn: 'অটো-শোনা: চালু',
      autoListenOff: 'অটো-শোনা: বন্ধ',
      voiceTrySaying: 'বলতে পারেন:',
      sessionPrivacyNote:
        'শুধুমাত্র এই ব্রাউজার সেশনে সংরক্ষিত হয়। আধার, প্যান বা পরিচয়পত্র নম্বর চাওয়া হয় না।',
      alwaysConsultDoctor: 'এই তথ্য কেবল সাধারণ নির্দেশনার জন্য। অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।',
      homeTitle: 'অনুগ্রহ করে আপনার স্বাস্থ্য সমস্যার কথা বলুন।',
      homeSubtitle: 'মাইক্রোফোনে স্বাভাবিকভাবে বলুন অথবা নিচের কার্ডে ট্যাপ করুন।',
      homeExamples: [
        'আমার মাথাব্যথা হয়েছে।',
        'আমার ডাক্তার দরকার।',
        'আমার রিপোর্ট বুঝিয়ে দিন।',
        'ওষুধের রিমাইন্ডার।',
        'নারী স্বাস্থ্য।',
        'অথবা জরুরি বলুন।',
      ],
      flowSymptomsTitle: 'লক্ষণ ও যত্ন গাইড',
      flowSymptomsDesc: 'সাধারণ লক্ষণের জন্য নিরাপদ পরামর্শ',
      flowMedicinesTitle: 'আমার ওষুধ',
      flowMedicinesDesc: 'ডাক্তারের দেওয়া প্রতিদিনের ওষুধের হিসাব রাখুন',
      flowRemindersTitle: 'রিমাইন্ডার',
      flowRemindersDesc: 'ওষুধ ও জল খাওয়ার ভয়েস অ্যালার্ট সেট করুন',
      flowWomensTitle: 'নারী স্বাস্থ্য',
      flowWomensDesc: 'পিরিয়ডের তারিখ ও সুস্থতার নোট',
      flowDoctorTitle: 'ডাক্তার খুঁজুন',
      flowDoctorDesc: 'বিশেষজ্ঞ ও এলাকা অনুযায়ী ডাক্তার খুঁজুন',
      flowReportTitle: 'রিপোর্ট ব্যাখ্যা',
      flowReportDesc: 'রক্ত পরীক্ষার রিপোর্ট সহজ ভাষায় বুঝুন',
      flowEmergencyTitle: 'জরুরি সাহায্য',
      flowEmergencyDesc: 'বিপদের লক্ষণ ও জরুরি হেল্পলাইন নম্বর',
      emergencyBannerTitle: 'জরুরি সতর্কতা সংকেত',
      emergencyBannerBody:
        'গুরুতর উপসর্গ থাকলে অবিলম্বে জরুরি নম্বরে কল করুন। এই অ্যাপ অ্যাম্বুলেন্স পাঠায় না। অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।',
      detectedPhraseLabel: 'শনাক্ত করা কথা',
      openEmergencyBtn: 'জরুরি নম্বর দেখুন',
      dismissBtn: 'বন্ধ করুন',
      markTaken: 'খেয়েছি',
      markPending: 'বাকি রাখুন',
      takenLabel: 'খাওয়া হয়েছে',
      pendingLabel: 'বাকি',
      skippedLabel: 'বাদ পড়েছে',
      addMedicine: 'ওষুধ যোগ করুন',
      addReminder: 'রিমাইন্ডার যোগ করুন',
      testAlertNow: 'ভয়েস অ্যালার্ট পরীক্ষা',
      reminderFiredTitle: 'রিমাইন্ডার অ্যালার্ট',
      snooze5Min: '৫ মিনিট পর মনে করান',
      markDone: 'সম্পন্ন',
      speakInputPlaceholder: 'স্বাভাবিকভাবে লিখুন (যেমন "আমার মাথাব্যথা", "ডাক্তার দরকার")',
      submitPhraseBtn: 'পাঠান',
      chatTitle: 'কথোপকথন',
      chatEmpty: 'আপনার কথা ও উত্তরের ইতিহাস এখানে দেখা যাবে।',
      youLabel: 'আপনি',
      assistantLabel: 'স্বাস্থ্য সাথী',
      nextOptionsLabel: 'আপনি এরপর কী করতে চান?',
      homeMetaSymptoms: '৮টি নিরাপদ লক্ষণ গাইড',
      homeMetaMedicines: (taken, total) => `আজ ${total}টির মধ্যে ${taken}টি খাওয়া হয়েছে`,
      homeMetaReminders: (count) => `${count}টি সক্রিয় অ্যালার্ট`,
      homeMetaWomens: (day) => `সাইকেল দিন ${day} · সেশন লগ`,
      homeMetaDoctor: 'হৃদরোগ · স্ত্রীরোগ · সাধারণ চিকিৎসক',
      homeMetaReport: 'হিমোগ্লোবিন · সুগার · প্লাটিলেট',
      homeMetaEmergency: 'হেল্পলাইন 112 · 108 · 104 · 181',
      symptomsIntro: 'একটি লক্ষণ বেছে নিন বা বলুন। আমরা কোনো রোগ নির্ণয় করি না।',
      whenToSeekCareTitle: 'কখন দ্রুত ডাক্তার দেখাবেন',
      medicinesProgress: (taken, total) =>
        `এই সেশনে ${total}টির মধ্যে ${taken}টি খাওয়া হয়েছে · শুধু ডাক্তারের প্রেসক্রিপশন মেনে খান।`,
      medicinesAddNote: 'শুধুমাত্র ডাক্তারের লেখা ওষুধ এখানে যোগ করুন।',
      medicinePlaceholder: 'ওষুধের নাম (যেমন সকালের ভিটামিন)',
      mealMorning: 'সকাল · নাশতার পর',
      mealAfternoon: 'দুপুর · খাবারের সাথে',
      mealEvening: 'রাত · রাতের খাবারের পর',
      remindersIntro: 'সময় হলে সক্রিয় রিমাইন্ডার শব্দ ও ভয়েসে মনে করিয়ে দেবে।',
      reminderPlaceholder: 'রিমাইন্ডারের নাম (যেমন জল খান)',
      reminderActive: 'সক্রিয়',
      reminderPaused: 'বিরতি',
      reminderDoneToday: 'আজ সম্পন্ন',
      reminderOn: 'চালু',
      reminderOff: 'বন্ধ',
      ringNow: 'এখন বাজান',
      presetWaterLabel: 'জল খান (+১ মিনিট)',
      presetWaterTitle: 'পরিষ্কার জল পান করুন',
      presetEveningMedLabel: 'রাতের ওষুধ (20:30)',
      presetEveningMedTitle: 'রাতের ওষুধ যাচাই',
      presetDoctorPrepLabel: 'ডাক্তার প্রস্তুতি (10:00)',
      presetDoctorPrepTitle: 'ডাক্তারকে জিজ্ঞাসার প্রশ্ন লিখুন',
      womensIntro: 'পিরিয়ডের তারিখ ও প্রতিদিনের সুস্থতা লেখার সহজ লগ।',
      cycleDayLabel: 'বর্তমান সাইকেল দিন',
      dayPrefix: (day) => `দিন ${day}`,
      lastPeriodLabel: 'শেষ পিরিয়ড শুরুর তারিখ',
      cycleLengthLabel: 'সাধারণ সাইকেল দিন',
      todaysCheckinTitle: 'আজকের সুস্থতা চেক-ইন',
      womensNotePlaceholder: 'ঐচ্ছিক নোট লিখুন (পরিচয় নম্বর নয়)',
      saveNoteBtn: 'নোট সংরক্ষণ করুন',
      recentCheckinsTitle: 'সাম্প্রতিক সেশন চেক-ইন',
      doctorSearchIntro: 'ডাক্তারের ধরন বেছে নিন এবং আপনার এলাকা লিখুন।',
      doctorAreaPlaceholder: 'এলাকা বা শহরের নাম লিখুন',
      doctorSearchBtn: 'ডাক্তার খুঁজুন',
      doctorBookBtn: 'অ্যাপয়েন্টমেন্ট অনুরোধ করুন',
      doctorBookedLabel: 'এই সেশনে অনুরোধ সংরক্ষিত হয়েছে',
      reportIntro: 'সহজ ব্যাখ্যার জন্য রক্ত পরীক্ষার শব্দ বেছে নিন বা লিখুন।',
      reportAskPlaceholder: 'রিপোর্টের শব্দ লিখুন (যেমন হিমোগ্লোবিন)',
      reportExplainBtn: 'ব্যাখ্যা করুন',
      emergencyImportantNotice:
        'গুরুত্বপূর্ণ: এই অ্যাপ স্বয়ংক্রিয়ভাবে অ্যাম্বুলেন্স পাঠায় না। অনুগ্রহ করে নিচের নম্বরে কল করুন বা দ্রুত হাসপাতালে যান। অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।',
      emergencyWarningHeading: 'জরুরি বিপদের লক্ষণ চিনুন',
      callPrefix: (num) => `${num} নম্বরে কল করুন`,
    },
    replies: {
      emergencyVoiceAlert:
        'জরুরি সতর্কতা সংকেত পাওয়া গেছে। এই অ্যাপ অ্যাম্বুলেন্স পাঠায় না। এখনই 112 বা 108 নম্বরে কল করুন। অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।',
      emergencyOpenedVoice:
        'জরুরি সাহায্য খোলা হয়েছে। অ্যাম্বুলেন্স স্বয়ংক্রিয়ভাবে পাঠানো হয় না। 112 বা 108 নম্বরে কল করুন। অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।',
      symptomsSummaryVoice: (title, summary, steps, warning) =>
        `${title}। ${summary} ${steps} ${warning} আপনি কি ডাক্তার খুঁজতে চান, ওষুধ দেখতে চান, নাকি অন্য প্রশ্ন করতে চান? আপনি এরপর কী করতে চান?`,
      symptomNextQuestion: 'আপনি কি ডাক্তার খুঁজতে চান, ওষুধ দেখতে চান, নাকি অন্য প্রশ্ন করতে চান? আপনি এরপর কী করতে চান?',
      whatNextQuestion: 'এরপর আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
      doctorAskAreaVoice: (specialtyLabel) =>
        `আমি আপনাকে ${specialtyLabel} খুঁজে দিতে পারি। আপনি কোন এলাকায় খুঁজছেন?`,
      doctorResultsVoice: (specialtyLabel, area, count) =>
        `${area} এলাকায় ${specialtyLabel}-এর জন্য ${count}টি বিকল্প পাওয়া গেছে। আপনি কি এই অ্যাপয়েন্টমেন্ট বুক করতে চান?`,
      doctorBookingConfirmedVoice: (doctorName, area) =>
        `${area} এলাকায় ${doctorName}-এর সাথে আপনার অনুরোধ এই সেশনে সংরক্ষিত হয়েছে। অনুগ্রহ করে ক্লিনিকে নিশ্চিত করুন এবং ডাক্তারের পরামর্শ নিন। এরপর আমি আপনাকে কীভাবে সাহায্য করতে পারি?`,
      reportExplainedVoice: (title, explanation, note) =>
        `${title}। ${explanation} ${note} আপনি কি ডাক্তার খুঁজতে চান? এরপর আমি আপনাকে কীভাবে সাহায্য করতে পারি?`,
      reportAskDoctorFollowUp: 'আপনি কি ডাক্তার খুঁজতে চান? এরপর আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
      medicinesOpenedVoice:
        'আমার ওষুধ খোলা হয়েছে। আপনি কি রিমাইন্ডার সেট করতে চান? অনুগ্রহ করে ডাক্তারের পরামর্শ নিন। এরপর আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
      medicineMarkedTakenVoice: (name) =>
        `${name} খাওয়া হয়েছে হিসেবে চিহ্নিত হলো। আপনি কি রিমাইন্ডার সেট করতে চান? অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।`,
      medicineMarkedPendingVoice: (name) =>
        `${name} আবার বাকি রাখা হলো। অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।`,
      medicineAllTakenVoice:
        'আজকের সব ওষুধ খাওয়া হয়ে গেছে। আপনি কি রিমাইন্ডার সেট করতে চান? অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।',
      medicineAddedVoice: (name) =>
        `${name} তালিকায় যোগ করা হয়েছে। আপনি কি রিমাইন্ডার সেট করতে চান? অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।`,
      medicineSummaryVoice: (taken, total, remaining) =>
        remaining
          ? `আজ ${total}টির মধ্যে ${taken}টি ওষুধ খাওয়া হয়েছে। বাকি: ${remaining}। আপনি কি রিমাইন্ডার সেট করতে চান? অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।`
          : `আজকের সব ${total}টি ওষুধ খাওয়া হয়ে গেছে। আপনি কি রিমাইন্ডার সেট করতে চান? অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।`,
      remindersOpenedVoice:
        'রিমাইন্ডার খোলা হয়েছে। জল খাওয়ার রিমাইন্ডার বলুন বা নতুন রিমাইন্ডার যোগ করুন। এরপর আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
      remindersSummaryVoice: (count) =>
        `আপনার ${count}টি সক্রিয় রিমাইন্ডার আছে। আপনি এরপর কী করতে চান?`,
      reminderAddedVoice: (title, time) =>
        `${title}-এর জন্য ${time} সময়ে রিমাইন্ডার সেট করা হয়েছে। এরপর আমি আপনাকে কীভাবে সাহায্য করতে পারি?`,
      reminderAlertVoice: (title) => `রিমাইন্ডার: ${title}। অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।`,
      womensOpenedVoice:
        'নারী স্বাস্থ্য খোলা হয়েছে। আপনি কি এই তথ্য সংরক্ষণ করতে চান? অনুগ্রহ করে ডাক্তারের পরামর্শ নিন। এরপর আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
      womensSummaryVoice: (day) =>
        `আজ আপনার সাইকেল দিন ${day}। আপনি কি এই তথ্য সংরক্ষণ করতে চান? অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।`,
      womensLoggedVoice: (comfortLabel) =>
        `নারী স্বাস্থ্যে ${comfortLabel} সংরক্ষণ করা হয়েছে। অনুগ্রহ করে ডাক্তারের পরামর্শ নিন। এরপর আমি আপনাকে কীভাবে সাহায্য করতে পারি?`,
      unknownCommandVoice:
        'আমি সেটি বুঝতে পারিনি। অনুগ্রহ করে আপনার স্বাস্থ্য সমস্যার কথা বলুন। যেমন: আমার জ্বর হয়েছে। আমার ডাক্তার দরকার। আমার রিপোর্ট বুঝিয়ে দিন। ওষুধের রিমাইন্ডার।',
      languagePromptVoice: 'আপনার ভাষা বেছে নিন। বাংলা, ইংরেজি, হিন্দি, ওড়িয়া, তামিল, তেলুগু বা মারাঠি বলুন।',
      homeSummaryVoice:
        'অনুগ্রহ করে আপনার স্বাস্থ্য সমস্যার কথা বলুন। যেমন: আমার মাথাব্যথা হয়েছে, আমার ডাক্তার দরকার, আমার রিপোর্ট বুঝিয়ে দিন, ওষুধের রিমাইন্ডার, নারী স্বাস্থ্য, অথবা জরুরি বলুন।',
    },
    voiceErrors: {
      unsupported: 'এই ব্রাউজারে ভয়েস চেনার সুবিধা নেই। নিচের সহজ বোতাম ব্যবহার করুন বা লিখুন।',
      blocked: 'মাইক্রোফোনের অনুমতি দেওয়া হয়নি। নিচের দ্রুত বাক্যে চাপুন বা লিখুন।',
      unclear: 'পরিষ্কার শোনা যায়নি। আবার বলুন বা নিচের দ্রুত বাক্যে চাপুন।',
      failedStart: 'মাইক্রোফোন চালু করা যায়নি। দ্রুত বোতাম বা টেক্সট বক্স ব্যবহার করুন।',
    },
    quickPhrases: {
      home: ['আমার মাথাব্যথা হয়েছে', 'হৃদরোগ ডাক্তার দরকার', 'আমার রিপোর্ট বুঝিয়ে দিন', 'ওষুধের রিমাইন্ডার', 'নারী স্বাস্থ্য'],
      symptoms: ['আমার জ্বর হয়েছে', 'কি করব?', 'ডাক্তার খুঁজুন', 'হোম'],
      medicines: ['ওষুধ খেয়েছি', 'রিমাইন্ডার সেট করুন', 'হোম'],
      reminders: ['জল খাওয়ার রিমাইন্ডার', 'অ্যালার্ট পরীক্ষা', 'হোম'],
      womens_health: ['হালকা পেটে ব্যথা', 'স্বস্তিদায়ক', 'হোম'],
      doctor_search: ['হৃদরোগ ডাক্তার', 'স্ত্রী রোগ', 'সেন্ট্রাল সেক্টর', 'হোম'],
      report_explainer: ['হিমোগ্লোবিন', 'গ্লুকোজ', 'ডাক্তার খুঁজুন', 'হোম'],
      emergency: ['আবার বলো', 'হোম'],
    },
  },
  or: {
    code: 'or',
    nativeName: 'ଓଡ଼ିଆ',
    englishName: 'Odia',
    speechLang: 'or-IN',
    greetingVoice:
      'ସ୍ୱାସ୍ଥ୍ୟ ସାଥୀ ଏଆଇକୁ ସ୍ୱାଗତ। ଦୟାକରି ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ସମସ୍ୟା କୁହନ୍ତୁ। ଉଦାହରଣ: ମୋର ମୁଣ୍ଡ ବିନ୍ଧା ହେଉଛି, ମୋତେ ଡାକ୍ତର ଦରକାର, ମୋ ରିପୋର୍ଟ ବୁଝାନ୍ତୁ, ଔଷଧ ରିମାଇଣ୍ଡର, ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ, କିମ୍ବା ଜରୁରୀ କୁହନ୍ତୁ।',
    voicePromptHint: 'ସହଜରେ କୁହନ୍ତୁ: "ମୋର ମୁଣ୍ଡ ବିନ୍ଧା ହେଉଛି", "ହୃଦରୋଗ ଡାକ୍ତର ଦରକାର", "ମୋ ରିପୋର୍ଟ ବୁଝାନ୍ତୁ"',
    doctorDisclaimer: 'ଏହା କେବଳ ସାଧାରଣ ସୂଚନା। ଚିକିତ୍ସା ପରାମର୍ଶ ପାଇଁ ଦୟାକରି ଡାକ୍ତରଙ୍କ ସହ ପରାମର୍ଶ କରନ୍ତୁ।',
    ui: {
      appName: 'ସ୍ୱାସ୍ଥ୍ୟ ସାଥୀ AI',
      appSubtitle: 'ବାର୍ତ୍ତାଳାପ ଭଏସ୍ ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ',
      chooseLanguageTitle: 'ଆପଣଙ୍କ ଭାଷା ବାଛନ୍ତୁ',
      chooseLanguageSubtitle: 'ତଳେ ଥିବା ବଡ଼ କାର୍ଡରେ ଟ୍ୟାପ୍ କରନ୍ତୁ କିମ୍ବା ଭାଷାର ନାମ କୁହନ୍ତୁ।',
      continueBtn: 'ଆଗକୁ ବଢ଼ନ୍ତୁ',
      homeBtn: 'ମୁଖ୍ୟ ପୃଷ୍ଠା',
      backBtn: 'ପଛକୁ',
      changeLanguageBtn: 'ଭାଷା',
      tapToSpeak: 'କହିବା ପାଇଁ ଦବାନ୍ତୁ',
      listeningNow: 'ଶୁଣୁଛି… ସ୍ପଷ୍ଟ ଭାବରେ କୁହନ୍ତୁ',
      stopListening: 'ଶୁଣିବା ବନ୍ଦ କରନ୍ତୁ',
      readAloud: 'ଶୁଣନ୍ତୁ (ଆୱାଜ)',
      stopSpeaking: 'ଆୱାଜ ବନ୍ଦ କରନ୍ତୁ',
      muteVoice: 'ଆୱାଜ ଚାଲୁ',
      unmuteVoice: 'ଆୱାଜ ବନ୍ଦ',
      autoListenOn: 'ଅଟୋ-ଶୁଣିବା: ଚାଲୁ',
      autoListenOff: 'ଅଟୋ-ଶୁଣିବା: ବନ୍ଦ',
      voiceTrySaying: 'ଏହା କହି ଦେଖନ୍ତୁ:',
      sessionPrivacyNote:
        'ତଥ୍ୟ କେବଳ ଏହି ସେସନରେ ସୁରକ୍ଷିତ ରହେ। ଆମେ ଆଧାର, ପ୍ୟାନ୍ କିମ୍ବା ପରିଚୟ ନମ୍ବର ମାଗୁନାହୁଁ।',
      alwaysConsultDoctor: 'ଏହା କେବଳ ସାଧାରଣ ସୂଚନା। ଦୟାକରି ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।',
      homeTitle: 'ଦୟାକରି ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ସମସ୍ୟା କୁହନ୍ତୁ।',
      homeSubtitle: 'ମାଇକ୍ରୋଫୋନ୍ ଦବାଇ କୁହନ୍ତୁ କିମ୍ବା ତଳୁ କୌଣସି ବିକଳ୍ପ ବାଛନ୍ତୁ।',
      homeExamples: [
        'ମୋର ମୁଣ୍ଡ ବିନ୍ଧା ହେଉଛି।',
        'ମୋତେ ଡାକ୍ତର ଦରକାର।',
        'ମୋ ରିପୋର୍ଟ ବୁଝାନ୍ତୁ।',
        'ଔଷଧ ରିମାଇଣ୍ଡର।',
        'ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ।',
        'କିମ୍ବା ଜରୁରୀ କୁହନ୍ତୁ।',
      ],
      flowSymptomsTitle: 'ଲକ୍ଷଣ ଓ ଯତ୍ନ ଗାଇଡ୍',
      flowSymptomsDesc: 'ସାଧାରଣ ଲକ୍ଷଣ ପାଇଁ ସୁରକ୍ଷିତ ସାଧାରଣ ପରାମର୍ଶ',
      flowMedicinesTitle: 'ମୋର ଔଷଧ',
      flowMedicinesDesc: 'ଡାକ୍ତର ଦେଇଥିବା ଦୈନନ୍ଦିନ ଔଷଧର ସ୍ଥିତି ଦେଖନ୍ତୁ',
      flowRemindersTitle: 'ରିମାଇଣ୍ଡର',
      flowRemindersDesc: 'ଔଷଧ ଓ ପାଣି ପାଇଁ ଭଏସ୍ ଆଲର୍ଟ ସେଟ୍ କରନ୍ତୁ',
      flowWomensTitle: 'ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ',
      flowWomensDesc: 'ମାସିକ ତାରିଖ, ଆରାମ ନୋଟ୍ ଏବଂ ଯତ୍ନ ସୂଚନା',
      flowDoctorTitle: 'ଡାକ୍ତର ଖୋଜନ୍ତୁ',
      flowDoctorDesc: 'ବିଶେଷଜ୍ଞ ଓ ଅଞ୍ଚଳ ଅନୁସାରେ ଡାକ୍ତର ଖୋଜନ୍ତୁ',
      flowReportTitle: 'ରିପୋର୍ଟ ବୁଝନ୍ତୁ',
      flowReportDesc: 'ରକ୍ତ ପରୀକ୍ଷା ରିପୋର୍ଟକୁ ସରଳ ଭାଷାରେ ବୁଝନ୍ତୁ',
      flowEmergencyTitle: 'ଜରୁରୀ ସହାୟତା',
      flowEmergencyDesc: 'ବିପଦ ଲକ୍ଷଣ ଏବଂ ଜରୁରୀ ହେଲ୍ପଲାଇନ୍ ନମ୍ବର',
      emergencyBannerTitle: 'ଜରୁରୀ ସତର୍କତା ସୂଚନା',
      emergencyBannerBody:
        'ଗୁରୁତର ଲକ୍ଷଣ ଥିଲେ ତୁରନ୍ତ ଜରୁରୀ ନମ୍ବରରେ କଲ୍ କରନ୍ତୁ। ଏହି ଆପ୍ ଆମ୍ବୁଲାନ୍ସ ପଠାଏ ନାହିଁ। ଦୟାକରି ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।',
      detectedPhraseLabel: 'ଚିହ୍ନଟ ହୋଇଥିବା ବାକ୍ୟ',
      openEmergencyBtn: 'ଜରୁରୀ ନମ୍ବର ଦେଖନ୍ତୁ',
      dismissBtn: 'ବନ୍ଦ କରନ୍ତୁ',
      markTaken: 'ଖାଇଛି',
      markPending: 'ବାକି ରଖନ୍ତୁ',
      takenLabel: 'ଖାଇଛନ୍ତି',
      pendingLabel: 'ବାକି',
      skippedLabel: 'ଛାଡ଼ିଛନ୍ତି',
      addMedicine: 'ଔଷଧ ଯୋଡ଼ନ୍ତୁ',
      addReminder: 'ରିମାଇଣ୍ଡର ଯୋଡ଼ନ୍ତୁ',
      testAlertNow: 'ଭଏସ୍ ଆଲର୍ଟ ଯାଞ୍ଚ',
      reminderFiredTitle: 'ରିମାଇଣ୍ଡର ଆଲର୍ଟ',
      snooze5Min: '୫ ମିନିଟ୍ ପରେ ମନେ ପକାନ୍ତୁ',
      markDone: 'ସମ୍ପୂର୍ଣ୍ଣ',
      speakInputPlaceholder: 'ସହଜରେ ଲେଖନ୍ତୁ (ଯେପରି "ମୋର ମୁଣ୍ଡ ବିନ୍ଧା", "ଡାକ୍ତର ଦରକାର")',
      submitPhraseBtn: 'ପଠାନ୍ତୁ',
      chatTitle: 'ବାର୍ତ୍ତାଳାପ',
      chatEmpty: 'ଆପଣଙ୍କ କଥା ଓ ଉତ୍ତର ଏଠାରେ ଦେଖାଯିବ।',
      youLabel: 'ଆପଣ',
      assistantLabel: 'ସ୍ୱାସ୍ଥ୍ୟ ସାଥୀ',
      nextOptionsLabel: 'ଆପଣ ପରବର୍ତ୍ତୀ କଣ କରିବାକୁ ଚାହାଁନ୍ତି?',
      homeMetaSymptoms: '୮ଟି ସୁରକ୍ଷିତ ଲକ୍ଷଣ ଗାଇଡ୍',
      homeMetaMedicines: (taken, total) => `ଆଜି ${total} ରୁ ${taken} ଔଷଧ ଖାଇଛନ୍ତି`,
      homeMetaReminders: (count) => `${count} ସକ୍ରିୟ ଆଲର୍ଟ`,
      homeMetaWomens: (day) => `ସାଇକଲ୍ ଦିନ ${day} · ସେସନ୍ ଲଗ୍`,
      homeMetaDoctor: 'ହୃଦରୋଗ · ମହିଳା ରୋଗ · ସାଧାରଣ ଚିକିତ୍ସକ',
      homeMetaReport: 'ହିମोग୍ଲୋବିନ୍ · ସୁଗାର · ପ୍ଲେଟଲେଟ୍',
      homeMetaEmergency: 'ହେଲ୍ପଲାଇନ୍ 112 · 108 · 104 · 181',
      symptomsIntro: 'ତଳୁ ଲକ୍ଷଣ ବାଛନ୍ତୁ କିମ୍ବା କୁହନ୍ତୁ। ଆମେ ରୋଗ ନିଦାନ କରୁନାହୁଁ।',
      whenToSeekCareTitle: 'ତୁରନ୍ତ ଡାକ୍ତରଙ୍କୁ କେବେ ଦେଖାଇବେ',
      medicinesProgress: (taken, total) =>
        `ଏହି ସେସନରେ ${total} ରୁ ${taken} ଖାଇଛନ୍ତି · କେବଳ ଡାକ୍ତରଙ୍କ ପ୍ରେସକ୍ରିପସନ୍ ମାନି ଖାଆନ୍ତୁ।`,
      medicinesAddNote: 'କେବଳ ଡାକ୍ତର ଲେଖିଥିବା ଔଷଧ ଏଠାରେ ଯୋଗ କରନ୍ତୁ।',
      medicinePlaceholder: 'ଔଷଧ ନାମ (ଯେପରି ସକାଳ ଭିଟାମିନ୍)',
      mealMorning: 'ସକାଳ · ଜଳଖିଆ ପରେ',
      mealAfternoon: 'ମଧ୍ୟାହ୍ନ · ଖାଦ୍ୟ ସହିତ',
      mealEvening: 'ସନ୍ଧ୍ୟା · ରାତ୍ରି ଭୋଜନ ପରେ',
      remindersIntro: 'ସମୟ ହେଲେ ସକ୍ରିୟ ରିମାଇଣ୍ଡର ଶବ୍ଦ ଓ ଆୱାଜରେ ମନେ ପକାଇବ।',
      reminderPlaceholder: 'ରିମାଇଣ୍ଡର ନାମ (ଯେପରି ପାଣି ପିଅନ୍ତୁ)',
      reminderActive: 'ସକ୍ରିୟ',
      reminderPaused: 'ବିରତି',
      reminderDoneToday: 'ଆଜି ସମ୍ପୂର୍ଣ୍ଣ',
      reminderOn: 'ଚାଲୁ',
      reminderOff: 'ବନ୍ଦ',
      ringNow: 'ଏବେ ବଜାନ୍ତୁ',
      presetWaterLabel: 'ପାଣି ପିଅନ୍ତୁ (+୧ ମିନିଟ୍)',
      presetWaterTitle: 'ସଫା ପାଣି ପିଅନ୍ତୁ',
      presetEveningMedLabel: 'ସନ୍ଧ୍ୟା ଔଷଧ (20:30)',
      presetEveningMedTitle: 'ସନ୍ଧ୍ୟା ଔଷଧ ଯାଞ୍ଚ',
      presetDoctorPrepLabel: 'ଡାକ୍ତର ପ୍ରସ୍ତୁତି (10:00)',
      presetDoctorPrepTitle: 'ଡାକ୍ତରଙ୍କୁ ପଚାରିବା ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ',
      womensIntro: 'ମାସିକ ତାରିଖ ଓ ଦୈନନ୍ଦିନ ଆରାମ ଲେଖିବା ପାଇଁ ସରଳ ସେସନ୍ ଲଗ୍।',
      cycleDayLabel: 'ବର୍ତ୍ତମାନ ସାଇକଲ୍ ଦିନ',
      dayPrefix: (day) => `ଦିନ ${day}`,
      lastPeriodLabel: 'ଶେଷ ମାସିକ ଆରମ୍ଭ ତାରିଖ',
      cycleLengthLabel: 'ସାଧାରଣ ସାଇକଲ୍ ଦିନ',
      todaysCheckinTitle: 'ଆଜିର ଆରାମ ଚେକ୍-ଇନ୍',
      womensNotePlaceholder: 'ଇଚ୍ଛାଧୀନ ନୋଟ୍ ଲେଖନ୍ତୁ (ପରିଚୟ ନମ୍ବର ନୁହେଁ)',
      saveNoteBtn: 'ନୋଟ୍ ସଞ୍ଚୟ କରନ୍ତୁ',
      recentCheckinsTitle: 'ସାମ୍ପ୍ରତିକ ସେସନ୍ ଚେକ୍-ଇନ୍',
      doctorSearchIntro: 'ଡାକ୍ତରଙ୍କ ବିଭାଗ ବାଛନ୍ତୁ ଏବଂ ଆପଣଙ୍କ ଅଞ୍ଚଳ ଲେଖନ୍ତୁ।',
      doctorAreaPlaceholder: 'ଅଞ୍ଚଳ କିମ୍ବା ସହର ଲେଖନ୍ତୁ (ଯେପରି ଭୁବନେଶ୍ୱର)',
      doctorSearchBtn: 'ଡାକ୍ତର ଖୋଜନ୍ତୁ',
      doctorBookBtn: 'ଆପଏଣ୍ଟମେଣ୍ଟ ଅନୁରୋଧ କରନ୍ତୁ',
      doctorBookedLabel: 'ଏହି ସେସନରେ ଅନୁରୋଧ ସଞ୍ଚିତ ହୋଇଛି',
      reportIntro: 'ସରଳ ଭାଷାରେ ବୁଝିବା ପାଇଁ ରକ୍ତ ରିପୋର୍ଟ ଶବ୍ଦ ବାଛନ୍ତୁ କିମ୍ବା ଲେଖନ୍ତୁ।',
      reportAskPlaceholder: 'ରିପୋର୍ଟ ଶବ୍ଦ ଲେଖନ୍ତୁ (ଯେପରି ହିମୋଗ୍ଲୋବିନ୍)',
      reportExplainBtn: 'ବୁଝାନ୍ତୁ',
      emergencyImportantNotice:
        'ଜରୁରୀ ସୂଚନା: ଏହି ଆପ୍ ଆପେ ଆମ୍ବୁଲାନ୍ସ ପଠାଏ ନାହିଁ। ଦୟାକରି ତଳେ ଥିବା ନମ୍ବରରେ କଲ୍ କରନ୍ତୁ କିମ୍ବା ନିକଟସ୍ଥ ହସ୍ପିଟାଲକୁ ଯାଆନ୍ତୁ। ଦୟାକରି ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।',
      emergencyWarningHeading: 'ଜରୁରୀ ବିପଦ ଲକ୍ଷଣ ଚିହ୍ନନ୍ତୁ',
      callPrefix: (num) => `${num} କୁ କଲ୍ କରନ୍ତୁ`,
    },
    replies: {
      emergencyVoiceAlert:
        'ଜରୁରୀ ସତର୍କତା ସଙ୍କେତ ଚିହ୍ନଟ ହୋଇଛି। ଏହି ଆପ୍ ଆମ୍ବୁଲାନ୍ସ ପଠାଏ ନାହିଁ। ଦୟାକରି ତୁରନ୍ତ 112 କିମ୍ବା 108 କୁ କଲ୍ କରନ୍ତୁ। ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।',
      emergencyOpenedVoice:
        'ଜରୁରୀ ସହାୟତା ଖୋଲାଯାଇଛି। ଆମ୍ବୁଲାନ୍ସ ଆପେ ପଠାଯାଏ ନାହିଁ। 112 କିମ୍ବା 108 କୁ କଲ୍ କରନ୍ତୁ। ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।',
      symptomsSummaryVoice: (title, summary, steps, warning) =>
        `${title}। ${summary} ${steps} ${warning} ଆପଣ ଚାହୁଁଛନ୍ତି କି ମୁଁ ଡାକ୍ତର ଖୋଜେ, ଔଷଧ ଦେଖେ, ନା ଅନ୍ୟ ପ୍ରଶ୍ନ ଉତ୍ତର ଦିଏ? ଆପଣ ପରବର୍ତ୍ତୀ କଣ କରିବାକୁ ଚାହାଁନ୍ତି?`,
      symptomNextQuestion:
        'ଆପଣ ଚାହୁଁଛନ୍ତି କି ମୁଁ ଡାକ୍ତର ଖୋଜେ, ଔଷଧ ଦେଖେ, ନା ଅନ୍ୟ ପ୍ରଶ୍ନ ଉତ୍ତର ଦିଏ? ଆପଣ ପରବର୍ତ୍ତୀ କଣ କରିବାକୁ ଚାହାଁନ୍ତି?',
      whatNextQuestion: 'ପରବର୍ତ୍ତୀ ସମୟରେ ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?',
      doctorAskAreaVoice: (specialtyLabel) =>
        `ମୁଁ ଆପଣଙ୍କୁ ${specialtyLabel} ଖୋଜିବାରେ ସାହାଯ୍ୟ କରିପାରିବି। ଆପଣ କେଉଁ ଅଞ୍ଚଳରେ ଖୋଜୁଛନ୍ତି?`,
      doctorResultsVoice: (specialtyLabel, area, count) =>
        `${area} ପାଖରେ ${specialtyLabel} ପାଇଁ ${count}ଟି ବିକଳ୍ପ ମିଳିଛି। ଆପଣ ଏହି ଆପଏଣ୍ଟମେଣ୍ଟ ବୁକ୍ କରିବାକୁ ଚାହାଁନ୍ତି କି?`,
      doctorBookingConfirmedVoice: (doctorName, area) =>
        `${area} ରେ ${doctorName} ଙ୍କ ପାଇଁ ଆପଣଙ୍କ ଅନୁରୋଧ ଏହି ସେସନରେ ରଖାଯାଇଛି। ଦୟାକରି କ୍ଲିନିକ୍ ସହ ସିଧାସଳଖ ନିଶ୍ଚିତ କରନ୍ତୁ ଏବଂ ଡାକ୍ତରଙ୍କୁ ଦେଖାନ୍ତୁ। ପରବର୍ତ୍ତୀ ସମୟରେ ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?`,
      reportExplainedVoice: (title, explanation, note) =>
        `${title}। ${explanation} ${note} ଆପଣ ଡାକ୍ତର ଖୋଜିବାକୁ ଚାହାଁନ୍ତି କି? ପରବର୍ତ୍ତୀ ସମୟରେ ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?`,
      reportAskDoctorFollowUp: 'ଆପଣ ଡାକ୍ତର ଖୋଜିବାକୁ ଚାହାଁନ୍ତି କି? ପରବର୍ତ୍ତୀ ସମୟରେ ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?',
      medicinesOpenedVoice:
        'ମୋର ଔଷଧ ଖୋଲାଯାଇଛି। ଆପଣ ଚାହୁଁଛନ୍ତି କି ମୁଁ ରିମାଇଣ୍ଡର ସେଟ୍ କରେ? ଦୟାକରି ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ। ପରବର୍ତ୍ତୀ ସମୟରେ ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?',
      medicineMarkedTakenVoice: (name) =>
        `${name} ଖାଇଥିବା ଭାବରେ ଚିହ୍ନିତ ହୋଇଛି। ଆପଣ ଚାହୁଁଛନ୍ତି କି ମୁଁ ରିମାଇଣ୍ଡର ସେଟ୍ କରେ? ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।`,
      medicineMarkedPendingVoice: (name) =>
        `${name} ପୁଣି ବାକି ତାଲିକାରେ ରଖାଯାଇଛି। ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।`,
      medicineAllTakenVoice:
        'ଆଜିର ସମସ୍ତ ଔଷଧ ଖାଇସାରିଛନ୍ତି। ଆପଣ ଚାହୁଁଛନ୍ତି କି ମୁଁ ରିମାଇଣ୍ଡର ସେଟ୍ କରେ? ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।',
      medicineAddedVoice: (name) =>
        `${name} ତାଲିକାରେ ଯୋଡ଼ାଯାଇଛି। ଆପଣ ଚାହୁଁଛନ୍ତି କି ମୁଁ ରିମାଇଣ୍ଡର ସେଟ୍ କରେ? ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।`,
      medicineSummaryVoice: (taken, total, remaining) =>
        remaining
          ? `ଆଜି ${total} ରୁ ${taken} ଔଷଧ ଖାଇଛନ୍ତି। ବାକି: ${remaining}। ଆପଣ ଚାହୁଁଛନ୍ତି କି ମୁଁ ରିମାଇଣ୍ଡର ସେଟ୍ କରେ? ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।`
          : `ଆଜିର ସମସ୍ତ ${total} ଔଷଧ ଖାଇସାରିଛନ୍ତି। ଆପଣ ଚାହୁଁଛନ୍ତି କି ମୁଁ ରିମାଇଣ୍ଡର ସେଟ୍ କରେ? ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।`,
      remindersOpenedVoice:
        'ରିମାଇଣ୍ଡର ଖୋଲାଯାଇଛି। ପାଣି ପିଇବାର ରିମାଇଣ୍ଡର କୁହନ୍ତୁ କିମ୍ବା ନୂଆ ରିମାଇଣ୍ଡର ଯୋଡ଼ନ୍ତୁ। ପରବର୍ତ୍ତୀ ସମୟରେ ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?',
      remindersSummaryVoice: (count) =>
        `ଆପଣଙ୍କର ${count}ଟି ସକ୍ରିୟ ରିମାଇଣ୍ଡର ଅଛି। ଆପଣ ପରବର୍ତ୍ତୀ କଣ କରିବାକୁ ଚାହାଁନ୍ତି?`,
      reminderAddedVoice: (title, time) =>
        `${title} ପାଇଁ ${time} ସମୟରେ ରିମାଇଣ୍ଡର ସେଟ୍ ହୋଇଛି। ପରବର୍ତ୍ତୀ ସମୟରେ ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?`,
      reminderAlertVoice: (title) => `ରିମାଇଣ୍ଡର: ${title}। ଦୟାକରି ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।`,
      womensOpenedVoice:
        'ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ ଖୋଲାଯାଇଛି। ଆପଣ ଏହି ତଥ୍ୟ ସଞ୍ଚୟ କରିବାକୁ ଚାହାଁନ୍ତି କି? ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ। ପରବର୍ତ୍ତୀ ସମୟରେ ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?',
      womensSummaryVoice: (day) =>
        `ଆପଣଙ୍କର ସାଇକଲ୍ ଦିନ ${day} ଚାଲିଛି। ଆପଣ ଏହି ତଥ୍ୟ ସଞ୍ଚୟ କରିବାକୁ ଚାହାଁନ୍ତି କି? ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।`,
      womensLoggedVoice: (comfortLabel) =>
        `ମହିଳା ସ୍ୱାସ୍ଥ୍ୟରେ ${comfortLabel} ସଞ୍ଚୟ ହୋଇଛି। ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ। ପରବର୍ତ୍ତୀ ସମୟରେ ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?`,
      unknownCommandVoice:
        'ମୁଁ ତାହା ବୁଝିପାରିଲି ନାହିଁ। ଦୟାକରି ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ସମସ୍ୟା କୁହନ୍ତୁ। ଉଦାହରଣ: ମୋର ଜ୍ୱର ହୋଇଛି। ମୋତେ ଡାକ୍ତର ଦରକାର। ମୋ ରିପୋର୍ଟ ବୁଝାନ୍ତୁ। ଔଷଧ ରିମାଇଣ୍ଡର।',
      languagePromptVoice: 'ଆପଣଙ୍କ ଭାଷା ବାଛନ୍ତୁ। ଓଡ଼ିଆ, ଇଂରାଜୀ, ହିନ୍ଦୀ, ବଙ୍ଗଳା, ତାମିଲ୍, ତେଲୁଗୁ କିମ୍ବା ମରାଠୀ କୁହନ୍ତୁ।',
      homeSummaryVoice:
        'ଦୟାକରି ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ସମସ୍ୟା କୁହନ୍ତୁ। ଉଦାହରଣ: ମୋର ମୁଣ୍ଡ ବିନ୍ଧା ହେଉଛି, ମୋତେ ଡାକ୍ତର ଦରକାର, ମୋ ରିପୋର୍ଟ ବୁଝାନ୍ତୁ, ଔଷଧ ରିମାଇଣ୍ଡର, ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ, କିମ୍ବା ଜରୁରୀ କୁହନ୍ତୁ।',
    },
    voiceErrors: {
      unsupported: 'ଏହି ବ୍ରାଉଜରରେ ଭଏସ୍ ଚିହ୍ନଟ ଉପଲବ୍ଧ ନାହିଁ। ତଳ ବଟନ୍ ବ୍ୟବହାର କରନ୍ତୁ କିମ୍ବା ଲେଖନ୍ତୁ।',
      blocked: 'ମାଇକ୍ରୋଫୋନ୍ ଅନୁମତି ବନ୍ଦ ଅଛି। ଆପଣ ତଳ ବାକ୍ୟ ଦବାଇ ପାରିବେ କିମ୍ବା ଲେଖି ପାରିବେ।',
      unclear: 'ସ୍ପଷ୍ଟ ଶୁଣାଗଲା ନାହିଁ। ପୁଣି କୁହନ୍ତୁ କିମ୍ବା ସହଜ ବାକ୍ୟ ବାଛନ୍ତୁ।',
      failedStart: 'ମାଇକ୍ରୋଫୋନ୍ ଆରମ୍ଭ ହୋଇପାରିଲା ନାହିଁ। ସହଜ ବଟନ୍ କିମ୍ବା ଟେକ୍ସଟ୍ ବକ୍ସ ବ୍ୟବହାର କରନ୍ତୁ।',
    },
    quickPhrases: {
      home: ['ମୋର ମୁଣ୍ଡ ବିନ୍ଧା ହେଉଛି', 'ହୃଦରୋଗ ଡାକ୍ତର ଦରକାର', 'ମୋ ରିପୋର୍ଟ ବୁଝାନ୍ତୁ', 'ଔଷଧ ରିମାଇଣ୍ଡର', 'ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ'],
      symptoms: ['ମୋର ଜ୍ୱର ହୋଇଛି', 'କଣ କରିବି?', 'ଡାକ୍ତର ଖୋଜନ୍ତୁ', 'ମୁଖ୍ୟ ପୃଷ୍ଠା'],
      medicines: ['ଔଷଧ ଖାଇଛି', 'ରିମାଇଣ୍ଡର ସେଟ୍ କରନ୍ତୁ', 'ମୁଖ୍ୟ ପୃଷ୍ଠା'],
      reminders: ['ପାଣି ପିଇବାର ରିମାଇଣ୍ଡର', 'ଆଲର୍ଟ ଯାଞ୍ଚ', 'ମୁଖ୍ୟ ପୃଷ୍ଠା'],
      womens_health: ['ସାମାନ୍ୟ ପେଟ ବିନ୍ଧା', 'ଆରାମଦାୟକ', 'ମୁଖ୍ୟ ପୃଷ୍ଠା'],
      doctor_search: ['ହୃଦରୋଗ ଡାକ୍ତର', 'ମହିଳା ଡାକ୍ତର', 'ଭୁବନେଶ୍ୱର', 'ମୁଖ୍ୟ ପୃଷ୍ଠା'],
      report_explainer: ['ହିମୋଗ୍ଲୋବିନ୍', 'ସୁଗାର', 'ଡାକ୍ତର ଖୋଜନ୍ତୁ', 'ମୁଖ୍ୟ ପୃଷ୍ଠା'],
      emergency: ['ପୁଣି କୁହ', 'ମୁଖ୍ୟ ପୃଷ୍ଠା'],
    },
  },
  ta: {
    code: 'ta',
    nativeName: 'தமிழ்',
    englishName: 'Tamil',
    speechLang: 'ta-IN',
    greetingVoice:
      'ஸ்வஸ்த்யா சாத்தி ஏஐ-க்கு வரவேற்கிறோம். தயவுசெய்து உங்கள் உடல்நலப் பிரச்சனையை கூறுங்கள். உதாரணம்: எனக்கு தலைவலி, மருத்துவர் வேண்டும், அறிக்கை விளக்கவும், மருந்து நினைவூட்டல், பெண்கள் நலம், அல்லது அவசரம்.',
    voicePromptHint: 'இயல்பாகப் பேசுங்கள்: "எனக்கு தலைவலி", "இதய மருத்துவர் வேண்டும்", "அறிக்கை விளக்கவும்"',
    doctorDisclaimer: 'இது பொதுவான வழிகாட்டுதல் மட்டுமே. மருத்துவ ஆலோசனைக்கு மருத்துவரை அணுகவும்.',
    ui: {
      appName: 'ஸ்வஸ்த்யா சாத்தி AI',
      appSubtitle: 'குரல் சுகாதார உதவியாளர்',
      chooseLanguageTitle: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
      chooseLanguageSubtitle: 'கீழே உள்ள பெரிய கார்டைத் தட்டவும் அல்லது மொழியைக் கூறவும்.',
      continueBtn: 'தொடரவும்',
      homeBtn: 'முகப்பு',
      backBtn: 'பின்',
      changeLanguageBtn: 'மொழி',
      tapToSpeak: 'பேச அழுத்தவும்',
      listeningNow: 'கேட்கிறது… தெளிவாகப் பேசவும்',
      stopListening: 'நிறுத்து',
      readAloud: 'சத்தமாக வாசி',
      stopSpeaking: 'குரலை நிறுத்து',
      muteVoice: 'குரல் இயக்கம்',
      unmuteVoice: 'குரல் அமைதி',
      autoListenOn: 'தானியங்கி கேள்வி: இயக்கம்',
      autoListenOff: 'தானியங்கி கேள்வி: நிறுத்தம்',
      voiceTrySaying: 'இப்படிச் சொல்லலாம்:',
      sessionPrivacyNote:
        'இந்த உலாவியில் மட்டுமே சேமிக்கப்படும். ஆதார், பான் எண்கள் கேட்கப்படாது.',
      alwaysConsultDoctor: 'இது பொதுவான வழிகாட்டுதல் மட்டுமே. தயவுசெய்து மருத்துவரை அணுகவும்.',
      homeTitle: 'தயவுசெய்து உங்கள் உடல்நலப் பிரச்சனையை கூறுங்கள்.',
      homeSubtitle: 'மைக்கை அழுத்திப் பேசுங்கள் அல்லது கீழே உள்ள கார்டைத் தட்டுங்கள்.',
      homeExamples: [
        'எனக்கு தலைவலி உள்ளது.',
        'எனக்கு மருத்துவர் வேண்டும்.',
        'என் அறிக்கையை விளக்குங்கள்.',
        'மருந்து நினைவூட்டல்.',
        'பெண்கள் நலம்.',
        'அல்லது அவசரம் எனக் கூறுங்கள்.',
      ],
      flowSymptomsTitle: 'அறிகுறி & பராமரிப்பு வழிகாட்டி',
      flowSymptomsDesc: 'பொதுவான அறிகுறிகளுக்கான பாதுகாப்பான குறிப்புகள்',
      flowMedicinesTitle: 'என் மருந்துகள்',
      flowMedicinesDesc: 'மருத்துவர் பரிந்துரைத்த தினசரி மருந்து நிலை',
      flowRemindersTitle: 'நினைவூட்டல்கள்',
      flowRemindersDesc: 'மருந்து மற்றும் தண்ணீருக்கான குரல் அலாரங்கள்',
      flowWomensTitle: 'பெண்கள் நலம்',
      flowWomensDesc: 'மாதவிடாய் நாட்கள் மற்றும் பராமரிப்பு குறிப்புகள்',
      flowDoctorTitle: 'மருத்துவர் தேடல்',
      flowDoctorDesc: 'துறை மற்றும் பகுதி அடிப்படையில் மருத்துவரைத் தேடுங்கள்',
      flowReportTitle: 'அறிக்கை விளக்கம்',
      flowReportDesc: 'இரத்தப் பரிசோதனை சொற்களை எளிய தமிழில் புரிந்து கொள்ளுங்கள்',
      flowEmergencyTitle: 'அவசர உதவி',
      flowEmergencyDesc: 'அவசர எச்சரிக்கை அறிகுறிகள் மற்றும் உதவி எண்கள்',
      emergencyBannerTitle: 'அவசர எச்சரிக்கை அறிகுறி',
      emergencyBannerBody:
        'கடுமையான அறிகுறிகள் இருந்தால் உடனே அவசர எண்ணை அழைக்கவும். இந்த செயலி ஆம்புலன்ஸ் அனுப்பாது. தயவுசெய்து மருத்துவரை அணுகவும்.',
      detectedPhraseLabel: 'கண்டறியப்பட்ட சொல்',
      openEmergencyBtn: 'அவசர எண்களைத் திற',
      dismissBtn: 'மூடு',
      markTaken: 'எடுத்தேன்',
      markPending: 'நிலுவையில் வை',
      takenLabel: 'எடுத்தது',
      pendingLabel: 'நிலுவை',
      skippedLabel: 'தவிர்த்தது',
      addMedicine: 'மருந்து சேர்க்கவும்',
      addReminder: 'நினைவூட்டல் சேர்',
      testAlertNow: 'குரல் அலாரம் சோதனை',
      reminderFiredTitle: 'நினைவூட்டல் அலாரம்',
      snooze5Min: '5 நிமிடம் கழித்து',
      markDone: 'முடிந்தது',
      speakInputPlaceholder: 'இயல்பாக தட்டச்சு செய்யவும் (எ.கா. "எனக்கு தலைவலி")',
      submitPhraseBtn: 'அனுப்பு',
      chatTitle: 'உரையாடல்',
      chatEmpty: 'உங்கள் உரையாடல் இங்கே தோன்றும்.',
      youLabel: 'நீங்கள்',
      assistantLabel: 'ஸ்வஸ்த்யா சாத்தி',
      nextOptionsLabel: 'அடுத்து என்ன செய்ய விரும்புகிறீர்கள்?',
      homeMetaSymptoms: '8 பாதுகாப்பான அறிகுறி வழிகாட்டிகள்',
      homeMetaMedicines: (taken, total) => `இன்று ${total} இல் ${taken} எடுக்கப்பட்டது`,
      homeMetaReminders: (count) => `${count} செயலில் உள்ள அலாரங்கள்`,
      homeMetaWomens: (day) => `சுழற்சி நாள் ${day} · அமர்வு பதிவு`,
      homeMetaDoctor: 'இதயம் · மகப்பேறு · பொது மருத்துவர்',
      homeMetaReport: 'ஹீமோகுளோபின் · சர்க்கரை · தட்டணுக்கள்',
      homeMetaEmergency: 'உதவி எண்கள் 112 · 108 · 104 · 181',
      symptomsIntro: 'அறிகுறியைத் தேர்ந்தெடுக்கவும் அல்லது பேசவும். நாங்கள் நோயறிதல் செய்ய மாட்டோம்.',
      whenToSeekCareTitle: 'உடனடியாக மருத்துவரை எப்போது பார்க்க வேண்டும்',
      medicinesProgress: (taken, total) =>
        `இந்த அமர்வில் ${total} இல் ${taken} எடுக்கப்பட்டது · மருத்துவரின் பரிந்துரையை மட்டுமே பின்பற்றவும்.`,
      medicinesAddNote: 'மருத்துவர் பரிந்துரைத்த மருந்துகளை மட்டுமே பதிவு செய்யவும்.',
      medicinePlaceholder: 'மருந்தின் பெயர்',
      mealMorning: 'காலை · உணவுக்குப் பின்',
      mealAfternoon: 'மதியம் · உணவோடு',
      mealEvening: 'மாலை · இரவு உணவுக்குப் பின்',
      remindersIntro: 'நேரம் வந்ததும் நினைவூட்டல்கள் குரலில் நினைவூட்டும்.',
      reminderPlaceholder: 'நினைவூட்டல் தலைப்பு',
      reminderActive: 'செயலில்',
      reminderPaused: 'நிறுத்தப்பட்டது',
      reminderDoneToday: 'இன்று முடிந்தது',
      reminderOn: 'இயக்கம்',
      reminderOff: 'நிறுத்தம்',
      ringNow: 'இப்போது ஒலி',
      presetWaterLabel: 'தண்ணீர் (+1 நிமிடம்)',
      presetWaterTitle: 'சுத்தமான தண்ணீர் குடிக்கவும்',
      presetEveningMedLabel: 'மாலை மருந்து (20:30)',
      presetEveningMedTitle: 'மாலை மருந்து சரிபார்ப்பு',
      presetDoctorPrepLabel: 'மருத்துவர் சந்திப்பு (10:00)',
      presetDoctorPrepTitle: 'மருத்துவரிடம் கேட்க வேண்டிய கேள்விகள்',
      womensIntro: 'மாதவிடாய் நாட்கள் மற்றும் நலனைக் குறிக்க எளிய பதிவு.',
      cycleDayLabel: 'தற்போதைய சுழற்சி நாள்',
      dayPrefix: (day) => `நாள் ${day}`,
      lastPeriodLabel: 'கடைசி மாதவிடாய் தேதி',
      cycleLengthLabel: 'சுழற்சி நாட்கள்',
      todaysCheckinTitle: 'இன்றைய நலன் பதிவு',
      womensNotePlaceholder: 'விருப்பமான குறிப்பு (அடையாள எண்கள் வேண்டாம்)',
      saveNoteBtn: 'குறிப்பைச் சேமி',
      recentCheckinsTitle: 'சமீபத்திய பதிவுகள்',
      doctorSearchIntro: 'மருத்துவப் பிரிவைத் தேர்ந்தெடுத்து உங்கள் பகுதியை உள்ளிடவும்.',
      doctorAreaPlaceholder: 'பகுதி அல்லது நகரம் (எ.கா. சென்னை)',
      doctorSearchBtn: 'மருத்துவரைத் தேடு',
      doctorBookBtn: 'நேரம் கோரிக்கை சேமி',
      doctorBookedLabel: 'இந்த அமர்வில் கோரிக்கை சேமிக்கப்பட்டது',
      reportIntro: 'எளிய விளக்கத்திற்கு அறிக்கை சொல்லைத் தட்டவும் அல்லது உள்ளிடவும்.',
      reportAskPlaceholder: 'அறிக்கை சொல் (எ.கா. ஹீமோகுளோபின்)',
      reportExplainBtn: 'விளக்குக',
      emergencyImportantNotice:
        'முக்கிய அறிவிப்பு: இந்த செயலி தானாக ஆம்புலன்ஸ் அனுப்பாது. உடனே கீழே உள்ள எண்ணை அழைக்கவும். தயவுசெய்து மருத்துவரை அணுகவும்.',
      emergencyWarningHeading: 'அவசர எச்சரிக்கை அறிகுறிகள்',
      callPrefix: (num) => `${num} அழைக்கவும்`,
    },
    replies: {
      emergencyVoiceAlert:
        'அவசர எச்சரிக்கை அறிகுறி கண்டறியப்பட்டது. ஆம்புலன்ஸ் தானாக அனுப்பப்படாது. உடனே 112 அல்லது 108 ஐ அழைக்கவும். தயவுசெய்து மருத்துவரை அணுகவும்.',
      emergencyOpenedVoice:
        'அவசர உதவி திறக்கப்பட்டது. ஆம்புலன்ஸ் அனுப்பப்படாது. 112 அல்லது 108 ஐ அழைக்கவும். தயவுசெய்து மருத்துவரை அணுகவும்.',
      symptomsSummaryVoice: (title, summary, steps, warning) =>
        `${title}. ${summary} ${steps} ${warning} மருத்துவரைத் தேடவா, மருந்துகளைப் பார்க்கவா, அல்லது வேறு கேள்வி உள்ளதா? அடுத்து என்ன செய்ய விரும்புகிறீர்கள்?`,
      symptomNextQuestion: 'மருத்துவரைத் தேடவா, மருந்துகளைப் பார்க்கவா, அல்லது வேறு கேள்வி உள்ளதா? அடுத்து என்ன செய்ய விரும்புகிறீர்கள்?',
      whatNextQuestion: 'அடுத்து நான் எப்படி உதவலாம்?',
      doctorAskAreaVoice: (specialtyLabel) =>
        `${specialtyLabel} தேட உதவுகிறேன். எந்த பகுதியில் தேடுகிறீர்கள்?`,
      doctorResultsVoice: (specialtyLabel, area, count) =>
        `${area} அருகே ${specialtyLabel} பிரிவில் ${count} விருப்பங்கள் கிடைத்தன. இந்த சந்திப்பை முன்பதிவு செய்ய விரும்புகிறீர்களா?`,
      doctorBookingConfirmedVoice: (doctorName, area) =>
        `${area} பகுதியில் ${doctorName} சந்திப்பு கோரிக்கை சேமிக்கப்பட்டது. மருத்துவமனையில் உறுதிப்படுத்தவும். அடுத்து நான் எப்படி உதவலாம்?`,
      reportExplainedVoice: (title, explanation, note) =>
        `${title}. ${explanation} ${note} மருத்துவரைத் தேட விரும்புகிறீர்களா? அடுத்து நான் எப்படி உதவலாம்?`,
      reportAskDoctorFollowUp: 'மருத்துவரைத் தேட விரும்புகிறீர்களா? அடுத்து நான் எப்படி உதவலாம்?',
      medicinesOpenedVoice:
        'என் மருந்துகள் திறக்கப்பட்டது. நினைவூட்டல் அமைக்க வேண்டுமா? தயவுசெய்து மருத்துவரை அணுகவும்.',
      medicineMarkedTakenVoice: (name) =>
        `${name} எடுக்கப்பட்டதாக குறிக்கப்பட்டது. நினைவூட்டல் அமைக்க வேண்டுமா? தயவுசெய்து மருத்துவரை அணுகவும்.`,
      medicineMarkedPendingVoice: (name) => `${name} நிலுவையில் வைக்கப்பட்டது. தயவுசெய்து மருத்துவரை அணுகவும்.`,
      medicineAllTakenVoice: 'இன்று அனைத்து மருந்துகளும் எடுக்கப்பட்டன. நினைவூட்டல் அமைக்க வேண்டுமா?',
      medicineAddedVoice: (name) => `${name} சேர்க்கப்பட்டது. நினைவூட்டல் அமைக்க வேண்டுமா?`,
      medicineSummaryVoice: (taken, total, remaining) =>
        remaining
          ? `இன்று ${total} இல் ${taken} எடுக்கப்பட்டது. மீதி: ${remaining}. நினைவூட்டல் அமைக்க வேண்டுமா?`
          : `இன்று அனைத்து ${total} மருந்துகளும் எடுக்கப்பட்டன. நினைவூட்டல் அமைக்க வேண்டுமா?`,
      remindersOpenedVoice: 'நினைவூட்டல்கள் திறக்கப்பட்டது. அடுத்து நான் எப்படி உதவலாம்?',
      remindersSummaryVoice: (count) => `${count} செயலில் உள்ள நினைவூட்டல்கள் உள்ளன. அடுத்து என்ன செய்ய விரும்புகிறீர்கள்?`,
      reminderAddedVoice: (title, time) => `${title} நினைவூட்டல் ${time} மணிக்கு அமைக்கப்பட்டது. அடுத்து நான் எப்படி உதவலாம்?`,
      reminderAlertVoice: (title) => `நினைவூட்டல்: ${title}. தயவுசெய்து மருத்துவரை அணுகவும்.`,
      womensOpenedVoice: 'பெண்கள் நலம் திறக்கப்பட்டது. இந்த தகவலைச் சேமிக்க விரும்புகிறீர்களா? அடுத்து நான் எப்படி உதவலாம்?',
      womensSummaryVoice: (day) => `சுழற்சி நாள் ${day}. இந்த தகவலைச் சேமிக்க விரும்புகிறீர்களா?`,
      womensLoggedVoice: (comfortLabel) => `${comfortLabel} சேமிக்கப்பட்டது. தயவுசெய்து மருத்துவரை அணுகவும். அடுத்து நான் எப்படி உதவலாம்?`,
      unknownCommandVoice:
        'அதைப் புரிந்துகொள்ள முடியவில்லை. தயவுசெய்து உங்கள் உடல்நலப் பிரச்சனையை கூறுங்கள். உதாரணம்: எனக்கு காய்ச்சல். மருத்துவர் வேண்டும். அறிக்கை விளக்கவும். மருந்து நினைவூட்டல்.',
      languagePromptVoice: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்.',
      homeSummaryVoice:
        'தயவுசெய்து உங்கள் உடல்நலப் பிரச்சனையை கூறுங்கள். உதாரணம்: எனக்கு தலைவலி, மருத்துவர் வேண்டும், அறிக்கை விளக்கவும், மருந்து நினைவூட்டல், பெண்கள் நலம், அல்லது அவசரம்.',
    },
    voiceErrors: {
      unsupported: 'இந்த உலாவியில் குரல் அங்கீகாரம் இல்லை. விரைவு பொத்தான்களைப் பயன்படுத்தவும்.',
      blocked: 'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. விரைவு கட்டளைகளைப் பயன்படுத்தலாம்.',
      unclear: 'தெளிவாகக் கேட்கவில்லை. மீண்டும் பேசவும்.',
      failedStart: 'மைக்ரோஃபோனைத் தொடங்க முடியவில்லை.',
    },
    quickPhrases: {
      home: ['எனக்கு தலைவலி', 'இதய மருத்துவர் வேண்டும்', 'அறிக்கை விளக்கவும்', 'மருந்து நினைவூட்டல்', 'பெண்கள் நலம்'],
      symptoms: ['காய்ச்சல் உள்ளது', 'என்ன செய்வது?', 'மருத்துவர் வேண்டும்', 'முகப்பு'],
      medicines: ['மருந்து எடுத்தேன்', 'நினைவூட்டல்', 'முகப்பு'],
      reminders: ['தண்ணீர் நினைவூட்டல்', 'அலாரம் சோதனை', 'முகப்பு'],
      womens_health: ['வயிற்று வலி', 'சௌகரியமாக உள்ளது', 'முகப்பு'],
      doctor_search: ['இதய மருத்துவர்', 'மகப்பேறு', 'சென்னை', 'முகப்பு'],
      report_explainer: ['ஹீமோகுளோபின்', 'சர்க்கரை', 'மருத்துவர் வேண்டும்', 'முகப்பு'],
      emergency: ['வாசி', 'முகப்பு'],
    },
  },
  te: {
    code: 'te',
    nativeName: 'తెలుగు',
    englishName: 'Telugu',
    speechLang: 'te-IN',
    greetingVoice:
      'స్వాస్థ్య సాథీ ఏఐకి స్వాగతం. దయచేసి మీ ఆరోగ్య సమస్యను చెప్పండి. ఉదాహరణకు: నాకు తలనొప్పిగా ఉంది, నాకు డాక్టర్ కావాలి, నా రిపోర్ట్ వివరించండి, మందుల రిమైండర్, మహిళా ఆరోగ్యం, లేదా అత్యవసరం అని చెప్పండి.',
    voicePromptHint: 'సహజంగా చెప్పండి: "నాకు తలనొప్పిగా ఉంది", "గుండె డాక్టర్ కావాలి", "నా రిపోర్ట్ వివరించండి"',
    doctorDisclaimer: 'ఇది సాధారణ మార్గదర్శకం మాత్రమే. వైద్య సలహా కోసం దయచేసి డాక్టర్‌ను సంప్రదించండి.',
    ui: {
      appName: 'స్వాస్థ్య సాథీ AI',
      appSubtitle: 'సంభాషణాత్మక వాయిస్ ఆరోగ్య సహాయకుడు',
      chooseLanguageTitle: 'మీ భాషను ఎంచుకోండి',
      chooseLanguageSubtitle: 'క్రింది పెద్ద కార్డును నొక్కండి లేదా భాష పేరు చెప్పండి.',
      continueBtn: 'కొనసాగండి',
      homeBtn: 'హోమ్',
      backBtn: 'వెనుకకు',
      changeLanguageBtn: 'భాష',
      tapToSpeak: 'మాట్లాడటానికి నొక్కండి',
      listeningNow: 'వింటోంది… స్పష్టంగా మాట్లాడండి',
      stopListening: 'ఆపండి',
      readAloud: 'బిగ్గరగా చదువు',
      stopSpeaking: 'వాయిస్ ఆపు',
      muteVoice: 'వాయిస్ ఆన్',
      unmuteVoice: 'వాయిస్ మ్యూట్',
      autoListenOn: 'ఆటో-లిజనింగ్: ఆన్',
      autoListenOff: 'ఆటో-లిజనింగ్: ఆఫ్',
      voiceTrySaying: 'ఇలా చెప్పి చూడండి:',
      sessionPrivacyNote:
        'ఈ బ్రౌజర్ సెషన్‌లో మాత్రమే భద్రపరచబడుతుంది. ఆధార్, పాన్ సంఖ్యలు అడగము.',
      alwaysConsultDoctor: 'ఇది సాధారణ మార్గదర్శకం మాత్రమే. దయచేసి డాక్టర్‌ను సంప్రదించండి.',
      homeTitle: 'దయచేసి మీ ఆరోగ్య సమస్యను చెప్పండి.',
      homeSubtitle: 'మైక్ నొక్కి సహజంగా మాట్లాడండి లేదా క్రింది కార్డును నొక్కండి.',
      homeExamples: [
        'నాకు తలనొప్పిగా ఉంది.',
        'నాకు డాక్టర్ కావాలి.',
        'నా రిపోర్ట్ వివరించండి.',
        'మందుల రిమైండర్.',
        'మహిళా ఆరోగ్యం.',
        'లేదా అత్యవసరం అని చెప్పండి.',
      ],
      flowSymptomsTitle: 'లక్షణాలు & సంరక్షణ గైడ్',
      flowSymptomsDesc: 'సాధారణ లక్షణాలకు సురక్షిత సూచనలు',
      flowMedicinesTitle: 'నా మందులు',
      flowMedicinesDesc: 'డాక్టర్ సూచించిన రోజువారీ మందుల స్థితి',
      flowRemindersTitle: 'రిమైండర్లు',
      flowRemindersDesc: 'మందులు మరియు నీటి కోసం వాయిస్ అలర్ట్‌లు',
      flowWomensTitle: 'మహిళా ఆరోగ్యం',
      flowWomensDesc: 'పీరియడ్ తేదీలు మరియు సౌకర్య నోట్స్',
      flowDoctorTitle: 'డాక్టర్‌ను కనుగొనండి',
      flowDoctorDesc: 'విభాగం మరియు ప్రాంతం ఆధారంగా డాక్టర్‌ను వెతకండి',
      flowReportTitle: 'రిపోర్ట్ వివరణ',
      flowReportDesc: 'రక్త పరీక్ష రిపోర్ట్ పదాలను సులభంగా అర్థం చేసుకోండి',
      flowEmergencyTitle: 'అత్యవసర సహాయం',
      flowEmergencyDesc: 'ప్రమాద సంకేతాలు మరియు హెల్ప్‌లైన్ నంబర్లు',
      emergencyBannerTitle: 'అత్యవసర హెచ్చరిక సంకేతాలు',
      emergencyBannerBody:
        'తీవ్రమైన లక్షణాలు ఉంటే వెంటనే అత్యవసర నంబర్‌కు కాల్ చేయండి. ఈ యాప్ అంబులెన్స్ పంపదు. దయచేసి డాక్టర్‌ను సంప్రదించండి.',
      detectedPhraseLabel: 'గుర్తించిన వాక్యం',
      openEmergencyBtn: 'అత్యవసర నంబర్లు తెరవండి',
      dismissBtn: 'మూసివేయి',
      markTaken: 'వేసుకున్నాను',
      markPending: 'పెండింగ్‌లో ఉంచు',
      takenLabel: 'వేసుకున్నారు',
      pendingLabel: 'పెండింగ్',
      skippedLabel: 'వదిలేశారు',
      addMedicine: 'మందు జోడించు',
      addReminder: 'రిమైండర్ జోడించు',
      testAlertNow: 'వాయిస్ అలర్ట్ పరీక్ష',
      reminderFiredTitle: 'రిమైండర్ అలర్ట్',
      snooze5Min: '5 నిమిషాల తర్వాత',
      markDone: 'పూర్తయింది',
      speakInputPlaceholder: 'సహజంగా టైప్ చేయండి (ఉదా. "నాకు తలనొప్పి")',
      submitPhraseBtn: 'పంపు',
      chatTitle: 'సంభాషణ',
      chatEmpty: 'మీ సంభాషణ ఇక్కడ కనిపిస్తుంది.',
      youLabel: 'మీరు',
      assistantLabel: 'స్వాస్థ్య సాథీ',
      nextOptionsLabel: 'తరువాత మీరు ఏమి చేయాలనుకుంటున్నారు?',
      homeMetaSymptoms: '8 సురక్షిత లక్షణ గైడ్‌లు',
      homeMetaMedicines: (taken, total) => `ఈరోజు ${total} లో ${taken} వేసుకున్నారు`,
      homeMetaReminders: (count) => `${count} యాక్టివ్ అలర్ట్‌లు`,
      homeMetaWomens: (day) => `సైకిల్ రోజు ${day} · సెషన్ లాగ్`,
      homeMetaDoctor: 'గుండె · స్త్రీ · సాధారణ వైద్యులు',
      homeMetaReport: 'హిమోగ్లోబిన్ · షుగర్ · ప్లేట్‌లెట్లు',
      homeMetaEmergency: 'హెల్ప్‌లైన్లు 112 · 108 · 104 · 181',
      symptomsIntro: 'లక్షణాన్ని ఎంచుకోండి లేదా మాట్లాడండి. మేము రోగ నిర్ధారణ చేయము.',
      whenToSeekCareTitle: 'వెంటనే డాక్టర్‌ను ఎప్పుడు కలవాలి',
      medicinesProgress: (taken, total) =>
        `ఈ సెషన్‌లో ${total} లో ${taken} వేసుకున్నారు · డాక్టర్ ప్రిస్క్రిప్షన్ ప్రకారం మాత్రమే వేసుకోండి.`,
      medicinesAddNote: 'డాక్టర్ సూచించిన మందులను మాత్రమే నమోదు చేయండి.',
      medicinePlaceholder: 'మందు పేరు',
      mealMorning: 'ఉదయం · అల్పాహారం తర్వాత',
      mealAfternoon: 'మధ్యాహ్నం · భోజనంతో',
      mealEvening: 'సాయంత్రం · రాత్రి భోజనం తర్వాత',
      remindersIntro: 'సమయం వచ్చినప్పుడు యాక్టివ్ రిమైండర్లు వాయిస్‌తో గుర్తు చేస్తాయి.',
      reminderPlaceholder: 'రిమైండర్ పేరు',
      reminderActive: 'యాక్టివ్',
      reminderPaused: 'ఆపివేయబడింది',
      reminderDoneToday: 'ఈరోజు పూర్తయింది',
      reminderOn: 'ఆన్',
      reminderOff: 'ఆఫ్',
      ringNow: 'ఇప్పుడే మోగించు',
      presetWaterLabel: 'నీరు తాగండి (+1 నిమి)',
      presetWaterTitle: 'శుభ్రమైన నీరు తాగండి',
      presetEveningMedLabel: 'సాయంత్రం మందు (20:30)',
      presetEveningMedTitle: 'సాయంత్రం మందు తనిఖీ',
      presetDoctorPrepLabel: 'డాక్టర్ కాల్ సిద్ధం (10:00)',
      presetDoctorPrepTitle: 'డాక్టర్‌ను అడిగే ప్రశ్నలు',
      womensIntro: 'పీరియడ్ తేదీలు మరియు రోజువారీ సౌకర్యం కోసం సాధారణ లాగ్.',
      cycleDayLabel: 'ప్రస్తుత సైకిల్ రోజు',
      dayPrefix: (day) => `రోజు ${day}`,
      lastPeriodLabel: 'చివరి పీరియడ్ తేదీ',
      cycleLengthLabel: 'సైకిల్ రోజులు',
      todaysCheckinTitle: 'ఈరోజు సౌకర్య నమోదు',
      womensNotePlaceholder: 'ఐచ్ఛిక నోట్ (గుర్తింపు సంఖ్యలు వద్దు)',
      saveNoteBtn: 'నోట్ సేవ్ చేయి',
      recentCheckinsTitle: 'ఇటీవలి నమోదులు',
      doctorSearchIntro: 'వైద్య విభాగాన్ని ఎంచుకుని మీ ప్రాంతాన్ని నమోదు చేయండి.',
      doctorAreaPlaceholder: 'ప్రాంతం లేదా నగరం (ఉదా. హైదరాబాద్)',
      doctorSearchBtn: 'డాక్టర్‌ను వెతకండి',
      doctorBookBtn: 'అపాయింట్‌మెంట్ అభ్యర్థించండి',
      doctorBookedLabel: 'ఈ సెషన్‌లో అభ్యర్థన సేవ్ చేయబడింది',
      reportIntro: 'సులభ వివరణ కోసం రిపోర్ట్ పదాన్ని నొక్కండి లేదా టైప్ చేయండి.',
      reportAskPlaceholder: 'రిపోర్ట్ పదం (ఉదా. హిమోగ్లోబిన్)',
      reportExplainBtn: 'వివరించు',
      emergencyImportantNotice:
        'ముఖ్య గమనిక: ఈ యాప్ అంబులెన్స్ పంపదు. వెంటనే క్రింది నంబర్లకు కాల్ చేయండి. దయచేసి డాక్టర్‌ను సంప్రదించండి.',
      emergencyWarningHeading: 'అత్యవసర హెచ్చరిక సంకేతాలు',
      callPrefix: (num) => `${num} కు కాల్ చేయండి`,
    },
    replies: {
      emergencyVoiceAlert:
        'అత్యవసర హెచ్చరిక సంకేతాలు గుర్తించబడ్డాయి. ఈ యాప్ అంబులెన్స్ పంపదు. వెంటనే 112 లేదా 108 కు కాల్ చేయండి. దయచేసి డాక్టర్‌ను సంప్రదించండి.',
      emergencyOpenedVoice:
        'అత్యవసర సహాయం తెరవబడింది. అంబులెన్స్ పంపబడదు. 112 లేదా 108 కు కాల్ చేయండి. దయచేసి డాక్టర్‌ను సంప్రదించండి.',
      symptomsSummaryVoice: (title, summary, steps, warning) =>
        `${title}. ${summary} ${steps} ${warning} డాక్టర్‌ను కనుగొనాలా, మందులు చూడాలా, లేదా మరో ప్రశ్న ఉందా? తరువాత ఏమి చేయాలనుకుంటున్నారు?`,
      symptomNextQuestion: 'డాక్టర్‌ను కనుగొనాలా, మందులు చూడాలా, లేదా మరో ప్రశ్న ఉందా? తరువాత ఏమి చేయాలనుకుంటున్నారు?',
      whatNextQuestion: 'తరువాత నేను ఎలా సహాయం చేయగలను?',
      doctorAskAreaVoice: (specialtyLabel) =>
        `${specialtyLabel} కనుగొనడంలో సహాయం చేస్తాను. మీరు ఏ ప్రాంతంలో చూస్తున్నారు?`,
      doctorResultsVoice: (specialtyLabel, area, count) =>
        `${area} సమీపంలో ${specialtyLabel} కోసం ${count} ఎంపికలు దొరికాయి. మీరు ఈ అపాయింట్‌మెంట్ బుక్ చేయాలనుకుంటున్నారా?`,
      doctorBookingConfirmedVoice: (doctorName, area) =>
        `${area} లో ${doctorName} కోసం మీ అభ్యర్థన సేవ్ చేయబడింది. దయచేసి క్లినిక్‌లో నిర్ధారించండి. తరువాత నేను ఎలా సహాయం చేయగలను?`,
      reportExplainedVoice: (title, explanation, note) =>
        `${title}. ${explanation} ${note} మీరు డాక్టర్‌ను కనుగొనాలనుకుంటున్నారా? తరువాత నేను ఎలా సహాయం చేయగలను?`,
      reportAskDoctorFollowUp: 'మీరు డాక్టర్‌ను కనుగొనాలనుకుంటున్నారా? తరువాత నేను ఎలా సహాయం చేయగలను?',
      medicinesOpenedVoice: 'నా మందులు తెరవబడింది. నేను రిమైండర్ సెట్ చేయాలా? దయచేసి డాక్టర్‌ను సంప్రదించండి.',
      medicineMarkedTakenVoice: (name) => `${name} వేసుకున్నట్లు గుర్తించబడింది. రిమైండర్ సెట్ చేయాలా?`,
      medicineMarkedPendingVoice: (name) => `${name} పెండింగ్‌లో ఉంచబడింది.`,
      medicineAllTakenVoice: 'ఈరోజు అన్ని మందులు వేసుకున్నారు. రిమైండర్ సెట్ చేయాలా?',
      medicineAddedVoice: (name) => `${name} చేర్చబడింది. రిమైండర్ సెట్ చేయాలా?`,
      medicineSummaryVoice: (taken, total, remaining) =>
        remaining
          ? `ఈరోజు ${total} లో ${taken} మందులు వేసుకున్నారు. మిగిలినవి: ${remaining}. రిమైండర్ సెట్ చేయాలా?`
          : `ఈరోజు అన్ని ${total} మందులు వేసుకున్నారు. రిమైండర్ సెట్ చేయాలా?`,
      remindersOpenedVoice: 'రిమైండర్లు తెరవబడింది. తరువాత నేను ఎలా సహాయం చేయగలను?',
      remindersSummaryVoice: (count) => `${count} యాక్టివ్ రిమైండర్లు ఉన్నాయి. తరువాత ఏమి చేయాలనుకుంటున్నారు?`,
      reminderAddedVoice: (title, time) => `${title} కోసం ${time} కు రిమైండర్ సెట్ చేయబడింది. తరువాత నేను ఎలా సహాయం చేయగలను?`,
      reminderAlertVoice: (title) => `రిమైండర్: ${title}. దయచేసి డాక్టర్‌ను సంప్రదించండి.`,
      womensOpenedVoice: 'మహిళా ఆరోగ్యం తెరవబడింది. మీరు ఈ సమాచారాన్ని సేవ్ చేయాలనుకుంటున్నారా? తరువాత నేను ఎలా సహాయం చేయగలను?',
      womensSummaryVoice: (day) => `సైకిల్ రోజు ${day}. మీరు ఈ సమాచారాన్ని సేవ్ చేయాలనుకుంటున్నారా?`,
      womensLoggedVoice: (comfortLabel) => `${comfortLabel} సేవ్ చేయబడింది. దయచేసి డాక్టర్‌ను సంప్రదించండి. తరువాత నేను ఎలా సహాయం చేయగలను?`,
      unknownCommandVoice:
        'అది నాకు అర్థం కాలేదు. దయచేసి మీ ఆరోగ్య సమస్యను చెప్పండి. ఉదాహరణకు: నాకు జ్వరం ఉంది. నాకు డాక్టర్ కావాలి. నా రిపోర్ట్ వివరించండి. మందుల రిమైండర్.',
      languagePromptVoice: 'మీ భాషను ఎంచుకోండి.',
      homeSummaryVoice:
        'దయచేసి మీ ఆరోగ్య సమస్యను చెప్పండి. ఉదాహరణకు: నాకు తలనొప్పిగా ఉంది, నాకు డాక్టర్ కావాలి, నా రిపోర్ట్ వివరించండి, మందుల రిమైండర్, మహిళా ఆరోగ్యం, లేదా అత్యవసరం.',
    },
    voiceErrors: {
      unsupported: 'ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు లేదు. త్వరిత బటన్లు ఉపయోగించండి.',
      blocked: 'మైక్రోఫోన్ అనుమతి నిలిపివేయబడింది.',
      unclear: 'స్పష్టంగా వినిపించలేదు. మళ్ళీ మాట్లాడండి.',
      failedStart: 'మైక్రోఫోన్ ప్రారంభం కాలేదు.',
    },
    quickPhrases: {
      home: ['నాకు తలనొప్పిగా ఉంది', 'గుండె డాక్టర్ కావాలి', 'నా రిపోర్ట్ వివరించండి', 'మందుల రిమైండర్', 'మహిళా ఆరోగ్యం'],
      symptoms: ['నాకు జ్వరం ఉంది', 'ఏం చేయాలి?', 'డాక్టర్ కావాలి', 'హోమ్'],
      medicines: ['మందు వేసుకున్నాను', 'రిమైండర్ పెట్టు', 'హోమ్'],
      reminders: ['నీరు తాగడానికి రిమైండర్', 'అలర్ట్ పరీక్ష', 'హోమ్'],
      womens_health: ['కడుపు నొప్పి', 'సౌకర్యంగా ఉంది', 'హోమ్'],
      doctor_search: ['గుండె డాక్టర్', 'స్త్రీ వైద్య', 'హైదరాబాద్', 'హోమ్'],
      report_explainer: ['హిమోగ్లోబిన్', 'షుగర్', 'డాక్టర్ కావాలి', 'హోమ్'],
      emergency: ['చదువు', 'హోమ్'],
    },
  },
  mr: {
    code: 'mr',
    nativeName: 'मराठी',
    englishName: 'Marathi',
    speechLang: 'mr-IN',
    greetingVoice:
      'स्वास्थ्य साथी एआयमध्ये आपले स्वागत आहे. कृपया तुमची आरोग्य समस्या सांगा. उदाहरणार्थ: मला डोकेदुखी आहे, मला डॉक्टर हवा आहे, माझा रिपोर्ट समजावून सांगा, औषध रिमाइंडर, महिला आरोग्य, किंवा आणीबाणी म्हणा.',
    voicePromptHint: 'सहज बोला: "मला डोकेदुखी आहे", "हृदयरोग डॉक्टर हवा आहे", "माझा रिपोर्ट समजावून सांगा"',
    doctorDisclaimer: 'ही माहिती फक्त सामान्य मार्गदर्शनासाठी आहे. वैद्यकीय सल्ल्यासाठी कृपया डॉक्टरांचा सल्ला घ्या.',
    ui: {
      appName: 'स्वास्थ्य साथी AI',
      appSubtitle: 'संवादात्मक व्हॉइस आरोग्य सहाय्यक',
      chooseLanguageTitle: 'तुमची भाषा निवडा',
      chooseLanguageSubtitle: 'खालील मोठ्या कार्डवर टॅप करा किंवा भाषेचे नाव बोला.',
      continueBtn: 'पुढे जा',
      homeBtn: 'मुख्यपृष्ठ',
      backBtn: 'मागे',
      changeLanguageBtn: 'भाषा',
      tapToSpeak: 'बोलण्यासाठी दाबा',
      listeningNow: 'ऐकत आहे… सहज बोला',
      stopListening: 'थांबवा',
      readAloud: 'ऐका (आवाज)',
      stopSpeaking: 'आवाज थांबवा',
      muteVoice: 'आवाज सुरू',
      unmuteVoice: 'आवाज बंद',
      autoListenOn: 'ऑटो-ऐकणे: सुरू',
      autoListenOff: 'ऑटो-ऐकणे: बंद',
      voiceTrySaying: 'हे बोलून पहा:',
      sessionPrivacyNote:
        'माहिती फक्त या ब्राउझर सेशनमध्ये जतन केली जाते. आधार, पॅन क्रमांक विचारले जात नाहीत.',
      alwaysConsultDoctor: 'ही माहिती फक्त सामान्य मार्गदर्शनासाठी आहे. कृपया डॉक्टरांचा सल्ला घ्या.',
      homeTitle: 'कृपया तुमची आरोग्य समस्या सांगा.',
      homeSubtitle: 'माइक दाबून सहज बोला किंवा खालील पर्याय निवडा.',
      homeExamples: [
        'मला डोकेदुखी आहे.',
        'मला डॉक्टर हवा आहे.',
        'माझा रिपोर्ट समजावून सांगा.',
        'औषध रिमाइंडर.',
        'महिला आरोग्य.',
        'किंवा आणीबाणी म्हणा.',
      ],
      flowSymptomsTitle: 'लक्षणे आणि काळजी मार्गदर्शक',
      flowSymptomsDesc: 'सामान्य लक्षणांसाठी सुरक्षित सामान्य मार्गदर्शन',
      flowMedicinesTitle: 'माझी औषधे',
      flowMedicinesDesc: 'डॉक्टरांनी दिलेल्या दैनंदिन औषधांची नोंद ठेवा',
      flowRemindersTitle: 'रिमाइंडर',
      flowRemindersDesc: 'औषधे आणि पाण्यासाठी बोलणारा अलर्ट लावा',
      flowWomensTitle: 'महिला आरोग्य',
      flowWomensDesc: 'पाळीच्या तारखा आणि आराम नोंदी',
      flowDoctorTitle: 'डॉक्टर शोधा',
      flowDoctorDesc: 'तज्ज्ञ आणि परिसरानुसार डॉक्टर शोधा',
      flowReportTitle: 'रिपोर्ट समजावून घ्या',
      flowReportDesc: 'रक्त तपासणी रिपोर्ट सोप्या भाषेत समजून घ्या',
      flowEmergencyTitle: 'आणीबाणी मदत',
      flowEmergencyDesc: 'तात्काळ धोक्याची लक्षणे आणि हेल्पलाइन क्रमांक',
      emergencyBannerTitle: 'तात्काळ धोक्याची सूचना',
      emergencyBannerBody:
        'गंभीर लक्षणे असल्यास लगेच आपत्कालीन क्रमांकावर कॉल करा. हे अ‍ॅप अ‍ॅम्ब्युलन्स पाठवत नाही. कृपया डॉक्टरांचा सल्ला घ्या.',
      detectedPhraseLabel: 'ओळखलेले वाक्य',
      openEmergencyBtn: 'आपत्कालीन क्रमांक पहा',
      dismissBtn: 'बंद करा',
      markTaken: 'औषध घेतले',
      markPending: 'बाकी ठेवा',
      takenLabel: 'घेतले',
      pendingLabel: 'बाकी',
      skippedLabel: 'राहिले',
      addMedicine: 'औषध नोंदवा',
      addReminder: 'रिमाइंडर जोडा',
      testAlertNow: 'आवाज अलर्ट तपासा',
      reminderFiredTitle: 'रिमाइंडर अलर्ट',
      snooze5Min: '5 मिनिटांनी पुन्हा सांगा',
      markDone: 'पूर्ण झाले',
      speakInputPlaceholder: 'सहज टाइप करा (उदा. "मला डोकेदुखी आहे")',
      submitPhraseBtn: 'पाठवा',
      chatTitle: 'संभाषण',
      chatEmpty: 'तुमचा संवाद येथे दिसेल.',
      youLabel: 'तुम्ही',
      assistantLabel: 'स्वास्थ्य साथी',
      nextOptionsLabel: 'तुम्हाला पुढे काय करायचे आहे?',
      homeMetaSymptoms: '८ सुरक्षित लक्षण मार्गदर्शक',
      homeMetaMedicines: (taken, total) => `आज ${total} पैकी ${taken} औषधे घेतली`,
      homeMetaReminders: (count) => `${count} सक्रिय अलर्ट`,
      homeMetaWomens: (day) => `सायकल दिवस ${day} · सेशन नोंद`,
      homeMetaDoctor: 'हृदयरोग · स्त्रीरोग · जनरल फिजिशियन',
      homeMetaReport: 'हिमोग्लोबिन · साखर · प्लेटलेट्स',
      homeMetaEmergency: 'हेल्पलाइन 112 · 108 · 104 · 181',
      symptomsIntro: 'लक्षण निवडा किंवा बोला. आम्ही रोगाचे निदान करत नाही.',
      whenToSeekCareTitle: 'त्वरित डॉक्टरांना कधी भेटावे',
      medicinesProgress: (taken, total) =>
        `या सेशनमध्ये ${total} पैकी ${taken} घेतली आहेत · फक्त डॉक्टरांच्या प्रिस्क्रिप्शननुसार घ्या.`,
      medicinesAddNote: 'फक्त डॉक्टरांनी लिहिलेली औषधे येथे नोंदवा.',
      medicinePlaceholder: 'औषधाचे नाव',
      mealMorning: 'सकाळ · नाश्त्यानंतर',
      mealAfternoon: 'दुपार · जेवणासोबत',
      mealEvening: 'संध्याकाळ · रात्रीच्या जेवणानंतर',
      remindersIntro: 'वेळ झाल्यावर सक्रिय रिमाइंडर आवाजाद्वारे आठवण करून देतात.',
      reminderPlaceholder: 'रिमाइंडरचे नाव',
      reminderActive: 'सक्रिय',
      reminderPaused: 'थांबवलेले',
      reminderDoneToday: 'आज पूर्ण',
      reminderOn: 'सुरू',
      reminderOff: 'बंद',
      ringNow: 'आता वाजवा',
      presetWaterLabel: 'पाणी प्या (+1 मिनिट)',
      presetWaterTitle: 'स्वच्छ पाणी प्या',
      presetEveningMedLabel: 'संध्याकाळचे औषध (20:30)',
      presetEveningMedTitle: 'संध्याकाळची औषध तपासणी',
      presetDoctorPrepLabel: 'डॉक्टर भेट तयारी (10:00)',
      presetDoctorPrepTitle: 'डॉक्टरांना विचारायचे प्रश्न',
      womensIntro: 'पाळीच्या तारखा आणि दैनंदिन आरामाची सोपी नोंद.',
      cycleDayLabel: 'सध्याचा सायकल दिवस',
      dayPrefix: (day) => `दिवस ${day}`,
      lastPeriodLabel: 'शेवटची पाळी तारीख',
      cycleLengthLabel: 'सायकल कालावधी',
      todaysCheckinTitle: 'आजची आराम नोंद',
      womensNotePlaceholder: 'ऐच्छिक नोंद (ओळख क्रमांक नको)',
      saveNoteBtn: 'नोंद जतन करा',
      recentCheckinsTitle: 'अलीकडील नोंदी',
      doctorSearchIntro: 'तज्ज्ञ विभाग निवडा आणि तुमचा परिसर लिहा.',
      doctorAreaPlaceholder: 'परिसर किंवा शहर (उदा. पुणे)',
      doctorSearchBtn: 'डॉक्टर शोधा',
      doctorBookBtn: 'अपॉइंटमेंट विनंती करा',
      doctorBookedLabel: 'या सेशनमध्ये विनंती जतन केली',
      reportIntro: 'सोप्या स्पष्टीकरणासाठी रिपोर्ट शब्द निवडा किंवा टाइप करा.',
      reportAskPlaceholder: 'रिपोर्ट शब्द (उदा. हिमोग्लोबिन)',
      reportExplainBtn: 'समजावून सांगा',
      emergencyImportantNotice:
        'महत्त्वाचे: हे अ‍ॅप आपोआप अ‍ॅम्ब्युलन्स पाठवत नाही. कृपया खालील क्रमांकावर कॉल करा. कृपया डॉक्टरांचा सल्ला घ्या.',
      emergencyWarningHeading: 'तात्काळ धोक्याची लक्षणे',
      callPrefix: (num) => `${num} वर कॉल करा`,
    },
    replies: {
      emergencyVoiceAlert:
        'तात्काळ धोक्याची लक्षणे आढळली आहेत. हे अ‍ॅप अ‍ॅम्ब्युलन्स पाठवत नाही. लगेच 112 किंवा 108 वर कॉल करा. कृपया डॉक्टरांचा सल्ला घ्या.',
      emergencyOpenedVoice:
        'आणीबाणी मदत उघडली आहे. अ‍ॅम्ब्युलन्स पाठवली जात नाही. 112 किंवा 108 वर कॉल करा. कृपया डॉक्टरांचा सल्ला घ्या.',
      symptomsSummaryVoice: (title, summary, steps, warning) =>
        `${title}. ${summary} ${steps} ${warning} मी डॉक्टर शोधू का, औषधे तपासू का, की दुसरा प्रश्न आहे? तुम्हाला पुढे काय करायचे आहे?`,
      symptomNextQuestion: 'मी डॉक्टर शोधू का, औषधे तपासू का, की दुसरा प्रश्न आहे? तुम्हाला पुढे काय करायचे आहे?',
      whatNextQuestion: 'पुढे मी तुम्हाला काय मदत करू शकतो?',
      doctorAskAreaVoice: (specialtyLabel) => `${specialtyLabel} शोधण्यासाठी मदत करतो. तुम्ही कोणत्या परिसरात शोधत आहात?`,
      doctorResultsVoice: (specialtyLabel, area, count) =>
        `${area} जवळ ${specialtyLabel} साठी ${count} पर्याय सापडले. तुम्हाला ही अपॉइंटमेंट बुक करायची आहे का?`,
      doctorBookingConfirmedVoice: (doctorName, area) =>
        `${area} मधील ${doctorName} साठी तुमची विनंती जतन केली आहे. कृपया क्लिनिकशी संपर्क साधा. पुढे मी तुम्हाला काय मदत करू शकतो?`,
      reportExplainedVoice: (title, explanation, note) =>
        `${title}. ${explanation} ${note} तुम्हाला डॉक्टर शोधायचे आहेत का? पुढे मी तुम्हाला काय मदत करू शकतो?`,
      reportAskDoctorFollowUp: 'तुम्हाला डॉक्टर शोधायचे आहेत का? पुढे मी तुम्हाला काय मदत करू शकतो?',
      medicinesOpenedVoice: 'माझी औषधे उघडली आहेत. मी रिमाइंडर लावू का? कृपया डॉक्टरांचा सल्ला घ्या.',
      medicineMarkedTakenVoice: (name) => `${name} घेतल्याची नोंद झाली. मी रिमाइंडर लावू का? कृपया डॉक्टरांचा सल्ला घ्या.`,
      medicineMarkedPendingVoice: (name) => `${name} बाकी ठेवले.`,
      medicineAllTakenVoice: 'आजची सर्व औषधे घेतली आहेत. मी रिमाइंडर लावू का?',
      medicineAddedVoice: (name) => `${name} जोडले गेले. मी रिमाइंडर लावू का?`,
      medicineSummaryVoice: (taken, total, remaining) =>
        remaining
          ? `आज ${total} पैकी ${taken} औषधे घेतली आहेत. बाकी: ${remaining}. मी रिमाइंडर लावू का?`
          : `आजची सर्व ${total} औषधे घेतली आहेत. मी रिमाइंडर लावू का?`,
      remindersOpenedVoice: 'रिमाइंडर उघडले आहेत. पुढे मी तुम्हाला काय मदत करू शकतो?',
      remindersSummaryVoice: (count) => `तुमचे ${count} सक्रिय रिमाइंडर आहेत. तुम्हाला पुढे काय करायचे आहे?`,
      reminderAddedVoice: (title, time) => `${title} साठी ${time} चा रिमाइंडर लावला आहे. पुढे मी तुम्हाला काय मदत करू शकतो?`,
      reminderAlertVoice: (title) => `रिमाइंडर: ${title}. कृपया डॉक्टरांचा सल्ला घ्या.`,
      womensOpenedVoice: 'महिला आरोग्य उघडले आहे. तुम्हाला ही माहिती जतन करायची आहे का? पुढे मी तुम्हाला काय मदत करू शकतो?',
      womensSummaryVoice: (day) => `सायकल दिवस ${day}. तुम्हाला ही माहिती जतन करायची आहे का?`,
      womensLoggedVoice: (comfortLabel) => `${comfortLabel} नोंदवले गेले. कृपया डॉक्टरांचा सल्ला घ्या. पुढे मी तुम्हाला काय मदत करू शकतो?`,
      unknownCommandVoice:
        'मला ते समजले नाही. कृपया तुमची आरोग्य समस्या सांगा. उदाहरणार्थ: मला ताप आहे. मला डॉक्टर हवा आहे. माझा रिपोर्ट समजावून सांगा. औषध रिमाइंडर.',
      languagePromptVoice: 'तुमची भाषा निवडा.',
      homeSummaryVoice:
        'कृपया तुमची आरोग्य समस्या सांगा. उदाहरणार्थ: मला डोकेदुखी आहे, मला डॉक्टर हवा आहे, माझा रिपोर्ट समजावून सांगा, औषध रिमाइंडर, महिला आरोग्य, किंवा आणीबाणी.',
    },
    voiceErrors: {
      unsupported: 'या ब्राउझरमध्ये व्हॉइस ओळख उपलब्ध नाही. सोपी बटणे वापरा.',
      blocked: 'मायक्रोफोन परवानगी नाकारली गेली.',
      unclear: 'स्पष्ट ऐकू आले नाही. पुन्हा बोला.',
      failedStart: 'मायक्रोफोन सुरू होऊ शकला नाही.',
    },
    quickPhrases: {
      home: ['मला डोकेदुखी आहे', 'हृदयरोग डॉक्टर हवा आहे', 'माझा रिपोर्ट समजावून सांगा', 'औषध रिमाइंडर', 'महिला आरोग्य'],
      symptoms: ['मला ताप आहे', 'काय करू?', 'डॉक्टर शोधा', 'मुख्यपृष्ठ'],
      medicines: ['औषध घेतले', 'रिमाइंडर लावा', 'मुख्यपृष्ठ'],
      reminders: ['पाणी पिण्याचा रिमाइंडर', 'अलर्ट तपासा', 'मुख्यपृष्ठ'],
      womens_health: ['सौम्य पोटदुखी', 'आरामदायी', 'मुख्यपृष्ठ'],
      doctor_search: ['हृदयरोग डॉक्टर', 'स्त्रीरोग', 'पुणे', 'मुख्यपृष्ठ'],
      report_explainer: ['हिमोग्लोबिन', 'साखर', 'डॉक्टर शोधा', 'मुख्यपृष्ठ'],
      emergency: ['पुन्हा सांगा', 'मुख्यपृष्ठ'],
    },
  },
};

export const LANGUAGE_LIST: LanguageConfig[] = [
  LANGUAGES.en,
  LANGUAGES.hi,
  LANGUAGES.bn,
  LANGUAGES.or,
  LANGUAGES.ta,
  LANGUAGES.te,
  LANGUAGES.mr,
];
