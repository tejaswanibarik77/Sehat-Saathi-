import { CONVERSATION_STRINGS, ConversationStringSet } from '../config/conversationStrings';
import { LANGUAGE_LIST, LANGUAGES, LanguageConfig } from '../config/languages';
import { VOICE_FLOW_LABELS, VoiceFlowLabels } from '../config/voiceLabels';
import { LanguageCode, TaskStepType } from '../types/health';

const DISTANCE_UNITS: Record<LanguageCode, string> = {
  en: 'km',
  hi: 'किलोमीटर',
  bn: 'কিমি',
  or: 'କି.ମି.',
  ta: 'கி.மீ',
  te: 'కి.మీ',
  mr: 'कि.मी.',
};

const TIMING_TRANSLATIONS: Record<
  LanguageCode,
  { am: string; pm: string; to: string; prefixAmBefore: boolean }
> = {
  en: { am: 'AM', pm: 'PM', to: 'to', prefixAmBefore: false },
  hi: { am: 'बजे (सुबह)', pm: 'बजे (शाम/दोपहर)', to: 'से', prefixAmBefore: false },
  bn: { am: 'টা (সকাল)', pm: 'টা (বিকাল)', to: 'থেকে', prefixAmBefore: false },
  or: { am: 'ଟା (ସକାଳ)', pm: 'ଟା (ଅପରାହ୍ଣ)', to: 'ରୁ', prefixAmBefore: false },
  ta: { am: 'மணி (காலை)', pm: 'மணி (மாலை)', to: 'முதல்', prefixAmBefore: false },
  te: { am: 'గంటలు (ఉదయం)', pm: 'గంటలు (సాయంత్రం)', to: 'నుండి', prefixAmBefore: false },
  mr: { am: 'वाजता (सकाळ)', pm: 'वाजता (सायंकाळ)', to: 'ते', prefixAmBefore: false },
};

const QUICK_REPLY_SETS: Record<
  LanguageCode,
  {
    yesNo: [string, string];
    specialties: string[];
    areas: string[];
    bookingFollowUp: [string, string, string, string];
    sampleMedicines: string[];
    sampleReminderTimes: string[];
    samplePeriodDates: string[];
    sampleCycleLengths: string[];
  }
> = {
  en: {
    yesNo: ['Yes', 'No'],
    specialties: ['Cardiologist', 'Dermatologist', 'Gynecologist', 'General Physician'],
    areas: ['Bistupur', 'Sakchi', 'Market Square', 'Station Road'],
    bookingFollowUp: ['Yes', 'Tell me the clinic name', 'What is the fee?', 'No'],
    sampleMedicines: ['Metformin', 'Vitamin D', 'Blood Pressure Tablet'],
    sampleReminderTimes: ['Tomorrow at 10 AM', 'Tomorrow morning', 'Today 8 PM', 'Tonight 9 PM'],
    samplePeriodDates: ['15 November', '10 days ago', 'Yesterday'],
    sampleCycleLengths: ['28 days', '30 days', '26 days'],
  },
  hi: {
    yesNo: ['हाँ', 'नहीं'],
    specialties: ['हृदय रोग विशेषज्ञ', 'त्वचा रोग विशेषज्ञ', 'महिला डॉक्टर', 'सामान्य चिकित्सक'],
    areas: ['बिस्टुपुर', 'साकची', 'मार्केट स्क्वायर', 'स्टेशन रोड'],
    bookingFollowUp: ['हाँ', 'क्लिनिक का नाम बताओ', 'फीस कितनी है?', 'नहीं'],
    sampleMedicines: ['मेटफॉर्मिन', 'विटामिन डी', 'ब्लड प्रेशर की गोली'],
    sampleReminderTimes: ['कल सुबह 10 बजे', 'कल सुबह', 'आज शाम 8 बजे', 'आज रात 9 बजे'],
    samplePeriodDates: ['15 नवंबर', '10 दिन पहले', 'कल'],
    sampleCycleLengths: ['28 दिन', '30 दिन', '26 दिन'],
  },
  bn: {
    yesNo: ['হ্যাঁ', 'না'],
    specialties: ['হৃদরোগ বিশেষজ্ঞ', 'ত্বক বিশেষজ্ঞ', 'স্ত্রী রোগ বিশেষজ্ঞ', 'সাধারণ চিকিৎসক'],
    areas: ['বিস্তুপুর', 'সাকচি', 'মার্কেট স্কয়ার', 'স্টেশন রোড'],
    bookingFollowUp: ['হ্যাঁ', 'ক্লিনিকের নাম বলুন', 'ফি কত?', 'না'],
    sampleMedicines: ['মেটফরমিন', 'ভিটামিন ডি', 'রক্তচাপের ওষুধ'],
    sampleReminderTimes: ['আগামীকাল সকাল 10টা', 'আগামীকাল সকাল', 'আজ রাত 8টা', 'আজ রাত 9টা'],
    samplePeriodDates: ['15 নভেম্বর', '10 দিন আগে', 'গতকাল'],
    sampleCycleLengths: ['28 দিন', '30 দিন', '26 দিন'],
  },
  or: {
    yesNo: ['ହଁ', 'ନା'],
    specialties: ['ହୃଦରୋଗ ବିଶେଷଜ୍ଞ', 'ଚର୍ମ ରୋଗ ବିଶେଷଜ୍ଞ', 'ମହିଳା ଡାକ୍ତର', 'ସାଧାରଣ ଚିକିତ୍ସକ'],
    areas: ['ବିସ୍ତୁପୁର', 'ସାକଚି', 'ମାର୍କେଟ ସ୍କ୍ୱାର', 'ଷ୍ଟେସନ ରୋଡ୍'],
    bookingFollowUp: ['ହଁ', 'କ୍ଲିନିକ୍ ନାମ କୁହନ୍ତୁ', 'ଫି କେତେ?', 'ନା'],
    sampleMedicines: ['ମେଟଫର୍ମିନ୍', 'ଭିଟାମିନ୍ ଡି', 'ରକ୍ତଚାପ ବଟିକା'],
    sampleReminderTimes: ['ଆସନ୍ତାକାଲି ସକାଳ 10 ଟା', 'ଆସନ୍ତାକାଲି ସକାଳ', 'ଆଜି ରାତି 8 ଟା', 'ଆଜି ରାତି 9 ଟା'],
    samplePeriodDates: ['15 ନଭେମ୍ବର', '10 ଦିନ ପୂର୍ବରୁ', 'ଗତକାଲି'],
    sampleCycleLengths: ['28 ଦିନ', '30 ଦିନ', '26 ଦିନ'],
  },
  ta: {
    yesNo: ['ஆம்', 'இல்லை'],
    specialties: ['இதய மருத்துவர்', 'தோல் மருத்துவர்', 'மகப்பேறு மருத்துவர்', 'பொது மருத்துவர்'],
    areas: ['பிஸ்துபூர்', 'சாக்சி', 'மார்க்கெட் சதுக்கம்', 'ஸ்டேஷன் சாலை'],
    bookingFollowUp: ['ஆம்', 'கிளினிக் பெயர் சொல்லுங்கள்', 'கட்டணம் எவ்வளவு?', 'இல்லை'],
    sampleMedicines: ['மெட்ஃபார்மின்', 'வைட்டமின் டி', 'இரத்த அழுத்த மாத்திரை'],
    sampleReminderTimes: ['நாளை காலை 10 மணி', 'நாளை காலை', 'இன்று இரவு 8 மணி', 'இன்று இரவு 9 மணி'],
    samplePeriodDates: ['15 நவம்பர்', '10 நாட்கள் முன்பு', 'நேற்று'],
    sampleCycleLengths: ['28 நாட்கள்', '30 நாட்கள்', '26 நாட்கள்'],
  },
  te: {
    yesNo: ['అవును', 'కాదు'],
    specialties: ['గుండె డాక్టర్', 'చర్మ వైద్య నిపుణులు', 'స్త్రీ వైద్య నిపుణులు', 'సాధారణ వైద్యులు'],
    areas: ['బిస్టుపూర్', 'సాక్చి', 'మార్కెట్ స్క్వేర్', 'స్టేషన్ రోడ్'],
    bookingFollowUp: ['అవును', 'క్లినిక్ పేరు చెప్పండి', 'ఫీజు ఎంత?', 'కాదు'],
    sampleMedicines: ['మెట్‌ఫార్మిన్', 'విటమిన్ డి', 'రక్తపోటు మాత్ర'],
    sampleReminderTimes: ['రేపు ఉదయం 10 గంటలకు', 'రేపు ఉదయం', 'ఈ రోజు రాత్రి 8 గంటలకు', 'ఈ రోజు రాత్రి 9 గంటలకు'],
    samplePeriodDates: ['15 నవంబర్', '10 రోజుల క్రితం', 'నిన్న'],
    sampleCycleLengths: ['28 రోజులు', '30 రోజులు', '26 రోజులు'],
  },
  mr: {
    yesNo: ['होय', 'नाही'],
    specialties: ['हृदयरोग तज्ज्ञ', 'त्वचारोग तज्ज्ञ', 'स्त्रीरोग तज्ज्ञ', 'जनरल फिजिशियन'],
    areas: ['बिस्टुपूर', 'साकची', 'मार्केट स्क्वेअर', 'स्टेशन रोड'],
    bookingFollowUp: ['होय', 'क्लिनिकचे नाव सांगा', 'फी किती आहे?', 'नाही'],
    sampleMedicines: ['मेटफॉर्मिन', 'व्हिटॅमिन डी', 'रक्तदाबाची गोळी'],
    sampleReminderTimes: ['उद्या सकाळी 10 वाजता', 'उद्या सकाळ', 'आज रात्री 8 वाजता', 'आज रात्री 9 वाजता'],
    samplePeriodDates: ['15 नोव्हेंबर', '10 दिवसांपूर्वी', 'काल'],
    sampleCycleLengths: ['28 दिवस', '30 दिवस', '26 दिवस'],
  },
};

export interface TapCommandSet {
  explainReport: string;
  forgotMedicine: string;
  findDoctor: string;
  womensHealth: string;
  emergency: string;
  changeLanguage: string;
  doctorDetails: (indexOneBased: number) => string;
  bookDoctorByIndex: (indexOneBased: number) => string;
  bookDoctorByName: (name: string) => string;
  medicineFallback: string;
  reminderFallbackTitle: string;
  ariaVoiceControls: string;
  ariaListenInLang: (nativeLangName: string) => string;
  ariaDeleteReminder: (title: string) => string;
}

const TAP_COMMANDS: Record<LanguageCode, TapCommandSet> = {
  en: {
    explainReport: 'Explain my report',
    forgotMedicine: 'I forgot my medicine',
    findDoctor: 'Find a doctor',
    womensHealth: 'I want to track my period',
    emergency: 'Emergency',
    changeLanguage: 'Change language',
    doctorDetails: (n) => `Tell me about doctor ${n}`,
    bookDoctorByIndex: (n) => `Book doctor ${n}`,
    bookDoctorByName: (name) => `Book ${name}`,
    medicineFallback: 'Medicine',
    reminderFallbackTitle: 'Medicine & Hydration Check',
    ariaVoiceControls: 'Voice Assistant Controls',
    ariaListenInLang: (name) => `Listen in ${name}`,
    ariaDeleteReminder: (title) => `Delete ${title}`,
  },
  hi: {
    explainReport: 'मेरी रिपोर्ट समझाएँ',
    forgotMedicine: 'मैं अपनी दवा भूल गया',
    findDoctor: 'डॉक्टर खोजें',
    womensHealth: 'मुझे पीरियड ट्रैक करना है',
    emergency: 'आपातकाल',
    changeLanguage: 'भाषा बदलो',
    doctorDetails: (n) => `डॉक्टर ${n} के बारे में बताओ`,
    bookDoctorByIndex: (n) => `डॉक्टर ${n} बुक करें`,
    bookDoctorByName: (name) => `${name} बुक करें`,
    medicineFallback: 'दवा',
    reminderFallbackTitle: 'दवा और पानी की जाँच',
    ariaVoiceControls: 'वॉइस असिस्टेंट नियंत्रण',
    ariaListenInLang: (name) => `${name} में सुनें`,
    ariaDeleteReminder: (title) => `${title} हटाएँ`,
  },
  bn: {
    explainReport: 'আমার রিপোর্ট বোঝান',
    forgotMedicine: 'আমি ওষুধ খেতে ভুলে গেছি',
    findDoctor: 'ডাক্তার খুঁজুন',
    womensHealth: 'আমি পিরিয়ড ট্র্যাক করতে চাই',
    emergency: 'জরুরি',
    changeLanguage: 'ভাষা পরিবর্তন করুন',
    doctorDetails: (n) => `ডাক্তার ${n} সম্পর্কে বলুন`,
    bookDoctorByIndex: (n) => `ডাক্তার ${n} বুক করুন`,
    bookDoctorByName: (name) => `${name} বুক করুন`,
    medicineFallback: 'ওষুধ',
    reminderFallbackTitle: 'ওষুধ ও জল পরীক্ষা',
    ariaVoiceControls: 'ভয়েস অ্যাসিস্ট্যান্ট নিয়ন্ত্রণ',
    ariaListenInLang: (name) => `${name} ভাষায় শুনুন`,
    ariaDeleteReminder: (title) => `${title} মুছুন`,
  },
  or: {
    explainReport: 'ମୋ ରିପୋର୍ଟ ବୁଝାନ୍ତୁ',
    forgotMedicine: 'ମୁଁ ମୋ ଔଷଧ ଭୁଲିଗଲି',
    findDoctor: 'ଡାକ୍ତର ଖୋଜନ୍ତୁ',
    womensHealth: 'ମୁଁ ପିରିୟଡ୍ ଟ୍ରାକ୍ କରିବାକୁ ଚାହୁଁଛି',
    emergency: 'ଜରୁରୀ',
    changeLanguage: 'ଭାଷା ବଦଳାନ୍ତୁ',
    doctorDetails: (n) => `ଡାକ୍ତର ${n} ଙ୍କ ବିଷୟରେ କୁହନ୍ତୁ`,
    bookDoctorByIndex: (n) => `ଡାକ୍ତର ${n} ବୁକ୍ କରନ୍ତୁ`,
    bookDoctorByName: (name) => `${name} ବୁକ୍ କରନ୍ତୁ`,
    medicineFallback: 'ଔଷଧ',
    reminderFallbackTitle: 'ଔଷଧ ଏବଂ ପାଣି ଯାଞ୍ଚ',
    ariaVoiceControls: 'ଭଏସ୍ ଆସିଷ୍ଟାଣ୍ଟ ନିୟନ୍ତ୍ରଣ',
    ariaListenInLang: (name) => `${name} ରେ ଶୁଣନ୍ତୁ`,
    ariaDeleteReminder: (title) => `${title} ହଟାନ୍ତୁ`,
  },
  ta: {
    explainReport: 'என் அறிக்கையை விளக்குங்கள்',
    forgotMedicine: 'நான் என் மருந்தை மறந்துவிட்டேன்',
    findDoctor: 'மருத்துவரைத் தேடு',
    womensHealth: 'மாதவிடாய் கண்காணிக்க வேண்டும்',
    emergency: 'அவசரம்',
    changeLanguage: 'மொழியை மாற்று',
    doctorDetails: (n) => `மருத்துவர் ${n} பற்றி சொல்லுங்கள்`,
    bookDoctorByIndex: (n) => `மருத்துவர் ${n} பதிவு செய்`,
    bookDoctorByName: (name) => `${name} பதிவு செய்`,
    medicineFallback: 'மருந்து',
    reminderFallbackTitle: 'மருந்து மற்றும் தண்ணீர் நினைவூட்டல்',
    ariaVoiceControls: 'குரல் உதவியாளர் கட்டுப்பாடுகள்',
    ariaListenInLang: (name) => `${name} மொழியில் கேட்கவும்`,
    ariaDeleteReminder: (title) => `${title} நீக்கு`,
  },
  te: {
    explainReport: 'నా రిపోర్ట్ వివరించండి',
    forgotMedicine: 'నేను నా మందు మర్చిపోయాను',
    findDoctor: 'డాక్టర్‌ను కనుగొనండి',
    womensHealth: 'నేను పీరియడ్ ట్రాక్ చేయాలి',
    emergency: 'అత్యవసరం',
    changeLanguage: 'భాష మార్చు',
    doctorDetails: (n) => `డాక్టర్ ${n} గురించి చెప్పండి`,
    bookDoctorByIndex: (n) => `డాక్టర్ ${n} బుక్ చేయండి`,
    bookDoctorByName: (name) => `${name} బుక్ చేయండి`,
    medicineFallback: 'మందు',
    reminderFallbackTitle: 'మందు మరియు నీరు తనిఖీ',
    ariaVoiceControls: 'వాయిస్ అసిస్టెంట్ నియంత్రణలు',
    ariaListenInLang: (name) => `${name} లో వినండి`,
    ariaDeleteReminder: (title) => `${title} తొలగించు`,
  },
  mr: {
    explainReport: 'माझा रिपोर्ट समजावून सांगा',
    forgotMedicine: 'मी माझे औषध विसरलो',
    findDoctor: 'डॉक्टर शोधा',
    womensHealth: 'मला मासिक पाळी ट्रॅक करायची आहे',
    emergency: 'आणीबाणी',
    changeLanguage: 'भाषा बदला',
    doctorDetails: (n) => `डॉक्टर ${n} बद्दल सांगा`,
    bookDoctorByIndex: (n) => `डॉक्टर ${n} बुक करा`,
    bookDoctorByName: (name) => `${name} बुक करा`,
    medicineFallback: 'औषध',
    reminderFallbackTitle: 'औषध आणि पाणी तपासणी',
    ariaVoiceControls: 'व्हॉइस असिस्टंट नियंत्रणे',
    ariaListenInLang: (name) => `${name} मध्ये ऐका`,
    ariaDeleteReminder: (title) => `${title} काढून टाका`,
  },
};

export const TranslationService = {
  getLanguageConfig(language: LanguageCode): LanguageConfig {
    return LANGUAGES[language] ?? LANGUAGES.en;
  },

  getVoiceLabels(language: LanguageCode): VoiceFlowLabels {
    return VOICE_FLOW_LABELS[language] ?? VOICE_FLOW_LABELS.en;
  },

  getConversationStrings(language: LanguageCode): ConversationStringSet {
    return CONVERSATION_STRINGS[language] ?? CONVERSATION_STRINGS.en;
  },

  getAllLanguages(): LanguageConfig[] {
    return LANGUAGE_LIST;
  },

  formatDistance(rawDistance: string, language: LanguageCode): string {
    const unit = DISTANCE_UNITS[language] ?? 'km';
    return rawDistance.replace(/\bkm\b/gi, unit).trim();
  },

  formatTimings(rawTimings: string, language: LanguageCode): string {
    if (language === 'en') return rawTimings;
    const cfg = TIMING_TRANSLATIONS[language];
    return rawTimings
      .replace(/\bto\b/gi, cfg.to)
      .replace(/-/g, ` ${cfg.to} `)
      .replace(/\bAM\b/gi, cfg.am)
      .replace(/\bPM\b/gi, cfg.pm)
      .replace(/\s+/g, ' ')
      .trim();
  },

  getTapCommands(language: LanguageCode): TapCommandSet {
    return TAP_COMMANDS[language] ?? TAP_COMMANDS.en;
  },

  getQuickReplies(
    mode: 'language' | 'assistant' | 'emergency',
    taskStep: TaskStepType,
    language: LanguageCode,
    pendingLanguage: LanguageCode | null
  ): string[] {
    if (mode === 'language') {
      if (pendingLanguage) {
        const labels = this.getVoiceLabels(pendingLanguage);
        return [labels.yesBtn, labels.chooseAnotherBtn];
      }
      return LANGUAGE_LIST.map((l) => l.nativeName);
    }

    const conv = this.getConversationStrings(language);
    const sets = QUICK_REPLY_SETS[language] ?? QUICK_REPLY_SETS.en;

    switch (taskStep) {
      case 'CONFIRM_SYMPTOM':
      case 'CONFIRM_SPECIALTY':
      case 'CONFIRM_DOCTOR_SEARCH':
      case 'CONFIRM_MED_NAME':
      case 'CONFIRM_REMINDER':
      case 'CONFIRM_MEDICINE_CHECK':
      case 'CONFIRM_REPORT_EXPLAIN':
      case 'CONFIRM_WOMENS_START':
      case 'CONFIRM_LAST_PERIOD':
      case 'CONFIRM_CYCLE_LENGTH':
        return [...sets.yesNo];
      case 'ASK_SPECIALTY':
        return [...sets.specialties];
      case 'ASK_AREA':
        return [...sets.areas];
      case 'SELECT_DOCTOR':
        return [
          `${conv.labels.doctorPrefix} 1`,
          `${conv.labels.doctorPrefix} 2`,
          `${conv.labels.doctorPrefix} 3`,
        ];
      case 'CONFIRM_BOOKING':
        return [...sets.bookingFollowUp];
      case 'ASK_MED_NAME':
        return [...sets.sampleMedicines];
      case 'ASK_REMINDER_TIME':
        return [...sets.sampleReminderTimes];
      case 'ASK_LAST_PERIOD':
        return [...sets.samplePeriodDates];
      case 'ASK_CYCLE_LENGTH':
        return [...sets.sampleCycleLengths];
      default:
        return [...conv.welcomeExamples, this.getTapCommands(language).changeLanguage];
    }
  },
};
