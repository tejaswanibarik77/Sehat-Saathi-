import { DoctorOption, LanguageCode } from '../types/health';

const DIST_UNIT: Record<LanguageCode, string> = {
  en: 'km',
  hi: 'किलोमीटर',
  bn: 'কিমি',
  or: 'କି.ମି.',
  ta: 'கி.மீ',
  te: 'కి.మీ',
  mr: 'कि.मी.',
};

function locDist(raw: string, lang: LanguageCode): string {
  return raw.replace(/\bkm\b/gi, DIST_UNIT[lang] ?? 'km').trim();
}

function locTime(raw: string, lang: LanguageCode): string {
  if (lang === 'en') return raw;
  const map: Record<LanguageCode, { am: string; pm: string; to: string }> = {
    en: { am: 'AM', pm: 'PM', to: 'to' },
    hi: { am: 'बजे (सुबह)', pm: 'बजे (शाम/दोपहर)', to: 'से' },
    bn: { am: 'টা (সকাল)', pm: 'টা (বিকাল)', to: 'থেকে' },
    or: { am: 'ଟା (ସକାଳ)', pm: 'ଟା (ଅପରାହ୍ଣ)', to: 'ରୁ' },
    ta: { am: 'மணி (காலை)', pm: 'மணி (மாலை)', to: 'முதல்' },
    te: { am: 'గంటలు (ఉదయం)', pm: 'గంటలు (సాయంత్రం)', to: 'నుండి' },
    mr: { am: 'वाजता (सकाळ)', pm: 'वाजता (सायंकाळ)', to: 'ते' },
  };
  const m = map[lang];
  return raw
    .replace(/\bto\b/gi, m.to)
    .replace(/-/g, ` ${m.to} `)
    .replace(/\bAM\b/gi, m.am)
    .replace(/\bPM\b/gi, m.pm)
    .replace(/\s+/g, ' ')
    .trim();
}

export interface ConversationStringSet {
  tagline: string;
  welcomePrompt: string;
  welcomeExamples: string[];
  whatNext: string;
  emergencyImmediateSpeak: string;
  emergencyCall112: string;
  emergencyCall108: string;
  emergencyBackToAssistant: string;
  symptomConfirm: (symptomTitle: string) => string;
  symptomSafeGuidance: (
    symptomTitle: string,
    summary: string,
    steps: string,
    whenToSeek: string
  ) => string;
  symptomAskAgain: string;
  doctorAskSpecialty: string;
  doctorConfirmSpecialty: (specialtyLabel: string) => string;
  doctorConfirmSpecialtyAndArea: (specialtyLabel: string, area: string) => string;
  doctorAskArea: (specialtyLabel: string) => string;
  doctorConfirmArea: (specialtyLabel: string, area: string) => string;
  doctorAskAreaAgain: string;
  doctorSearchingArea: (area: string) => string;
  doctorFoundListIntro: (count: number, specialtyLabel: string) => string;
  doctorLineItem: (index: number, doc: DoctorOption) => string;
  doctorAskDetails: string;
  doctorDetailsReadout: (doc: DoctorOption, lang: LanguageCode) => string;
  doctorFollowUpClinic: (doc: DoctorOption) => string;
  doctorFollowUpFee: (doc: DoctorOption) => string;
  doctorFollowUpDistance: (doc: DoctorOption) => string;
  doctorFollowUpTiming: (doc: DoctorOption) => string;
  doctorFollowUpAddress: (doc: DoctorOption) => string;
  doctorAskBook: string;
  doctorBookingSuccess: (doc: DoctorOption) => string;
  doctorWhichOneUnclear: string;
  reminderAskMedicine: string;
  reminderConfirmMedicine: (medName: string) => string;
  reminderAskTime: (medName: string) => string;
  reminderInvalidTime: string;
  reminderReadBack: (medName: string, displayTime: string) => string;
  reminderSavedSuccess: string;
  reminderCancelledAskAgain: string;
  medicineCheckConfirm: string;
  reportExplainConfirm: string;
  reportExplainSummaryPrefix: string;
  reportExplainSummarySuffix: string;
  womensConfirmStart: string;
  womensAskLastPeriod: string;
  womensInvalidDate: string;
  womensConfirmLastPeriod: (displayDate: string) => string;
  womensAskCycleLength: string;
  womensInvalidCycleLength: string;
  womensConfirmCycleLength: (days: number) => string;
  womensEstimateResult: (nextPeriodDisplay: string) => string;
  followUpDeclinedNext: string;
  labels: {
    doctorPrefix: string;
    clinic: string;
    area: string;
    address: string;
    distance: string;
    fee: string;
    available: string;
    detailsBtn: string;
    bookBtn: string;
    bookedBadge: string;
    remindersDrawerTitle: string;
    medicinesDrawerTitle: string;
    bookedDrawerTitle: string;
    clearContextBtn: string;
    activeTaskLabel: string;
    backupCardsHeading: string;
    lastPeriodShort: string;
    cycleLengthShort: string;
    nextPeriodShort: string;
  };
}

export const CONVERSATION_STRINGS: Record<LanguageCode, ConversationStringSet> = {
  en: {
    tagline: 'Speak. We Care.',
    welcomePrompt:
      'Welcome to Swasthya Saathi AI. Please tell me your health concern or what you would like me to do.',
    welcomeExamples: [
      'I have a headache',
      'I need a cardiologist',
      'Add medicine reminder',
      'Explain my report',
      'I want to track my period',
    ],
    whatNext: 'What would you like to do next?',
    emergencyImmediateSpeak: 'Call 112 or 108 now.',
    emergencyCall112: 'CALL 112',
    emergencyCall108: 'CALL 108',
    emergencyBackToAssistant: 'Return to Voice Assistant',
    symptomConfirm: (symptomTitle) =>
      `I understood that you are asking about ${symptomTitle}. Would you like general guidance for this?`,
    symptomSafeGuidance: (symptomTitle, summary, steps, whenToSeek) =>
      `General guidance for ${symptomTitle}: ${summary} ${steps} ${whenToSeek} This information is for general guidance only. Please consult a doctor.`,
    symptomAskAgain: 'Alright. Please tell me your symptom or what you would like to do.',
    doctorAskSpecialty:
      'Which specialist are you looking for? For example, orthopedic, cardiologist, dermatologist, eye specialist, dentist, pediatrician, or general physician.',
    doctorConfirmSpecialty: (specialtyLabel) =>
      `I understood that you are looking for a ${specialtyLabel}. Is that correct?`,
    doctorConfirmSpecialtyAndArea: (specialtyLabel, area) =>
      `I understood that you are looking for a ${specialtyLabel} near ${area}. Would you like me to search now?`,
    doctorAskArea: (specialtyLabel) =>
      `Which area are you looking in for a ${specialtyLabel}?`,
    doctorConfirmArea: (specialtyLabel, area) =>
      `I understood that you are looking for a ${specialtyLabel} near ${area}. Would you like me to search now?`,
    doctorAskAreaAgain: 'Okay, please tell me which area you would like to search in.',
    doctorSearchingArea: (area) => `Here are doctors near ${area}.`,
    doctorFoundListIntro: (count, specialtyLabel) =>
      `I found ${count} ${specialtyLabel} options:`,
    doctorLineItem: (index, doc) =>
      `Doctor ${index}: ${doc.name}, ${doc.clinic}, ${doc.distance}, ${doc.fee}.`,
    doctorAskDetails: 'Would you like details about one of these doctors?',
    doctorDetailsReadout: (doc, lang) =>
      `${doc.name}. Specialty: ${doc.specialtyLabels[lang]}. Clinic: ${doc.clinic}. Area: ${doc.area}. Address: ${doc.address}. Distance: ${doc.distance}. Fee: ${doc.fee}. Available: ${doc.timings}. This information is for general guidance only. Please consult a doctor.`,
    doctorFollowUpClinic: (doc) => `${doc.name} is at ${doc.clinic} in ${doc.area}.`,
    doctorFollowUpFee: (doc) => `The consultation fee for ${doc.name} is ${doc.fee}.`,
    doctorFollowUpDistance: (doc) => `${doc.clinic} is ${doc.distance} away in ${doc.area}.`,
    doctorFollowUpTiming: (doc) => `${doc.name} is available from ${doc.timings}.`,
    doctorFollowUpAddress: (doc) => `The clinic address is ${doc.address} (${doc.clinic}).`,
    doctorAskBook: 'Would you like to book this doctor?',
    doctorBookingSuccess: (doc) =>
      `Demo appointment booked successfully with ${doc.name} at ${doc.clinic}. What would you like me to do next?`,
    doctorWhichOneUnclear:
      'Please tell me which doctor you want, such as Doctor 1, Doctor 2, or Doctor 3.',
    reminderAskMedicine: 'What medicine would you like to remember?',
    reminderConfirmMedicine: (medName) =>
      `I heard the medicine is ${medName}. Is that correct?`,
    reminderAskTime: (medName) => `What time should I remind you to take ${medName}?`,
    reminderInvalidTime:
      'Please say a time such as Tomorrow at 10 AM, Tomorrow morning, Today 8 PM, or Tonight 9 PM.',
    reminderReadBack: (medName, displayTime) =>
      `I heard: Medicine: ${medName}, Time: ${displayTime}. Is this correct?`,
    reminderSavedSuccess: 'Reminder saved successfully. What would you like to do next?',
    reminderCancelledAskAgain: 'Okay, what medicine would you like to remember?',
    medicineCheckConfirm:
      'I understood that you want to check your medicine schedule. Should I read your medicines now?',
    reportExplainConfirm:
      'I understood that you want me to explain your sample lab report. Would you like me to explain each value now?',
    reportExplainSummaryPrefix: 'Here is your sample report overview:',
    reportExplainSummarySuffix:
      'This information is for educational purposes only. Please consult a doctor.',
    womensConfirmStart:
      "I understood that you want to use Women's Health period tracking. Would you like to continue?",
    womensAskLastPeriod: 'What was the first day of your last period?',
    womensInvalidDate:
      'Please say the date clearly, for example 15 November, 10 days ago, or yesterday.',
    womensConfirmLastPeriod: (displayDate) =>
      `I heard the first day of your last period was ${displayDate}. Is that correct?`,
    womensAskCycleLength: 'What is your cycle length in days? For example, 28 days.',
    womensInvalidCycleLength: 'Please tell me your cycle length in days, between 18 and 60 days.',
    womensConfirmCycleLength: (days) =>
      `I heard your cycle length is ${days} days. Is that correct?`,
    womensEstimateResult: (nextPeriodDisplay) =>
      `Your estimated next period is around ${nextPeriodDisplay}. This is an estimate only. Do not use this for contraception.`,
    followUpDeclinedNext: 'Alright. What would you like me to do next?',
    labels: {
      doctorPrefix: 'Doctor',
      clinic: 'Clinic',
      area: 'Area',
      address: 'Address',
      distance: 'Distance',
      fee: 'Fee',
      available: 'Available',
      detailsBtn: 'Details',
      bookBtn: 'Book Demo Appointment',
      bookedBadge: 'Demo Booked',
      remindersDrawerTitle: 'Active Reminders',
      medicinesDrawerTitle: 'Today’s Medicines',
      bookedDrawerTitle: 'Demo Appointments',
      clearContextBtn: 'New Topic',
      activeTaskLabel: 'Current Topic',
      backupCardsHeading: 'Quick Tap Backup Options',
      lastPeriodShort: 'Last Period',
      cycleLengthShort: 'Cycle Length',
      nextPeriodShort: 'Estimated Next Period',
    },
  },

  hi: {
    tagline: 'बोलिए। हम परवाह करते हैं।',
    welcomePrompt:
      'स्वास्थ्य साथी AI में आपका स्वागत है। कृपया अपनी स्वास्थ्य चिंता बताएँ या बताएँ कि आप मुझसे क्या करवाना चाहते हैं।',
    welcomeExamples: [
      'मुझे सिर दर्द है',
      'मुझे कार्डियोलॉजिस्ट चाहिए',
      'दवा का रिमाइंडर जोड़ें',
      'मेरी रिपोर्ट समझाएँ',
      'पीरियड ट्रैक करना है',
    ],
    whatNext: 'आप आगे क्या करना चाहेंगे?',
    emergencyImmediateSpeak: 'अभी 112 या 108 पर कॉल करें।',
    emergencyCall112: '112 पर कॉल करें',
    emergencyCall108: '108 पर कॉल करें',
    emergencyBackToAssistant: 'वॉइस असिस्टेंट पर लौटें',
    symptomConfirm: (symptomTitle) =>
      `मैंने समझा कि आप ${symptomTitle} के बारे में पूछ रहे हैं। क्या आप इसके लिए सामान्य मार्गदर्शन चाहते हैं?`,
    symptomSafeGuidance: (symptomTitle, summary, steps, whenToSeek) =>
      `${symptomTitle} के लिए सामान्य मार्गदर्शन: ${summary} ${steps} ${whenToSeek} यह जानकारी केवल सामान्य मार्गदर्शन के लिए है। कृपया डॉक्टर से सलाह लें।`,
    symptomAskAgain: 'ठीक है। कृपया अपना लक्षण या अपनी जरूरत दोबारा बताएँ।',
    doctorAskSpecialty:
      'आपको किस विशेषज्ञ डॉक्टर की जरूरत है? जैसे हड्डी रोग (ऑर्थोपेडिक), हृदय रोग, त्वचा विशेषज्ञ, नेत्र रोग, दंत चिकित्सक, महिला या बाल रोग विशेषज्ञ।',
    doctorConfirmSpecialty: (specialtyLabel) =>
      `मैंने समझा कि आपको ${specialtyLabel} की तलाश है। क्या यह सही है?`,
    doctorConfirmSpecialtyAndArea: (specialtyLabel, area) =>
      `मैंने समझा कि आप ${area} के पास ${specialtyLabel} खोज रहे हैं। क्या मैं अभी खोजूँ?`,
    doctorAskArea: (specialtyLabel) =>
      `${specialtyLabel} के लिए आप किस क्षेत्र में देख रहे हैं?`,
    doctorConfirmArea: (specialtyLabel, area) =>
      `मैंने समझा कि आप ${area} के पास ${specialtyLabel} खोज रहे हैं। क्या मैं अभी खोजूँ?`,
    doctorAskAreaAgain: 'ठीक है, कृपया बताएँ कि आप किस क्षेत्र में खोजना चाहते हैं।',
    doctorSearchingArea: (area) => `${area} के पास उपलब्ध डॉक्टर ये हैं।`,
    doctorFoundListIntro: (count, specialtyLabel) =>
      `मुझे ${count} ${specialtyLabel} मिले हैं:`,
    doctorLineItem: (index, doc) =>
      `डॉक्टर ${index}: ${doc.name}, ${doc.clinic}, दूरी: ${locDist(doc.distance, 'hi')}, परामर्श शुल्क: ${doc.fee}।`,
    doctorAskDetails: 'क्या आप इनमें से किसी डॉक्टर की पूरी जानकारी चाहते हैं?',
    doctorDetailsReadout: (doc, lang) =>
      `${doc.name}। विशेषज्ञता: ${doc.specialtyLabels[lang]}। क्लिनिक: ${doc.clinic}। क्षेत्र: ${doc.area}। पता: ${doc.address}। दूरी: ${locDist(doc.distance, lang)}। परामर्श शुल्क: ${doc.fee}। समय: ${locTime(doc.timings, lang)}। यह जानकारी केवल सामान्य मार्गदर्शन के लिए है। कृपया डॉक्टर से परामर्श लें।`,
    doctorFollowUpClinic: (doc) => `${doc.name} का क्लिनिक ${doc.clinic}, ${doc.area} में है।`,
    doctorFollowUpFee: (doc) => `${doc.name} का परामर्श शुल्क ${doc.fee} है।`,
    doctorFollowUpDistance: (doc) => `${doc.clinic} यहाँ से ${locDist(doc.distance, 'hi')} दूर है।`,
    doctorFollowUpTiming: (doc) => `${doc.name} ${locTime(doc.timings, 'hi')} के बीच उपलब्ध हैं।`,
    doctorFollowUpAddress: (doc) => `क्लिनिक का पता है: ${doc.address} (${doc.clinic})।`,
    doctorAskBook: 'क्या आप इस डॉक्टर की डेमो अपॉइंटमेंट बुक करना चाहेंगे?',
    doctorBookingSuccess: (doc) =>
      `${doc.name} (${doc.clinic}) के साथ डेमो अपॉइंटमेंट सफलतापूर्वक बुक हो गई है। आप आगे क्या करना चाहेंगे?`,
    doctorWhichOneUnclear:
      'कृपया बताएँ कि आप कौन से डॉक्टर चाहते हैं, जैसे डॉक्टर 1, डॉक्टर 2 या डॉक्टर 3।',
    reminderAskMedicine: 'आप किस दवा के लिए रिमाइंडर याद रखना चाहते हैं?',
    reminderConfirmMedicine: (medName) =>
      `मैंने दवा का नाम ${medName} सुना। क्या यह सही है?`,
    reminderAskTime: (medName) => `मुझे ${medName} के लिए किस समय याद दिलाना चाहिए?`,
    reminderInvalidTime:
      'कृपया समय बताएँ, जैसे कल सुबह 10 बजे, आज रात 9 बजे, या 5 मिनट में।',
    reminderReadBack: (medName, displayTime) =>
      `मैंने सुना: दवा: ${medName}, समय: ${displayTime}। क्या यह सही है?`,
    reminderSavedSuccess: 'रिमाइंडर सफलतापूर्वक सेव हो गया है। आप आगे क्या करना चाहेंगे?',
    reminderCancelledAskAgain: 'ठीक है, आप किस दवा के लिए रिमाइंडर लगाना चाहते हैं?',
    medicineCheckConfirm:
      'मैंने समझा कि आप अपनी दवाइयों का समय देखना चाहते हैं। क्या मैं आपकी दवाइयाँ पढ़कर सुनाऊँ?',
    reportExplainConfirm:
      'मैंने समझा कि आप अपनी नमूना लैब रिपोर्ट समझना चाहते हैं। क्या मैं अभी हर मान समझाऊँ?',
    reportExplainSummaryPrefix: 'आपकी नमूना रिपोर्ट का विवरण इस प्रकार है:',
    reportExplainSummarySuffix:
      'यह जानकारी केवल शैक्षिक उद्देश्य के लिए है। कृपया डॉक्टर से परामर्श लें।',
    womensConfirmStart:
      'मैंने समझा कि आप महिला स्वास्थ्य पीरियड ट्रैकिंग का उपयोग करना चाहती हैं। क्या हम आगे बढ़ें?',
    womensAskLastPeriod: 'आपके पिछले पीरियड का पहला दिन क्या था?',
    womensInvalidDate:
      'कृपया तारीख स्पष्ट बताएँ, जैसे 15 नवंबर, 10 दिन पहले, या कल।',
    womensConfirmLastPeriod: (displayDate) =>
      `मैंने सुना कि आपके पिछले पीरियड का पहला दिन ${displayDate} था। क्या यह सही है?`,
    womensAskCycleLength: 'आपकी साइकिल की अवधि कितने दिनों की है? जैसे 28 दिन।',
    womensInvalidCycleLength: 'कृपया 18 से 60 दिनों के बीच अपनी साइकिल की अवधि बताएं।',
    womensConfirmCycleLength: (days) =>
      `मैंने सुना कि आपकी साइकिल ${days} दिनों की है। क्या यह सही है?`,
    womensEstimateResult: (nextPeriodDisplay) =>
      `आपका अनुमानित अगला पीरियड लगभग ${nextPeriodDisplay} को आ सकता है। यह केवल एक अनुमान है। गर्भनिरोधक के लिए इसका उपयोग न करें।`,
    followUpDeclinedNext: 'ठीक है। आप आगे क्या करना चाहेंगे?',
    labels: {
      doctorPrefix: 'डॉक्टर',
      clinic: 'क्लिनिक',
      area: 'क्षेत्र',
      address: 'पता',
      distance: 'दूरी',
      fee: 'परामर्श शुल्क',
      available: 'समय',
      detailsBtn: 'विवरण',
      bookBtn: 'डेमो बुक करें',
      bookedBadge: 'डेमो बुक किया गया',
      remindersDrawerTitle: 'सक्रिय रिमाइंडर',
      medicinesDrawerTitle: 'आज की दवाइयाँ',
      bookedDrawerTitle: 'डेमो अपॉइंटमेंट्स',
      clearContextBtn: 'नया विषय',
      activeTaskLabel: 'वर्तमान विषय',
      backupCardsHeading: 'त्वरित विकल्प (बैकअप)',
      lastPeriodShort: 'पिछला पीरियड',
      cycleLengthShort: 'साइकिल अवधि',
      nextPeriodShort: 'अनुमानित अगला पीरियड',
    },
  },

  bn: {
    tagline: 'বলুন। আমরা যত্ন নিই।',
    welcomePrompt:
      'স্বাস্থ্য সাথী AI-তে স্বাগতম। অনুগ্রহ করে আপনার স্বাস্থ্য সমস্যা বা আপনি কী করতে চান তা বলুন।',
    welcomeExamples: [
      'আমার মাথা ব্যথা করছে',
      'আমার কার্ডিওলজিস্ট দরকার',
      'ওষুধের রিমাইন্ডার যোগ করুন',
      'আমার রিপোর্ট বোঝান',
      'পিরিয়ড ট্র্যাক করতে চাই',
    ],
    whatNext: 'আপনি এরপর কী করতে চান?',
    emergencyImmediateSpeak: 'এখনই 112 বা 108 নম্বরে কল করুন।',
    emergencyCall112: '112 কল করুন',
    emergencyCall108: '108 কল করুন',
    emergencyBackToAssistant: 'ভয়েস অ্যাসিস্ট্যান্টে ফিরুন',
    symptomConfirm: (symptomTitle) =>
      `আমি বুঝেছি আপনি ${symptomTitle} সম্পর্কে জানতে চাইছেন। আমি কি সাধারণ পরামর্শ দেব?`,
    symptomSafeGuidance: (symptomTitle, summary, steps, whenToSeek) =>
      `${symptomTitle}-এর জন্য সাধারণ নির্দেশনা: ${summary} ${steps} ${whenToSeek} এই তথ্য কেবল সাধারণ নির্দেশনার জন্য। অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।`,
    symptomAskAgain: 'ঠিক আছে। অনুগ্রহ করে আপনার সমস্যা বা প্রয়োজন আবার বলুন।',
    doctorAskSpecialty:
      'আপনি কোন বিশেষজ্ঞ ডাক্তার খুঁজছেন? যেমন অর্থোপেডিক (হাড়ের ডাক্তার), হৃদরোগ, ত্বক, চোখ, দাঁত, শিশু বা সাধারণ চিকিৎসক।',
    doctorConfirmSpecialty: (specialtyLabel) =>
      `আমি বুঝেছি আপনি ${specialtyLabel} খুঁজছেন। এটি কি ঠিক?`,
    doctorConfirmSpecialtyAndArea: (specialtyLabel, area) =>
      `আমি বুঝেছি আপনি ${area}-এর কাছে ${specialtyLabel} খুঁজছেন। এখন কি খুঁজব?`,
    doctorAskArea: (specialtyLabel) => `${specialtyLabel}-এর জন্য আপনি কোন এলাকায় খুঁজছেন?`,
    doctorConfirmArea: (specialtyLabel, area) =>
      `আমি বুঝেছি আপনি ${area}-এর কাছে ${specialtyLabel} খুঁজছেন। এখন কি খুঁজব?`,
    doctorAskAreaAgain: 'ঠিক আছে, অনুগ্রহ করে এলাকার নাম বলুন।',
    doctorSearchingArea: (area) => `${area}-এর কাছে ডাক্তারদের তালিকা:`,
    doctorFoundListIntro: (count, specialtyLabel) => `আমি ${count} জন ${specialtyLabel} পেয়েছি:`,
    doctorLineItem: (index, doc) =>
      `ডাক্তার ${index}: ${doc.name}, ${doc.clinic}, দূরত্ব: ${locDist(doc.distance, 'bn')}, ফি: ${doc.fee}।`,
    doctorAskDetails: 'আপনি কি এদের মধ্যে কোনো ডাক্তারের বিস্তারিত জানতে চান?',
    doctorDetailsReadout: (doc, lang) =>
      `${doc.name}। বিভাগ: ${doc.specialtyLabels[lang]}। ক্লিনিক: ${doc.clinic}। এলাকা: ${doc.area}। ঠিকানা: ${doc.address}। দূরত্ব: ${locDist(doc.distance, lang)}। ফি: ${doc.fee}। সময়: ${locTime(doc.timings, lang)}। এই তথ্য কেবল সাধারণ নির্দেশনার জন্য। অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।`,
    doctorFollowUpClinic: (doc) => `${doc.name}-এর ক্লিনিক ${doc.clinic}, ${doc.area}-এ।`,
    doctorFollowUpFee: (doc) => `${doc.name}-এর ফি ${doc.fee}।`,
    doctorFollowUpDistance: (doc) => `${doc.clinic} এখান থেকে ${locDist(doc.distance, 'bn')} দূরে।`,
    doctorFollowUpTiming: (doc) => `${doc.name} ${locTime(doc.timings, 'bn')} পর্যন্ত বসেন।`,
    doctorFollowUpAddress: (doc) => `ঠিকানা: ${doc.address} (${doc.clinic})।`,
    doctorAskBook: 'আপনি কি এই ডাক্তারকে বুক করতে চান?',
    doctorBookingSuccess: (doc) =>
      `${doc.name} (${doc.clinic})-এর সাথে ডেমো অ্যাপয়েন্টমেন্ট সফলভাবে বুক হয়েছে। এরপর কী করতে চান?`,
    doctorWhichOneUnclear: 'অনুগ্রহ করে ডাক্তার 1, ডাক্তার 2 বা ডাক্তার 3 বলুন।',
    reminderAskMedicine: 'আপনি কোন ওষুধের কথা মনে রাখতে চান?',
    reminderConfirmMedicine: (medName) => `আমি শুনেছি ওষুধটি ${medName}। এটি কি ঠিক?`,
    reminderAskTime: (medName) => `${medName}-এর জন্য কখন মনে করিয়ে দেব?`,
    reminderInvalidTime: 'আগামীকাল সকাল 10টা বা আজ রাত 9টার মতো সময় বলুন।',
    reminderReadBack: (medName, displayTime) =>
      `আমি শুনেছি: ওষুধ: ${medName}, সময়: ${displayTime}। এটি কি ঠিক আছে?`,
    reminderSavedSuccess: 'রিমাইন্ডার সফলভাবে সংরক্ষণ করা হয়েছে। এরপর কী করতে চান?',
    reminderCancelledAskAgain: 'ঠিক আছে, কোন ওষুধ মনে রাখতে চান?',
    medicineCheckConfirm: 'আমি কি আপনার ওষুধের তালিকা পড়ে শোনাব?',
    reportExplainConfirm: 'আমি বুঝেছি আপনি আপনার রিপোর্ট বুঝতে চান। এখন কি মানগুলো ব্যাখ্যা করব?',
    reportExplainSummaryPrefix: 'আপনার নমুনা রিপোর্টের বিবরণ:',
    reportExplainSummarySuffix: 'এই তথ্য কেবল শিক্ষামূলক উদ্দেশ্যে। অনুগ্রহ করে ডাক্তারের পরামর্শ নিন।',
    womensConfirmStart: 'আপনি কি নারী স্বাস্থ্য পিরিয়ড ট্র্যাকিং শুরু করতে চান?',
    womensAskLastPeriod: 'আপনার শেষ পিরিয়ডের প্রথম দিন কবে ছিল?',
    womensInvalidDate: 'অনুগ্রহ করে তারিখ স্পষ্টভাবে বলুন, যেমন 15 নভেম্বর বা 10 দিন আগে।',
    womensConfirmLastPeriod: (displayDate) => `আমি শুনেছি তারিখটি ${displayDate}। এটি কি ঠিক?`,
    womensAskCycleLength: 'আপনার সাইকেল কত দিনের? যেমন 28 দিন।',
    womensInvalidCycleLength: '১৮ থেকে ৬০ দিনের মধ্যে সংখ্যা বলুন।',
    womensConfirmCycleLength: (days) => `আপনার সাইকেল ${days} দিনের। এটি কি ঠিক?`,
    womensEstimateResult: (nextPeriodDisplay) =>
      `আপনার সম্ভাব্য পরবর্তী পিরিয়ড ${nextPeriodDisplay}। এটি কেবল একটি অনুমান মাত্র। গর্ভনিরোধের জন্য এটি ব্যবহার করবেন না।`,
    followUpDeclinedNext: 'ঠিক আছে। আপনি এরপর কী করতে চান?',
    labels: {
      doctorPrefix: 'ডাক্তার',
      clinic: 'ক্লিনিক',
      area: 'এলাকা',
      address: 'ঠিকানা',
      distance: 'দূরত্ব',
      fee: 'ফি',
      available: 'সময়',
      detailsBtn: 'বিস্তারিত',
      bookBtn: 'ডেমো বুক করুন',
      bookedBadge: 'ডেমো বুক হয়েছে',
      remindersDrawerTitle: 'সক্রিয় রিমাইন্ডার',
      medicinesDrawerTitle: 'আজকের ওষুধ',
      bookedDrawerTitle: 'ডেমো অ্যাপয়েন্টমেন্ট',
      clearContextBtn: 'নতুন বিষয়',
      activeTaskLabel: 'বর্তমান বিষয়',
      backupCardsHeading: 'দ্রুত বিকল্প (ব্যাকআপ)',
      lastPeriodShort: 'শেষ পিরিয়ড',
      cycleLengthShort: 'সাইকেল দৈর্ঘ্য',
      nextPeriodShort: 'সম্ভাব্য পরবর্তী পিরিয়ড',
    },
  },

  or: {
    tagline: 'କୁହନ୍ତୁ। ଆମେ ଯତ୍ନ ନେଉ।',
    welcomePrompt:
      'ସ୍ୱାସ୍ଥ୍ୟ ସାଥୀ AI କୁ ସ୍ୱାଗତ। ଦୟାକରି ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ସମସ୍ୟା କିମ୍ବା ଆପଣ କଣ କରିବାକୁ ଚାହାଁନ୍ତି କୁହନ୍ତୁ।',
    welcomeExamples: [
      'ମୋ ମୁଣ୍ଡ ବିନ୍ଧୁଛି',
      'ମୋତେ ହୃଦରୋଗ ଡାକ୍ତର ଦରକାର',
      'ଔଷଧ ରିମାଇଣ୍ଡର ଯୋଗ କରନ୍ତୁ',
      'ମୋ ରିପୋର୍ଟ ବୁଝାନ୍ତୁ',
      'ପିରିୟଡ୍ ଟ୍ରାକ୍ କରିବାକୁ ଚାହୁଁଛି',
    ],
    whatNext: 'ଆପଣ ପରବର୍ତ୍ତୀ ସମୟରେ କଣ କରିବାକୁ ଚାହାଁନ୍ତି?',
    emergencyImmediateSpeak: 'ଏବେ 112 କିମ୍ବା 108 କୁ କଲ୍ କରନ୍ତୁ।',
    emergencyCall112: '112 କଲ୍ କରନ୍ତୁ',
    emergencyCall108: '108 କଲ୍ କରନ୍ତୁ',
    emergencyBackToAssistant: 'ଭଏସ୍ ଆସିଷ୍ଟାଣ୍ଟକୁ ଫେରନ୍ତୁ',
    symptomConfirm: (symptomTitle) =>
      `ମୁଁ ବୁଝିଲି ଆପଣ ${symptomTitle} ବିଷୟରେ ପଚାରୁଛନ୍ତି। ମୁଁ ସାଧାରଣ ପରାମର୍ଶ ଦେବି କି?`,
    symptomSafeGuidance: (symptomTitle, summary, steps, whenToSeek) =>
      `${symptomTitle} ପାଇଁ ସାଧାରଣ ସୂଚନା: ${summary} ${steps} ${whenToSeek} ଏହା କେବଳ ସାଧାରଣ ସୂଚନା। ଦୟାକରି ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।`,
    symptomAskAgain: 'ଠିକ୍ ଅଛି। ଦୟାକରି ଆପଣଙ୍କ ସମସ୍ୟା ପୁଣି କୁହନ୍ତୁ।',
    doctorAskSpecialty:
      'ଆପଣ କେଉଁ ବିଶେଷଜ୍ଞ ଡାକ୍ତର ଖୋଜୁଛନ୍ତି? ଯେପରିକି ଅସ୍ଥିରୋଗ, ହୃଦରୋଗ, ଚର୍ମ, ଚକ୍ଷୁ, ଦନ୍ତ, ଶିଶୁ କିମ୍ବା ସାଧାରଣ ଚିକିତ୍ସକ।',
    doctorConfirmSpecialty: (specialtyLabel) =>
      `ମୁଁ ବୁଝିଲି ଆପଣ ${specialtyLabel} ଖୋଜୁଛନ୍ତି। ଏହା ଠିକ୍ କି?`,
    doctorConfirmSpecialtyAndArea: (specialtyLabel, area) =>
      `ମୁଁ ବୁଝିଲି ଆପଣ ${area} ନିକଟରେ ${specialtyLabel} ଖୋଜୁଛନ୍ତି। ଏବେ ଖୋଜିବି କି?`,
    doctorAskArea: (specialtyLabel) => `${specialtyLabel} ପାଇଁ ଆପଣ କେଉଁ ଅଞ୍ଚଳରେ ଖୋଜୁଛନ୍ତି?`,
    doctorConfirmArea: (specialtyLabel, area) =>
      `ମୁଁ ବୁଝିଲି ଆପଣ ${area} ନିକଟରେ ${specialtyLabel} ଖୋଜୁଛନ୍ତି। ଏବେ ଖୋଜିବି କି?`,
    doctorAskAreaAgain: 'ଠିକ୍ ଅଛି, ଦୟାକରି ଅଞ୍ଚଳର ନାମ କୁହନ୍ତୁ।',
    doctorSearchingArea: (area) => `${area} ନିକଟରେ ଡାକ୍ତରମାନେ:`,
    doctorFoundListIntro: (count, specialtyLabel) => `ମୁଁ ${count} ଜଣ ${specialtyLabel} ପାଇଲି:`,
    doctorLineItem: (index, doc) =>
      `ଡାକ୍ତର ${index}: ${doc.name}, ${doc.clinic}, ଦୂରତା: ${locDist(doc.distance, 'or')}, ଫି: ${doc.fee}।`,
    doctorAskDetails: 'ଆପଣ ଏହି ଡାକ୍ତରମାନଙ୍କ ମଧ୍ୟରୁ ଜଣଙ୍କ ବିଷୟରେ ବିବରଣୀ ଜାଣିବାକୁ ଚାହାଁନ୍ତି କି?',
    doctorDetailsReadout: (doc, lang) =>
      `${doc.name}। ବିଭାଗ: ${doc.specialtyLabels[lang]}। କ୍ଲିନିକ୍: ${doc.clinic}। ଅଞ୍ଚଳ: ${doc.area}। ଠିକଣା: ${doc.address}। ଦୂରତା: ${locDist(doc.distance, lang)}। ଫି: ${doc.fee}। ସମୟ: ${locTime(doc.timings, lang)}। ଏହା କେବଳ ସାଧାରଣ ସୂଚନା। ଦୟାକରି ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।`,
    doctorFollowUpClinic: (doc) => `${doc.name} ଙ୍କ କ୍ଲିନିକ୍ ${doc.clinic}, ${doc.area} ରେ ଅଛି।`,
    doctorFollowUpFee: (doc) => `${doc.name} ଙ୍କ ଫି ${doc.fee} ଅଟେ।`,
    doctorFollowUpDistance: (doc) => `${doc.clinic} ଏଠାରୁ ${locDist(doc.distance, 'or')} ଦୂରରେ ଅଛି।`,
    doctorFollowUpTiming: (doc) => `${doc.name} ${locTime(doc.timings, 'or')} ମଧ୍ୟରେ ଉପଲବ୍ଧ ଅଛନ୍ତି।`,
    doctorFollowUpAddress: (doc) => `ଠିକଣା: ${doc.address} (${doc.clinic})।`,
    doctorAskBook: 'ଆପଣ ଏହି ଡାକ୍ତରଙ୍କୁ ବୁକ୍ କରିବାକୁ ଚାହାଁନ୍ତି କି?',
    doctorBookingSuccess: (doc) =>
      `${doc.name} (${doc.clinic}) ଙ୍କ ସହିତ ଡେମୋ ଆପଏଣ୍ଟମେଣ୍ଟ ବୁକ୍ ହୋଇଛି। ଆପଣ ଆଗକୁ କଣ କରିବାକୁ ଚାହାଁନ୍ତି?`,
    doctorWhichOneUnclear: 'ଦୟାକରି ଡାକ୍ତର 1, ଡାକ୍ତର 2 କିମ୍ବା ଡାକ୍ତର 3 କୁହନ୍ତୁ।',
    reminderAskMedicine: 'ଆପଣ କେଉଁ ଔଷଧ ମନେ ରଖିବାକୁ ଚାହାଁନ୍ତି?',
    reminderConfirmMedicine: (medName) => `ମୁଁ ଶୁଣିଲି ଔଷଧଟି ${medName}। ଏହା ଠିକ୍ କି?`,
    reminderAskTime: (medName) => `${medName} ପାଇଁ କେତେବେଳେ ମନେ ପକାଇବି?`,
    reminderInvalidTime: 'ଆସନ୍ତାକାଲି ସକାଳ 10 ଟା କିମ୍ବା ଆଜି ରାତି 9 ଟା ଭଳି ସମୟ କୁହନ୍ତୁ।',
    reminderReadBack: (medName, displayTime) =>
      `ମୁଁ ଶୁଣିଲି: ଔଷଧ: ${medName}, ସମୟ: ${displayTime}। ଏହା ଠିକ୍ ଅଛି କି?`,
    reminderSavedSuccess: 'ରିମାଇଣ୍ଡର ସେଭ୍ ହୋଇଛି। ଆପଣ ଆଗକୁ କଣ କରିବାକୁ ଚାହାଁନ୍ତି?',
    reminderCancelledAskAgain: 'ଠିକ୍ ଅଛି, କେଉଁ ଔଷଧ ମନେ ରଖିବାକୁ ଚାହାଁନ୍ତି?',
    medicineCheckConfirm: 'ମୁଁ ଆପଣଙ୍କ ଔଷଧ ତାଲିକା ପଢ଼ି ଶୁଣାଇବି କି?',
    reportExplainConfirm: 'ମୁଁ ବୁଝିଲି ଆପଣ ନମୁନା ରିପୋର୍ଟ ବୁଝିବାକୁ ଚାହାଁନ୍ତି। ଏବେ ବୁଝାଇବି କି?',
    reportExplainSummaryPrefix: 'ଆପଣଙ୍କ ନମୁନା ରିପୋର୍ଟ ସୂଚନା:',
    reportExplainSummarySuffix: 'ଏହା କେବଳ ଶିକ୍ଷାମୂଳକ ଉଦ୍ଦେଶ୍ୟ ପାଇଁ। ଦୟାକରି ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।',
    womensConfirmStart: 'ଆପଣ ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ ପିରିୟଡ୍ ଟ୍ରାକିଂ ଜାରି ରଖିବାକୁ ଚାହାଁନ୍ତି କି?',
    womensAskLastPeriod: 'ଆପଣଙ୍କ ଶେଷ ପିରିୟଡ୍‌ର ପ୍ରଥମ ଦିନ କେବେ ଥିଲା?',
    womensInvalidDate: 'ଦୟାକରି 15 ନଭେମ୍ବର କିମ୍ବା 10 ଦିନ ପୂର୍ବରୁ ଭଳି ତାରିଖ କୁହନ୍ତୁ।',
    womensConfirmLastPeriod: (displayDate) => `ମୁଁ ଶୁଣିଲି ତାରିଖ ${displayDate}। ଏହା ଠିକ୍ କି?`,
    womensAskCycleLength: 'ଆପଣଙ୍କ ସାଇକେଲ୍ କେତେ ଦିନର? ଯେପରିକି 28 ଦିନ।',
    womensInvalidCycleLength: '୧୮ ରୁ ୬୦ ଦିନ ମଧ୍ୟରେ ସଂଖ୍ୟା କୁହନ୍ତୁ।',
    womensConfirmCycleLength: (days) => `ଆପଣଙ୍କ ସାଇକେଲ୍ ${days} ଦିନର। ଏହା ଠିକ୍ କି?`,
    womensEstimateResult: (nextPeriodDisplay) =>
      `ଆପଣଙ୍କ ପରବର୍ତ୍ତୀ ପିରିୟଡ୍ ପ୍ରାୟ ${nextPeriodDisplay} ରେ ହୋଇପାରେ। ଏହା କେବଳ ଏକ ଆକଳନ। ଗର୍ଭନିରୋଧ ପାଇଁ ଏହା ବ୍ୟବହାର କରନ୍ତୁ ନାହିଁ।`,
    followUpDeclinedNext: 'ଠିକ୍ ଅଛି। ଆପଣ ଆଗକୁ କଣ କରିବାକୁ ଚାହାଁନ୍ତି?',
    labels: {
      doctorPrefix: 'ଡାକ୍ତର',
      clinic: 'କ୍ଲିନିକ୍',
      area: 'ଅଞ୍ଚଳ',
      address: 'ଠିକଣା',
      distance: 'ଦୂରତା',
      fee: 'ଫି',
      available: 'ସମୟ',
      detailsBtn: 'ବିବରଣୀ',
      bookBtn: 'ଡେମୋ ବୁକ୍',
      bookedBadge: 'ଡେମୋ ବୁକ୍ ହୋଇଛି',
      remindersDrawerTitle: 'ସକ୍ରିୟ ରିମାଇଣ୍ଡର',
      medicinesDrawerTitle: 'ଆଜିର ଔଷଧ',
      bookedDrawerTitle: 'ଡେମୋ ଆପଏଣ୍ଟମେଣ୍ଟ',
      clearContextBtn: 'ନୂଆ ବିଷୟ',
      activeTaskLabel: 'ବର୍ତ୍ତମାନ ବିଷୟ',
      backupCardsHeading: 'ତ୍ୱରିତ ବିକଳ୍ପ',
      lastPeriodShort: 'ଶେଷ ପିରିୟଡ୍',
      cycleLengthShort: 'ସାଇକେଲ୍ ଅବଧି',
      nextPeriodShort: 'ଆକଳିତ ପରବର୍ତ୍ତୀ ପିରିୟଡ୍',
    },
  },

  ta: {
    tagline: 'பேசுங்கள். நாங்கள் அக்கறை கொள்கிறோம்.',
    welcomePrompt:
      'ஸ்வஸ்த்ய சாத்தி AI-க்கு வரவேற்கிறோம். உங்கள் உடல்நலக் கவலை அல்லது என்ன செய்ய விரும்புகிறீர்கள் என்பதைச் சொல்லுங்கள்.',
    welcomeExamples: [
      'எனக்கு தலைவலி',
      'எனக்கு இதய மருத்துவர் வேண்டும்',
      'மருந்து நினைவூட்டல் சேர்',
      'என் அறிக்கையை விளக்கு',
      'மாதவிடாய் கண்காணிக்க வேண்டும்',
    ],
    whatNext: 'அடுத்து நீங்கள் என்ன செய்ய விரும்புகிறீர்கள்?',
    emergencyImmediateSpeak: 'இப்போதே 112 அல்லது 108-க்கு அழைக்கவும்.',
    emergencyCall112: '112 அழைக்கவும்',
    emergencyCall108: '108 அழைக்கவும்',
    emergencyBackToAssistant: 'குரல் உதவியாளருக்குத் திரும்பு',
    symptomConfirm: (symptomTitle) =>
      `நீங்கள் ${symptomTitle} பற்றி கேட்பதாகப் புரிந்தேன். பொதுவான வழிகாட்டுதல் தேவையா?`,
    symptomSafeGuidance: (symptomTitle, summary, steps, whenToSeek) =>
      `${symptomTitle} வழிகாட்டுதல்: ${summary} ${steps} ${whenToSeek} இது பொதுவான வழிகாட்டுதல் மட்டுமே. மருத்துவரை அணுகவும்.`,
    symptomAskAgain: 'சரி. உங்கள் உடல்நலக் கவலையை மீண்டும் சொல்லுங்கள்.',
    doctorAskSpecialty:
      'எந்த சிறப்பு மருத்துவரைத் தேடுகிறீர்கள்? உதாரணமாக எலும்பு, இதயம், தோல், கண், பல், குழந்தைகள் அல்லது பொது மருத்துவர்.',
    doctorConfirmSpecialty: (specialtyLabel) =>
      `நீங்கள் ${specialtyLabel} தேடுவதாகப் புரிந்தேன். இது சரியா?`,
    doctorConfirmSpecialtyAndArea: (specialtyLabel, area) =>
      `${area} அருகே ${specialtyLabel} தேடுவதாகப் புரிந்தேன். இப்போது தேடலாமா?`,
    doctorAskArea: (specialtyLabel) => `${specialtyLabel} எந்தப் பகுதியில் தேடுகிறீர்கள்?`,
    doctorConfirmArea: (specialtyLabel, area) =>
      `${area} அருகே ${specialtyLabel} தேடுவதாகப் புரிந்தேன். இப்போது தேடலாமா?`,
    doctorAskAreaAgain: 'சரி, பகுதியின் பெயரைச் சொல்லுங்கள்.',
    doctorSearchingArea: (area) => `${area} அருகிலுள்ள மருத்துவர்கள்:`,
    doctorFoundListIntro: (count, specialtyLabel) => `${count} ${specialtyLabel} கிடைத்தனர்:`,
    doctorLineItem: (index, doc) =>
      `மருத்துவர் ${index}: ${doc.name}, ${doc.clinic}, தூரம்: ${locDist(doc.distance, 'ta')}, கட்டணம்: ${doc.fee}.`,
    doctorAskDetails: 'இவர்களில் ஒரு மருத்துவரைப் பற்றிய விவரங்கள் தேவையா?',
    doctorDetailsReadout: (doc, lang) =>
      `${doc.name}. பிரிவு: ${doc.specialtyLabels[lang]}. கிளினிக்: ${doc.clinic}. பகுதி: ${doc.area}. முகவரி: ${doc.address}. தூரம்: ${locDist(doc.distance, lang)}. கட்டணம்: ${doc.fee}. நேரம்: ${locTime(doc.timings, lang)}. இது பொதுவான வழிகாட்டுதல் மட்டுமே. மருத்துவரை அணுகவும்.`,
    doctorFollowUpClinic: (doc) => `${doc.name} கிளினிக் ${doc.clinic}, ${doc.area}-ல் உள்ளது.`,
    doctorFollowUpFee: (doc) => `${doc.name} கட்டணம் ${doc.fee}.`,
    doctorFollowUpDistance: (doc) => `${doc.clinic} ${locDist(doc.distance, 'ta')} தொலைவில் உள்ளது.`,
    doctorFollowUpTiming: (doc) => `${doc.name} ${locTime(doc.timings, 'ta')} வரை இருப்பார்.`,
    doctorFollowUpAddress: (doc) => `முகவரி: ${doc.address} (${doc.clinic}).`,
    doctorAskBook: 'இந்த மருத்துவரிடம் டெமோ முன்பதிவு செய்ய விரும்புகிறீர்களா?',
    doctorBookingSuccess: (doc) =>
      `${doc.name} (${doc.clinic}) உடன் டெமோ முன்பதிவு செய்யப்பட்டது. அடுத்து என்ன செய்ய வேண்டும்?`,
    doctorWhichOneUnclear: 'மருத்துவர் 1, மருத்துவர் 2 அல்லது மருத்துவர் 3 எனச் சொல்லுங்கள்.',
    reminderAskMedicine: 'எந்த மருந்தை நினைவில் கொள்ள விரும்புகிறீர்கள்?',
    reminderConfirmMedicine: (medName) => `மருந்து ${medName} என்று கேட்டேன். சரியா?`,
    reminderAskTime: (medName) => `${medName}-க்கு எப்போது நினைவூட்ட வேண்டும்?`,
    reminderInvalidTime: 'நாளை காலை 10 மணி அல்லது இன்று இரவு 9 மணி போலச் சொல்லுங்கள்.',
    reminderReadBack: (medName, displayTime) =>
      `நான் கேட்டது: மருந்து: ${medName}, நேரம்: ${displayTime}. இது சரியா?`,
    reminderSavedSuccess: 'நினைவூட்டல் சேமிக்கப்பட்டது. அடுத்து என்ன செய்ய விரும்புகிறீர்கள்?',
    reminderCancelledAskAgain: 'சரி, எந்த மருந்தை நினைவில் கொள்ள விரும்புகிறீர்கள்?',
    medicineCheckConfirm: 'உங்கள் மருந்து அட்டவணையைப் படிக்கட்டுமா?',
    reportExplainConfirm: 'மாதிரி ஆய்வக அறிக்கையை இப்போது விளக்கட்டுமா?',
    reportExplainSummaryPrefix: 'மாதிரி அறிக்கை விவரம்:',
    reportExplainSummarySuffix: 'இது கல்வி நோக்கத்திற்காக மட்டுமே. மருத்துவரை அணுகவும்.',
    womensConfirmStart: 'பெண்கள் நல மாதவிடாய் கண்காணிப்பைத் தொடரலாமா?',
    womensAskLastPeriod: 'உங்கள் கடைசி மாதவிடாயின் முதல் நாள் எப்போது?',
    womensInvalidDate: '15 நவம்பர் அல்லது 10 நாட்கள் முன்பு போலத் தேதியைச் சொல்லுங்கள்.',
    womensConfirmLastPeriod: (displayDate) => `தேதி ${displayDate} என்று கேட்டேன். சரியா?`,
    womensAskCycleLength: 'உங்கள் சுழற்சி எத்தனை நாட்கள்? உதாரணமாக 28 நாட்கள்.',
    womensInvalidCycleLength: '18 முதல் 60 நாட்களுக்குள் சொல்லுங்கள்.',
    womensConfirmCycleLength: (days) => `சுழற்சி ${days} நாட்கள். இது சரியா?`,
    womensEstimateResult: (nextPeriodDisplay) =>
      `அடுத்த மாதவிடாய் சுமார் ${nextPeriodDisplay} அன்று வரலாம். இது ஒரு மதிப்பீடு மட்டுமே. கருத்தடைக்கு இதைப் பயன்படுத்த வேண்டாம்.`,
    followUpDeclinedNext: 'சரி. அடுத்து என்ன செய்ய விரும்புகிறீர்கள்?',
    labels: {
      doctorPrefix: 'மருத்துவர்',
      clinic: 'கிளினிக்',
      area: 'பகுதி',
      address: 'முகவரி',
      distance: 'தூரம்',
      fee: 'கட்டணம்',
      available: 'நேரம்',
      detailsBtn: 'விவரங்கள்',
      bookBtn: 'டெமோ முன்பதிவு',
      bookedBadge: 'முன்பதிவு செய்யப்பட்டது',
      remindersDrawerTitle: 'நினைவூட்டல்கள்',
      medicinesDrawerTitle: 'இன்றைய மருந்துகள்',
      bookedDrawerTitle: 'டெமோ முன்பதிவுகள்',
      clearContextBtn: 'புதிய தலைப்பு',
      activeTaskLabel: 'தற்போதைய தலைப்பு',
      backupCardsHeading: 'விரைவு விருப்பங்கள்',
      lastPeriodShort: 'கடைசி மாதவிடாய்',
      cycleLengthShort: 'சுழற்சி நாட்கள்',
      nextPeriodShort: 'மதிப்பிடப்பட்ட அடுத்த நாள்',
    },
  },

  te: {
    tagline: 'మాట్లాడండి. మేము శ్రద్ధ చూపుతాము.',
    welcomePrompt:
      'స్వస్థ్య సాథీ AIకి స్వాగతం. దయచేసి మీ ఆరోగ్య సమస్య లేదా మీరు ఏమి చేయాలనుకుంటున్నారో చెప్పండి.',
    welcomeExamples: [
      'నాకు తలనొప్పిగా ఉంది',
      'నాకు గుండె డాక్టర్ కావాలి',
      'మందు రిమైండర్ జోడించు',
      'నా రిపోర్ట్ వివరించండి',
      'పీరియడ్ ట్రాక్ చేయాలి',
    ],
    whatNext: 'తర్వాత మీరు ఏమి చేయాలనుకుంటున్నారు?',
    emergencyImmediateSpeak: 'వెంటనే 112 లేదా 108 కి కాల్ చేయండి.',
    emergencyCall112: '112 కాల్ చేయండి',
    emergencyCall108: '108 కాల్ చేయండి',
    emergencyBackToAssistant: 'వాయిస్ అసిస్టెంట్‌కు తిరిగి వెళ్ళండి',
    symptomConfirm: (symptomTitle) =>
      `మీరు ${symptomTitle} గురించి అడుగుతున్నారని అర్థమైంది. సాధారణ మార్గదర్శకం చెప్పమంటారా?`,
    symptomSafeGuidance: (symptomTitle, summary, steps, whenToSeek) =>
      `${symptomTitle} మార్గదర్శకం: ${summary} ${steps} ${whenToSeek} ఇది సాధారణ సమాచారం మాత్రమే. దయచేసి డాక్టర్‌ను సంప్రదించండి.`,
    symptomAskAgain: 'సరే. మీ ఆరోగ్య సమస్యను మళ్ళీ చెప్పండి.',
    doctorAskSpecialty:
      'మీరు ఏ స్పెషలిస్ట్ డాక్టర్ కోసం చూస్తున్నారు? ఉదాహరణకు ఎముకల వైద్యులు, గుండె, చర్మ, కంటి, దంత, పిల్లల లేదా సాధారణ వైద్యులు.',
    doctorConfirmSpecialty: (specialtyLabel) =>
      `మీరు ${specialtyLabel} కోసం చూస్తున్నారని అర్థమైంది. ఇది సరైనదేనా?`,
    doctorConfirmSpecialtyAndArea: (specialtyLabel, area) =>
      `${area} సమీపంలో ${specialtyLabel} కోసం వెతకమంటారా?`,
    doctorAskArea: (specialtyLabel) => `${specialtyLabel} కోసం ఏ ప్రాంతంలో చూస్తున్నారు?`,
    doctorConfirmArea: (specialtyLabel, area) =>
      `${area} సమీపంలో ${specialtyLabel} కోసం వెతకమంటారా?`,
    doctorAskAreaAgain: 'సరే, ప్రాంతం పేరు చెప్పండి.',
    doctorSearchingArea: (area) => `${area} సమీపంలోని డాక్టర్లు:`,
    doctorFoundListIntro: (count, specialtyLabel) => `${count} ${specialtyLabel} కనిపించారు:`,
    doctorLineItem: (index, doc) =>
      `డాక్టర్ ${index}: ${doc.name}, ${doc.clinic}, దూరం: ${locDist(doc.distance, 'te')}, ఫీజు: ${doc.fee}.`,
    doctorAskDetails: 'వీరిలో ఒక డాక్టర్ వివరాలు తెలుసుకోవాలనుకుంటున్నారా?',
    doctorDetailsReadout: (doc, lang) =>
      `${doc.name}. విభాగం: ${doc.specialtyLabels[lang]}. క్లినిక్: ${doc.clinic}. ప్రాంతం: ${doc.area}. చిరునామా: ${doc.address}. దూరం: ${locDist(doc.distance, lang)}. ఫీజు: ${doc.fee}. సమయం: ${locTime(doc.timings, lang)}. ఇది సాధారణ మార్గదర్శకం మాత్రమే. దయచేసి డాక్టర్‌ను సంప్రదించండి.`,
    doctorFollowUpClinic: (doc) => `${doc.name} క్లినిక్ ${doc.clinic}, ${doc.area} లో ఉంది.`,
    doctorFollowUpFee: (doc) => `${doc.name} ఫీజు ${doc.fee}.`,
    doctorFollowUpDistance: (doc) => `${doc.clinic} ${locDist(doc.distance, 'te')} దూరంలో ఉంది.`,
    doctorFollowUpTiming: (doc) => `${doc.name} ${locTime(doc.timings, 'te')} అందుబాటులో ఉంటారు.`,
    doctorFollowUpAddress: (doc) => `చిరునామా: ${doc.address} (${doc.clinic}).`,
    doctorAskBook: 'ఈ డాక్టర్‌తో డెమో అపాయింట్‌మెంట్ బుక్ చేయమంటారా?',
    doctorBookingSuccess: (doc) =>
      `${doc.name} (${doc.clinic}) తో డెమో అపాయింట్‌మెంట్ బుక్ అయింది. తర్వాత ఏమి చేయాలి?`,
    doctorWhichOneUnclear: 'దయచేసి డాక్టర్ 1, డాక్టర్ 2 లేదా డాక్టర్ 3 అని చెప్పండి.',
    reminderAskMedicine: 'మీరు ఏ మందు గురించి గుర్తు పెట్టుకోవాలనుకుంటున్నారు?',
    reminderConfirmMedicine: (medName) => `మందు పేరు ${medName} అని విన్నాను. సరైనదేనా?`,
    reminderAskTime: (medName) => `${medName} కోసం ఏ సమయంలో గుర్తు చేయాలి?`,
    reminderInvalidTime: 'రేపు ఉదయం 10 గంటలకు లేదా ఈ రాత్రి 9 గంటలకు అని చెప్పండి.',
    reminderReadBack: (medName, displayTime) =>
      `నేను విన్నది: మందు: ${medName}, సమయం: ${displayTime}. ఇది సరైనదేనా?`,
    reminderSavedSuccess: 'రిమైండర్ సేవ్ చేయబడింది. తర్వాత మీరు ఏమి చేయాలనుకుంటున్నారు?',
    reminderCancelledAskAgain: 'సరే, ఏ మందు గురించి గుర్తు పెట్టుకోవాలనుకుంటున్నారు?',
    medicineCheckConfirm: 'మీ మందుల షెడ్యూల్ చదవమంటారా?',
    reportExplainConfirm: 'మీ నమూనా రిపోర్ట్ విలువలను ఇప్పుడు వివరించమంటారా?',
    reportExplainSummaryPrefix: 'నమూనా రిపోర్ట్ వివరాలు:',
    reportExplainSummarySuffix: 'ఈ సమాచారం విద్యాపరమైన ప్రయోజనం కోసం మాత్రమే. దయచేసి డాక్టర్‌ను సంప్రదించండి.',
    womensConfirmStart: 'మహిళా ఆరోగ్య పీరియడ్ ట్రాకింగ్ కొనసాగించమంటారా?',
    womensAskLastPeriod: 'మీ చివరి పీరియడ్ మొదటి రోజు ఎప్పుడు?',
    womensInvalidDate: '15 నవంబర్ లేదా 10 రోజుల క్రితం లాగా తేదీ చెప్పండి.',
    womensConfirmLastPeriod: (displayDate) => `తేదీ ${displayDate} అని విన్నాను. సరైనదేనా?`,
    womensAskCycleLength: 'మీ సైకిల్ ఎన్ని రోజులు? ఉదాహరణకు 28 రోజులు.',
    womensInvalidCycleLength: '18 నుండి 60 రోజుల మధ్య చెప్పండి.',
    womensConfirmCycleLength: (days) => `మీ సైకిల్ ${days} రోజులు. సరైనదేనా?`,
    womensEstimateResult: (nextPeriodDisplay) =>
      `మీ తదుపరి పీరియడ్ సుమారు ${nextPeriodDisplay} నాడు రావచ్చు. ఇది అంచనా మాత్రమే. గర్భనిరోధకం కోసం దీనిని ఉపయోగించవద్దు.`,
    followUpDeclinedNext: 'సరే. తర్వాత మీరు ఏమి చేయాలనుకుంటున్నారు?',
    labels: {
      doctorPrefix: 'డాక్టర్',
      clinic: 'క్లినిక్',
      area: 'ప్రాంతం',
      address: 'చిరునామా',
      distance: 'దూరం',
      fee: 'ఫీజు',
      available: 'సమయం',
      detailsBtn: 'వివరాలు',
      bookBtn: 'డెమో బుక్ చేయండి',
      bookedBadge: 'డెమో బుక్ అయింది',
      remindersDrawerTitle: 'యాక్టివ్ రిమైండర్లు',
      medicinesDrawerTitle: 'నేటి మందులు',
      bookedDrawerTitle: 'డెమో అపాయింట్‌మెంట్లు',
      clearContextBtn: 'కొత్త విషయం',
      activeTaskLabel: 'ప్రస్తుత విషయం',
      backupCardsHeading: 'త్వరిత ఎంపికలు',
      lastPeriodShort: 'చివరి పీరియడ్',
      cycleLengthShort: 'సైకిల్ రోజులు',
      nextPeriodShort: 'అంచనా తదుపరి తేదీ',
    },
  },

  mr: {
    tagline: 'बोला. आम्ही काळजी घेतो.',
    welcomePrompt:
      'स्वास्थ्य साथी AI मध्ये आपले स्वागत आहे. कृपया तुमची आरोग्य समस्या किंवा तुम्हाला काय करायचे आहे ते सांगा.',
    welcomeExamples: [
      'मला डोकेदुखी आहे',
      'मला हृदयरोग तज्ज्ञ हवा आहे',
      'औषधाचे रिमाइंडर जोडा',
      'माझा रिपोर्ट समजावून सांगा',
      'मासिक पाळी ट्रॅक करायची आहे',
    ],
    whatNext: 'तुम्हाला पुढे काय करायचे आहे?',
    emergencyImmediateSpeak: 'आत्ताच 112 किंवा 108 वर कॉल करा.',
    emergencyCall112: '112 वर कॉल करा',
    emergencyCall108: '108 वर कॉल करा',
    emergencyBackToAssistant: 'व्हॉइस असिस्टंटवर परत जा',
    symptomConfirm: (symptomTitle) =>
      `तुम्ही ${symptomTitle} बद्दल विचारत आहात असे मला समजले. सामान्य मार्गदर्शन देऊ का?`,
    symptomSafeGuidance: (symptomTitle, summary, steps, whenToSeek) =>
      `${symptomTitle} साठी सामान्य माहिती: ${summary} ${steps} ${whenToSeek} ही माहिती फक्त सामान्य मार्गदर्शनासाठी आहे. कृपया डॉक्टरांचा सल्ला घ्या.`,
    symptomAskAgain: 'ठीक आहे. कृपया तुमची तक्रार पुन्हा सांगा.',
    doctorAskSpecialty:
      'तुम्हाला कोणता तज्ज्ञ डॉक्टर हवा आहे? जसे अस्थिरोग, हृदयरोग, त्वचारोग, नेत्रतज्ज्ञ, दंतवैद्य, बालरोग किंवा जनरल फिजिशियन.',
    doctorConfirmSpecialty: (specialtyLabel) =>
      `तुम्हाला ${specialtyLabel} हवा आहे असे मला समजले. हे बरोबर आहे का?`,
    doctorConfirmSpecialtyAndArea: (specialtyLabel, area) =>
      `तुम्ही ${area} जवळ ${specialtyLabel} शोधत आहात असे समजले. आता शोधू का?`,
    doctorAskArea: (specialtyLabel) => `${specialtyLabel} साठी तुम्ही कोणत्या भागात शोधत आहात?`,
    doctorConfirmArea: (specialtyLabel, area) =>
      `तुम्ही ${area} जवळ ${specialtyLabel} शोधत आहात असे समजले. आता शोधू का?`,
    doctorAskAreaAgain: 'ठीक आहे, कृपया परिसराचे नाव सांगा.',
    doctorSearchingArea: (area) => `${area} जवळचे डॉक्टर:`,
    doctorFoundListIntro: (count, specialtyLabel) => `मला ${count} ${specialtyLabel} सापडले आहेत:`,
    doctorLineItem: (index, doc) =>
      `डॉक्टर ${index}: ${doc.name}, ${doc.clinic}, अंतर: ${locDist(doc.distance, 'mr')}, फी: ${doc.fee}.`,
    doctorAskDetails: 'तुम्हाला यापैकी एका डॉक्टरांची माहिती हवी आहे का?',
    doctorDetailsReadout: (doc, lang) =>
      `${doc.name}. तज्ज्ञता: ${doc.specialtyLabels[lang]}. क्लिनिक: ${doc.clinic}. परिसर: ${doc.area}. पत्ता: ${doc.address}. अंतर: ${locDist(doc.distance, lang)}. फी: ${doc.fee}. वेळ: ${locTime(doc.timings, lang)}. ही माहिती फक्त सामान्य मार्गदर्शनासाठी आहे. कृपया डॉक्टरांचा सल्ला घ्या.`,
    doctorFollowUpClinic: (doc) => `${doc.name} यांचे क्लिनिक ${doc.clinic}, ${doc.area} येथे आहे.`,
    doctorFollowUpFee: (doc) => `${doc.name} यांची फी ${doc.fee} आहे.`,
    doctorFollowUpDistance: (doc) => `${doc.clinic} येथून ${locDist(doc.distance, 'mr')} अंतरावर आहे.`,
    doctorFollowUpTiming: (doc) => `${doc.name} ${locTime(doc.timings, 'mr')} दरम्यान उपलब्ध आहेत.`,
    doctorFollowUpAddress: (doc) => `पत्ता: ${doc.address} (${doc.clinic}).`,
    doctorAskBook: 'तुम्हाला या डॉक्टरांची डेमो अपॉइंटमेंट बुक करायची आहे का?',
    doctorBookingSuccess: (doc) =>
      `${doc.name} (${doc.clinic}) यांच्याकडे डेमो अपॉइंटमेंट बुक झाली आहे. पुढे काय करायचे आहे?`,
    doctorWhichOneUnclear: 'कृपया डॉक्टर 1, डॉक्टर 2 किंवा डॉक्टर 3 असे सांगा.',
    reminderAskMedicine: 'तुम्हाला कोणत्या औषधासाठी आठवण ठेवायची आहे?',
    reminderConfirmMedicine: (medName) => `औषधाचे नाव ${medName} ऐकले. हे बरोबर आहे का?`,
    reminderAskTime: (medName) => `${medName} साठी किती वाजता आठवण करून देऊ?`,
    reminderInvalidTime: 'उद्या सकाळी 10 वाजता किंवा आज रात्री 9 वाजता अशी वेळ सांगा.',
    reminderReadBack: (medName, displayTime) =>
      `मी ऐकले: औषध: ${medName}, वेळ: ${displayTime}. हे बरोबर आहे का?`,
    reminderSavedSuccess: 'रिमाइंडर सेव्ह झाले आहे. तुम्हाला पुढे काय करायचे आहे?',
    reminderCancelledAskAgain: 'ठीक आहे, कोणत्या औषधासाठी रिमाइंडर लावायचे आहे?',
    medicineCheckConfirm: 'तुमचे आजचे औषधांचे वेळापत्रक वाचून दाखवू का?',
    reportExplainConfirm: 'तुमचा नमुना रिपोर्ट समजावून सांगू का?',
    reportExplainSummaryPrefix: 'नमुना रिपोर्ट माहिती:',
    reportExplainSummarySuffix: 'ही माहिती फक्त शैक्षणिक उद्देशासाठी आहे. कृपया डॉक्टरांचा सल्ला घ्या.',
    womensConfirmStart: 'महिला आरोग्य पाळी ट्रॅकिंग पुढे सुरू करू का?',
    womensAskLastPeriod: 'तुमच्या शेवटच्या पाळीचा पहिला दिवस कोणता होता?',
    womensInvalidDate: '15 नोव्हेंबर किंवा 10 दिवसांपूर्वी अशी तारीख सांगा.',
    womensConfirmLastPeriod: (displayDate) => `तारीख ${displayDate} ऐकली. बरोबर आहे का?`,
    womensAskCycleLength: 'तुमचे चक्र किती दिवसांचे आहे? जसे 28 दिवस.',
    womensInvalidCycleLength: '१८ ते ६० दिवसांमधील संख्या सांगा.',
    womensConfirmCycleLength: (days) => `तुमचे चक्र ${days} दिवसांचे आहे. बरोबर आहे का?`,
    womensEstimateResult: (nextPeriodDisplay) =>
      `तुमची पुढची संभाव्य पाळी सुमारे ${nextPeriodDisplay} रोजी येऊ शकते. हा फक्त अंदाज आहे. गर्भनिरोधनासाठी याचा वापर करू नका.`,
    followUpDeclinedNext: 'ठीक आहे. तुम्हाला पुढे काय करायचे आहे?',
    labels: {
      doctorPrefix: 'डॉक्टर',
      clinic: 'क्लिनिक',
      area: 'परिसर',
      address: 'पत्ता',
      distance: 'अंतर',
      fee: 'फी',
      available: 'वेळ',
      detailsBtn: 'माहिती',
      bookBtn: 'डेमो बुक करा',
      bookedBadge: 'डेमो बुक झाले',
      remindersDrawerTitle: 'सक्रिय रिमाइंडर्स',
      medicinesDrawerTitle: 'आजची औषधे',
      bookedDrawerTitle: 'डेमो अपॉइंटमेंट्स',
      clearContextBtn: 'नवीन विषय',
      activeTaskLabel: 'सध्याचा विषय',
      backupCardsHeading: 'जलद पर्याय',
      lastPeriodShort: 'शेवटची पाळी',
      cycleLengthShort: 'चक्र दिवस',
      nextPeriodShort: 'अंदाजित पुढील तारीख',
    },
  },
};
