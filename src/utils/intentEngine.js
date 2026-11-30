import { NegativeIntentDetector } from '../services/NegativeIntentDetector';
import { PositiveIntentDetector } from '../services/PositiveIntentDetector';
import { detectEmergency } from './emergencyDetector';

const SYMPTOM_PATTERNS = [
  {
    id: 'headache',
    phrases: [
      'headache',
      'head ache',
      'head pain',
      'head hurts',
      'migraine',
      'सिर दर्द',
      'सिरदर्द',
      'सर दर्द',
      'মাথা ব্যথা',
      'মাথাব্যথা',
      'ମୁଣ୍ଡ ବିନ୍ଧା',
      'ମୁଣ୍ଡ ବ୍ୟଥା',
      'தலைவலி',
      'తలనొప్పి',
      'डोकेदुखी',
    ],
  },
  {
    id: 'fever',
    phrases: [
      'fever',
      'temperature',
      'high temp',
      'chills',
      'बुखार',
      'ज्वर',
      'জ্বর',
      'ଜ୍ୱର',
      'காய்ச்சல்',
      'జ్వరం',
      'ताप',
    ],
  },
  {
    id: 'cough',
    phrases: [
      'cough',
      'coughing',
      'sore throat',
      'throat pain',
      'खांसी',
      'खाँसी',
      'গলা ব্যথা',
      'কাশি',
      'କାଶ',
      'ତଣ୍ଟି ଦରଜ',
      'இருமல்',
      'దగ్గు',
      'खोकला',
    ],
  },
  {
    id: 'cold',
    phrases: [
      'cold',
      'runny nose',
      'sneezing',
      'blocked nose',
      'जुकाम',
      'सर्दी',
      'সর্দি',
      'ଥଣ୍ଡା',
      'ସର୍ଦ୍ଦି',
      'சளி',
      'జలుబు',
    ],
  },
  {
    id: 'body_pain',
    phrases: [
      'body pain',
      'body ache',
      'muscle pain',
      'joint pain',
      'back pain',
      'pain',
      'बदन दर्द',
      'शरीर में दर्द',
      'গায়ে ব্যথা',
      'শরীর ব্যথা',
      'ଦେହ ବିନ୍ଧା',
      'ଶରୀର ଯନ୍ତ୍ରଣା',
      'உடல் வலி',
      'ఒళ్ళు నొప్పులు',
      'अंगदुखी',
    ],
  },
  {
    id: 'weakness',
    phrases: [
      'weakness',
      'weak',
      'tired',
      'fatigue',
      'exhausted',
      'कमजोरी',
      'थकान',
      'দুর্বলতা',
      'ক্লান্তি',
      'ଦୁର୍ବଳତା',
      'ଥକା',
      'பலவீனம்',
      'சோர்வு',
      'బలహీనత',
      'నీరసం',
      'अशक्तपणा',
      'थकवा',
    ],
  },
  {
    id: 'dizziness',
    phrases: [
      'dizziness',
      'dizzy',
      'vertigo',
      'lightheaded',
      'spinning',
      'चक्कर',
      'মাথা ঘোরা',
      'ମୁଣ୍ଡ ବୁଲାଇବା',
      'தலைசுற்றல்',
      'తలతిరగడం',
      'चक्कर येणे',
    ],
  },
  {
    id: 'stomach_pain',
    phrases: [
      'stomach pain',
      'stomach ache',
      'stomach upset',
      'belly pain',
      'acidity',
      'stomach',
      'पेट दर्द',
      'पेट में दर्द',
      'পেট ব্যথা',
      'পেটে ব্যথা',
      'ପେଟ ବ୍ୟଥା',
      'ପେଟ ଦରଜ',
      'வயிற்று வலி',
      'కడుపు నొప్పి',
      'पोटदुखी',
    ],
  },
];

const DOCTOR_TYPE_PATTERNS = [
  {
    type: 'dermatologist',
    phrases: [
      'dermatologist',
      'skin specialist',
      'skin doctor',
      'skin clinic',
      'त्वचा रोग',
      'त्वचा विशेषज्ञ',
      'स्किन डॉक्टर',
      'ত্বক বিশেষজ্ঞ',
      'চর্ম',
      'ଚର୍ମ ରୋଗ',
      'தோல் மருத்துவர்',
      'చర్మ వైద్య',
      'त्वचारोग',
    ],
  },
  {
    type: 'cardiologist',
    phrases: [
      'heart doctor',
      'cardiologist',
      'heart specialist',
      'cardiology',
      'दिल का डॉक्टर',
      'हृदय रोग',
      'कार्डियोलॉजिस्ट',
      'হৃদরোগ',
      'ହୃଦରୋଗ',
      'இதய மருத்துவர்',
      'గుండె డాక్టర్',
      'हृदयरोग',
    ],
  },
  {
    type: 'gynecologist',
    phrases: [
      'gynecologist',
      'gynaecologist',
      'women doctor',
      'lady doctor',
      'महिला डॉक्टर',
      'স্ত্রী রোগ',
      'ମହିଳା ଡାକ୍ତର',
      'மகப்பேறு',
      'స్త్రీ వైద్య',
      'स्त्रीरोग',
    ],
  },
  {
    type: 'pediatrician',
    phrases: [
      'child doctor',
      'child specialist',
      'pediatrician',
      'paediatrician',
      'kids doctor',
      'बच्चों का डॉक्टर',
      'শিশু রোগ',
      'ଶିଶୁ ଡାକ୍ତର',
      'बालरोग',
    ],
  },
  {
    type: 'physician',
    phrases: [
      'physician',
      'general doctor',
      'general physician',
      'family doctor',
      'डॉक्टर',
      'फिजिशियन',
      'जनरल फिजिशियन',
      'सामान्य चिकित्सक',
      'সাধারণ চিকিৎসক',
      'ସାଧାରଣ ଚିକିତ୍ସକ',
      'பொது மருத்துவர்',
      'జనరల్ ఫిజిషియన్',
      'सामान्य डॉक्टर',
    ],
  },
];

const LANGUAGE_ALIASES = {
  en: [
    'english',
    'इंग्लिश',
    'अंग्रेजी',
    'अंग्रेज़ी',
    'ইংরেজি',
    'ইংলিশ',
    'ଇଂରାଜୀ',
    'ଇଂଲିଶ',
    'ஆங்கிலம்',
    'இங்கிலீஷ்',
    'ఇంగ్లీష్',
    'ఆంగ్లం',
    'इंग्रजी',
  ],
  hi: [
    'hindi',
    'हिन्दी',
    'हिंदी',
    'हिनदी',
    'হিন্দি',
    'হিন্দী',
    'ହିନ୍ଦୀ',
    'ହିନ୍ଦି',
    'ஹிந்தி',
    'இந்தி',
    'హిందీ',
  ],
  bn: [
    'bengali',
    'bangla',
    'বাংলা',
    'बंगाली',
    'बांग्ला',
    'बंगला',
    'বंगला',
    'বাঙালি',
    'ବଙ୍ଗଳା',
    'ବାଂଲା',
    'வங்காளம்',
    'பெங்காலி',
    'బెంగాలీ',
    'बंगाली',
  ],
  or: [
    'odia',
    'oriya',
    'ଓଡ଼ିଆ',
    'ଓଡିଆ',
    'उड़िया',
    'ओड़िया',
    'ओडिया',
    'उडिया',
    'ओरिया',
    'ওড়িয়া',
    'ওডিয়া',
    'ஒடியா',
    'ఒడియా',
    'ఒరియా',
  ],
  ta: [
    'tamil',
    'தமிழ்',
    'तमिल',
    'तामिल',
    'तमिळ',
    'তামিল',
    'ତାମିଲ୍',
    'ତାମିଲ',
    'తమిళం',
    'తమిళ్',
  ],
  te: [
    'telugu',
    'తెలుగు',
    'तेलुगु',
    'तेलुगू',
    'तेलगू',
    'তেলুগু',
    'তেলেগু',
    'ତେଲୁଗୁ',
    'தெலுங்கு',
  ],
  mr: [
    'marathi',
    'मराठी',
    'মারাঠি',
    'ମରାଠୀ',
    'ମରାଠି',
    'மராத்தி',
    'మరాఠీ',
  ],
};

function includesAny(text, phrases) {
  return phrases.some((p) => text.includes(p.toLowerCase()));
}

function extractArea(rawText) {
  const match = rawText.match(
    /(?:\bin\b|\bnear\b|\bat\b|\baround\b|में|के पास|नजदीक|তে|এলাকায়|ରେ|ନିକଟରେ|ல்|அருகில்|లో|దగ్గర|मध्ये|जवळ)\s+([a-zA-Z0-9\s\u0900-\u0D7F]{2,40})/i
  );
  if (match && match[1]) {
    const cleaned = match[1].trim().replace(/[.!?।]+$/, '');
    if (cleaned.toLowerCase() === 'me' || cleaned.toLowerCase() === 'nearby') return null;
    return cleaned;
  }
  return null;
}

function extractDoctorIndex(text) {
  if (
    includesAny(text, [
      'doctor 1',
      'doctor one',
      'first one',
      'first doctor',
      '1st',
      'number 1',
      'number one',
      'डॉक्टर 1',
      'डॉक्टर १',
      'डॉक्टर एक',
      'पहला',
      'ডাক্তার 1',
      'ডাক্তার ১',
      'প্রথম',
      'ଡାକ୍ତର 1',
      'ଡାକ୍ତର ୧',
      'ପ୍ରଥମ',
      'மருத்துவர் 1',
      'முதல்',
      'డాక్టర్ 1',
      'మొదటి',
      'पहिला',
    ])
  ) {
    return 0;
  }
  if (
    includesAny(text, [
      'doctor 2',
      'doctor two',
      'second one',
      'second doctor',
      '2nd',
      'number 2',
      'number two',
      'डॉक्टर 2',
      'डॉक्टर २',
      'डॉक्टर दो',
      'दूसरा',
      'ডাক্তার 2',
      'ডাক্তার ২',
      'দ্বিতীয়',
      'ଡାକ୍ତର 2',
      'ଡାକ୍ତର ୨',
      'ଦ୍ୱିତୀୟ',
      'மருத்துவர் 2',
      'இரண்டாவது',
      'డాక్టర్ 2',
      'రెండవ',
      'दुसरा',
    ])
  ) {
    return 1;
  }
  if (
    includesAny(text, [
      'doctor 3',
      'doctor three',
      'third one',
      'third doctor',
      '3rd',
      'number 3',
      'number three',
      'डॉक्टर 3',
      'डॉक्टर ३',
      'डॉक्टर तीन',
      'तीसरा',
      'ডাক্তার 3',
      'ডাক্তার ৩',
      'তৃতীয়',
      'ଡାକ୍ତର 3',
      'ଡାକ୍ତର ୩',
      'ତୃତୀୟ',
      'மருத்துவர் 3',
      'மூன்றாவது',
      'డాక్టర్ 3',
      'మూడవ',
      'तिसरा',
    ])
  ) {
    return 2;
  }
  return null;
}

function extractDoctorAttributeQuestion(text) {
  if (
    includesAny(text, [
      'clinic name',
      'which clinic',
      'clinic',
      'hospital name',
      'क्लिनिक',
      'ক্লিনিক',
      'କ୍ଲିନିକ୍',
      'கிளினிக்',
      'క్లినిక్',
    ])
  ) {
    return 'clinic';
  }
  if (
    includesAny(text, [
      'address',
      'location',
      'where is',
      'पता',
      'ঠিকানা',
      'ଠିକଣା',
      'முகவரி',
      'చిరునామా',
      'पत्ता',
    ])
  ) {
    return 'address';
  }
  if (
    includesAny(text, [
      'fee',
      'fees',
      'cost',
      'charge',
      'charges',
      'price',
      'फीस',
      'शुल्क',
      'ফি',
      'ଫି',
      'கட்டணம்',
      'ఫీజు',
      'फी',
    ])
  ) {
    return 'fee';
  }
  if (
    includesAny(text, [
      'distance',
      'how far',
      'km',
      'दूरी',
      'দূরত্ব',
      'ଦୂରତା',
      'தூரம்',
      'దూరం',
      'अंतर',
    ])
  ) {
    return 'distance';
  }
  if (
    includesAny(text, [
      'time',
      'timing',
      'timings',
      'available',
      'when',
      'hours',
      'समय',
      'সময়',
      'ସମୟ',
      'நேரம்',
      'సమయం',
      'वेळ',
    ])
  ) {
    return 'timing';
  }
  return null;
}

function extractReportTerm(text) {
  if (includesAny(text, ['hemoglobin', 'hb', 'anemia', 'हीमोग्लोबिन', 'হিমোগ্লোবিন', 'ହିମୋଗ୍ଲୋବିନ୍', 'ஹீமோகுளோபின்', 'హిమోగ్లోబిన్', 'हिमोग्लोबिन'])) {
    return 'hemoglobin';
  }
  if (includesAny(text, ['glucose', 'sugar', 'hba1c', 'fasting', 'शुगर', 'গ্লুকোজ', 'ସୁଗାର', 'சர்க்கரை', 'షుగర్', 'साखर'])) {
    return 'glucose';
  }
  if (includesAny(text, ['platelet', 'platelets', 'प्लेटलेट', 'প্লাটিলেট', 'ପ୍ଲେଟଲେଟ୍', 'தட்டணு', 'ప్లేట్‌లెట్', 'प्लेटलेट'])) {
    return 'platelets';
  }
  if (includesAny(text, ['cholesterol', 'lipid', 'hdl', 'ldl', 'कोलेस्ट्रॉल', 'কোলেস্টেরল', 'କୋଲେଷ୍ଟେରଲ୍', 'கொழுப்பு', 'కొలెస్ట్రాల్', 'कोलेस्टेरॉल'])) {
    return 'cholesterol';
  }
  return null;
}

function isAffirmative(text) {
  return PositiveIntentDetector.isPositive(text);
}

function isNegative(text) {
  return NegativeIntentDetector.isNegative(text);
}

function isExplicitLanguageSwitchCommand(text) {
  return (
    includesAny(text, [
      'change language',
      'change the language',
      'change my language',
      'switch language',
      'switch the language',
      'switch my language',
      'language change',
      'language setup',
      'language settings',
      'choose language',
      'choose another language',
      'select language',
      'select another language',
      'different language',
      'another language',
      'other language',
      'भाषा बदलो',
      'भाषा बदलें',
      'भाषा बदलना',
      'भाषा बदलना है',
      'भाषा बदलनी है',
      'भाषा बदल दो',
      'भाषा बदलिए',
      'भाषा बदल',
      'भाषा बदला',
      'भाषा बदलायची',
      'भाषा बदलायची आहे',
      'भाषा चेंज',
      'भाषा चेंज करो',
      'दूसरी भाषा',
      'अन्य भाषा',
      'लैंग्वेज बदलो',
      'लैंग्वेज बदलें',
      'लैंग्वेज चेंज',
      'चेंज लैंग्वेज',
      'चेन्ज लैंग्वेज',
      'चेंज द लैंग्वेज',
      'स्विच लैंग्वेज',
      'चेंज लँग्वेज',
      'लँग्वेज चेंज',
      'लँग्वेज बदला',
      'ভাষা পরিবর্তন করুন',
      'ভাষা বদলান',
      'ভাষা বদলাও',
      'ভাষা বদলাতে চাই',
      'ভাষা পাল্টাও',
      'ভাষা পরিবর্তন',
      'অন্য ভাষা',
      'চেঞ্জ ল্যাঙ্গুয়েজ',
      'চেঞ্জ দা ল্যাঙ্গুয়েজ',
      'ল্যাঙ্গুয়েজ চেঞ্জ',
      'সুইচ ল্যাঙ্গুয়েজ',
      'ଭାଷା ବଦଳାନ୍ତୁ',
      'ଭାଷା ବଦଳାଅ',
      'ଭାଷା ପରିବର୍ତ୍ତନ କରନ୍ତୁ',
      'ଭାଷା ପରିବର୍ତ୍ତନ କର',
      'ଭାଷା ପରିବର୍ତ୍ତନ',
      'ଅନ୍ୟ ଭାଷା',
      'ଚେଞ୍ଜ ଲାଙ୍ଗୁଏଜ୍',
      'ଚେଞ୍ଜ ଲାଙ୍ଗୁଏଜ',
      'ଲାଙ୍ଗୁଏଜ୍ ଚେଞ୍ଜ',
      'ସ୍ୱିଚ୍ ଲାଙ୍ଗୁଏଜ୍',
      'மொழியை மாற்று',
      'மொழி மாற்று',
      'மொழியை மாற்றவும்',
      'மொழி மாற்றவும்',
      'வேறு மொழி',
      'சேஞ்ச் லாங்குவேஜ்',
      'லாங்குவேஜ் சேஞ்ச்',
      'భాష మార్చు',
      'భాష మార్చండి',
      'భాష మార్చాలి',
      'భాషను మార్చండి',
      'మరో భాష',
      'వేరే భాష',
      'చేంజ్ లాంగ్వేజ్',
      'లాంగ్వేజ్ చేంజ్',
      'दुसरी भाषा',
    ]) ||
    /^(languages?|भाषा|ভাষা|ଭାଷା|மொழி|భాష)$/i.test(text) ||
    /\b(change|switch|choose|select|set|pick|use|different|another|other)\b.*\blanguages?\b/i.test(text) ||
    /\blanguages?\b.*\b(change|switch|setup|settings|option|menu|select)\b/i.test(text)
  );
}

function findMentionedLanguage(text) {
  for (const [code, aliases] of Object.entries(LANGUAGE_ALIASES)) {
    for (const alias of aliases) {
      const lower = alias.toLowerCase();
      if (/^[a-z]+$/.test(lower)) {
        if (new RegExp(`\\b${lower}\\b`, 'i').test(text)) {
          return code;
        }
      } else if (text.includes(lower)) {
        return code;
      }
    }
  }
  return null;
}

function looksLikeExplicitTaskSwitch(text) {
  if (isExplicitLanguageSwitchCommand(text)) return true;
  return includesAny(text, [
    'emergency',
    'ambulance',
    'cannot breathe',
    "can't breathe",
    'explain my report',
    'blood report',
    'track my period',
    'women health',
    "women's health",
    'i have a headache',
    'i have fever',
    'add medicine reminder',
    'set medicine reminder',
    'set a reminder',
    'find a doctor',
    'find doctor',
    'forgot my medicine',
    'आपातकाल',
    'एम्बुलेंस',
    'सांस नहीं',
    'रिपोर्ट समझा',
    'दवा भूल',
    'डॉक्टर खोज',
    'पीरियड ट्रैक',
    'ওষুধ ভুলে',
    'রিপোর্ট বোঝান',
    'রিপোর্ট বুঝিয়ে',
    'ডাক্তার খুঁজুন',
    'ରିପୋର୍ଟ ବୁଝାନ୍ତୁ',
    'ଡାକ୍ତର ଖୋଜନ୍ତୁ',
    'மருத்துவரைத் தேடு',
    'அறிக்கையை விளக்கு',
    'డాక్టర్‌ను కనుగొనండి',
    'రిపోర్ట్ వివరించండి',
    'डॉक्टर शोधा',
    'रिपोर्ट समजावून',
    'औषध विसरलो',
    'मासिक पाळी',
  ]);
}

/**
 * Intelligent conversational intent engine + global confirmation & multi-step task router.
 */
export function detectIntent(rawText, memory = {}, currentFlow = 'home') {
  const cleanRaw = (rawText || '').trim();
  const text = cleanRaw.toLowerCase();
  if (!text) {
    return { intent: 'UNKNOWN', raw: rawText };
  }

  // 1. Emergency detection ALWAYS takes highest priority with NO confirmation
  const emergencyCheck = detectEmergency(text);
  if (emergencyCheck.isEmergency) {
    return {
      intent: 'EMERGENCY',
      matchedPhrase: emergencyCheck.matchedPhrase,
      raw: rawText,
    };
  }

  if (
    includesAny(text, [
      'emergency',
      'ambulance',
      'cannot breathe',
      "can't breathe",
      '108',
      '112',
      'urgent help',
      'आपातकाल',
      'एम्बुलेंस',
      'জরুরি',
      'ଜରୁରୀ',
      'அவசரம்',
      'అత్యవసరం',
      'आणीबाणी',
    ])
  ) {
    return { intent: 'EMERGENCY', raw: rawText };
  }

  // 2. Utility commands: REPEAT, CHANGE_LANGUAGE
  if (
    includesAny(text, [
      'repeat',
      'say again',
      'read aloud',
      'दोबारा बोलो',
      'पढ़कर सुनाओ',
      'আবার বলো',
      'পড়ে শোনাও',
      'ପୁଣି କୁହ',
      'வாசி',
      'చదువు',
      'पुन्हा सांगा',
    ])
  ) {
    return { intent: 'REPEAT', raw: rawText };
  }

  const isExplicitLanguageSwitchRequest = isExplicitLanguageSwitchCommand(text);
  const mentionedLanguage = findMentionedLanguage(text);

  // Language confirmation MUST run BEFORE language alias matching so "Yes, Hindi" / "हाँ हिन्दी" confirms cleanly
  if (currentFlow === 'language' && memory.pendingLanguageConfirm) {
    if (mentionedLanguage && mentionedLanguage !== memory.pendingLanguageConfirm) {
      return { intent: 'CHANGE_LANGUAGE', targetLanguage: mentionedLanguage, raw: rawText };
    }
    if (isAffirmative(text)) {
      return {
        intent: 'CHANGE_LANGUAGE',
        targetLanguage: memory.pendingLanguageConfirm,
        confirmLanguage: true,
        raw: rawText,
      };
    }
    if (isNegative(text) || isExplicitLanguageSwitchRequest) {
      return {
        intent: 'CHANGE_LANGUAGE',
        cancelLanguage: true,
        raw: rawText,
      };
    }
    if (mentionedLanguage === memory.pendingLanguageConfirm) {
      return { intent: 'CHANGE_LANGUAGE', targetLanguage: mentionedLanguage, raw: rawText };
    }
  }

  if (mentionedLanguage) {
    const wordCount = text.replace(/[.!?।,]+/g, ' ').trim().split(/\s+/).filter(Boolean).length;
    const hasLanguageCue =
      currentFlow === 'language' ||
      isExplicitLanguageSwitchRequest ||
      wordCount <= 4 ||
      includesAny(text, [
        'language',
        'speak',
        'talk',
        'switch',
        'change',
        'choose',
        'select',
        'continue',
        'use',
        'भाषा',
        'बोल',
        'बात',
        'बदल',
        'चुन',
        'में',
        'लैंग्वेज',
        'लँग्वेज',
        'ভাষা',
        'বল',
        'বদল',
        'ল্যাঙ্গুয়েজ',
        'ଭାଷା',
        'କୁହ',
        'ବଦଳ',
        'ଲାଙ୍ଗୁଏଜ',
        'மொழி',
        'பேசு',
        'மாற்று',
        'லாங்குவேஜ்',
        'భాష',
        'మాట్లాడ',
        'మార్చ',
        'లాంగ్వేజ్',
        'बोला',
        'निवडा',
        'मध्ये',
      ]);

    if (hasLanguageCue) {
      return { intent: 'CHANGE_LANGUAGE', targetLanguage: mentionedLanguage, raw: rawText };
    }
  }

  if (isExplicitLanguageSwitchRequest) {
    return { intent: 'CHANGE_LANGUAGE', raw: rawText };
  }

  const switchedTopic = looksLikeExplicitTaskSwitch(text);

  // 3. Global Confirmation Steps for active tasks (proceed only on YES; on NO ask again)
  if (!switchedTopic && memory.taskStep) {
    // Symptom confirmation
    if (memory.activeTask === 'SYMPTOM_CARE' && memory.taskStep === 'CONFIRM_SYMPTOM') {
      if (isAffirmative(text)) {
        return {
          intent: 'HEALTH_QUESTION',
          symptom: memory.lastSymptom || 'headache',
          confirmed: true,
          raw: rawText,
        };
      }
      if (isNegative(text)) {
        return { intent: 'HEALTH_QUESTION', declined: true, raw: rawText };
      }
    }

    // Report explainer confirmation
    if (memory.activeTask === 'REPORT_EXPLAINER' && memory.taskStep === 'CONFIRM_REPORT_EXPLAIN') {
      if (isAffirmative(text)) {
        return { intent: 'REPORT_EXPLAINER', confirmed: true, raw: rawText };
      }
      if (isNegative(text)) {
        return { intent: 'HOME', declinedFollowUp: true, raw: rawText };
      }
    }

    // Medicine check confirmation
    if (memory.activeTask === 'MEDICINE_CHECK' && memory.taskStep === 'CONFIRM_MEDICINE_CHECK') {
      if (isAffirmative(text)) {
        return { intent: 'MEDICINE_HELP', subAction: 'summary', confirmed: true, raw: rawText };
      }
      if (isNegative(text)) {
        return { intent: 'HOME', declinedFollowUp: true, raw: rawText };
      }
    }

    // Women's health multi-step flow
    if (memory.activeTask === 'WOMENS_HEALTH') {
      if (memory.taskStep === 'CONFIRM_WOMENS_START') {
        if (isAffirmative(text)) {
          return { intent: 'WOMENS_HEALTH', subAction: 'ask_last_period', raw: rawText };
        }
        if (isNegative(text)) {
          return { intent: 'HOME', declinedFollowUp: true, raw: rawText };
        }
      }
      if (memory.taskStep === 'ASK_LAST_PERIOD') {
        if (isNegative(text)) return { intent: 'HOME', declinedFollowUp: true, raw: rawText };
        return { intent: 'WOMENS_HEALTH', subAction: 'provide_last_period', raw: rawText };
      }
      if (memory.taskStep === 'CONFIRM_LAST_PERIOD') {
        if (isAffirmative(text)) {
          return { intent: 'WOMENS_HEALTH', subAction: 'confirm_last_period_yes', raw: rawText };
        }
        if (isNegative(text)) {
          return { intent: 'WOMENS_HEALTH', subAction: 'ask_last_period', raw: rawText };
        }
      }
      if (memory.taskStep === 'ASK_CYCLE_LENGTH') {
        if (isNegative(text)) return { intent: 'HOME', declinedFollowUp: true, raw: rawText };
        return { intent: 'WOMENS_HEALTH', subAction: 'provide_cycle_length', raw: rawText };
      }
      if (memory.taskStep === 'CONFIRM_CYCLE_LENGTH') {
        if (isAffirmative(text)) {
          return { intent: 'WOMENS_HEALTH', subAction: 'confirm_cycle_length_yes', raw: rawText };
        }
        if (isNegative(text)) {
          return { intent: 'WOMENS_HEALTH', subAction: 'ask_cycle_length', raw: rawText };
        }
      }
    }

    // Medicine reminder multi-step flow
    if (memory.activeTask === 'MEDICINE_REMINDER') {
      if (memory.taskStep === 'ASK_MED_NAME') {
        if (isNegative(text)) return { intent: 'HOME', declinedFollowUp: true, raw: rawText };
        return {
          intent: 'MEDICINE_REMINDER',
          subAction: 'provide_medicine_name',
          medicineName: cleanRaw
            .replace(/^(it is|medicine is|for|take)\s+/i, '')
            .replace(/[.!?]+$/, ''),
          raw: rawText,
        };
      }
      if (memory.taskStep === 'CONFIRM_MED_NAME') {
        if (isAffirmative(text)) {
          return { intent: 'MEDICINE_REMINDER', subAction: 'confirm_med_yes', raw: rawText };
        }
        if (isNegative(text)) {
          return { intent: 'MEDICINE_REMINDER', subAction: 'confirm_no', raw: rawText };
        }
      }
      if (memory.taskStep === 'ASK_REMINDER_TIME') {
        if (isNegative(text)) return { intent: 'HOME', declinedFollowUp: true, raw: rawText };
        return { intent: 'MEDICINE_REMINDER', subAction: 'provide_time', raw: rawText };
      }
      if (memory.taskStep === 'CONFIRM_REMINDER') {
        if (isAffirmative(text)) {
          return { intent: 'MEDICINE_REMINDER', subAction: 'confirm_yes', raw: rawText };
        }
        if (isNegative(text)) {
          return { intent: 'MEDICINE_REMINDER', subAction: 'confirm_no', raw: rawText };
        }
      }
    }

    // Find doctor multi-step flow
    if (memory.activeTask === 'FIND_DOCTOR') {
      const docIdx = extractDoctorIndex(text);
      const wantsBook = includesAny(text, [
        'book',
        'appointment',
        'बुक',
        'अपॉइंटमेंट',
        'বুক',
        'ବୁକ୍',
        'பதிவு',
        'బుక్',
      ]);

      if (docIdx !== null) {
        return {
          intent: 'DOCTOR_SEARCH',
          doctorType: memory.lastSelectedDoctorType || 'physician',
          area: memory.lastDoctorArea,
          doctorIndex: docIdx,
          confirmBooking: wantsBook,
          raw: rawText,
        };
      }

      if (Array.isArray(memory.lastDoctorList) && memory.lastDoctorList.length > 0) {
        const matchedDocIndex = memory.lastDoctorList.findIndex((d) =>
          text.includes(d.name.toLowerCase().replace('dr. ', '').replace('dr ', '').trim())
        );
        if (matchedDocIndex >= 0) {
          return {
            intent: 'DOCTOR_SEARCH',
            doctorType: memory.lastSelectedDoctorType || 'physician',
            area: memory.lastDoctorArea,
            doctorIndex: matchedDocIndex,
            confirmBooking: wantsBook,
            raw: rawText,
          };
        }
      }

      if (memory.lastDoctor) {
        const attr = extractDoctorAttributeQuestion(text);
        if (attr) {
          return { intent: 'DOCTOR_SEARCH', followUpAttribute: attr, raw: rawText };
        }
      }

      if (memory.taskStep === 'CONFIRM_SPECIALTY') {
        if (isAffirmative(text)) {
          return {
            intent: 'DOCTOR_SEARCH',
            doctorType: memory.lastSelectedDoctorType || 'physician',
            confirmedSpecialty: true,
            raw: rawText,
          };
        }
        if (isNegative(text)) {
          return { intent: 'DOCTOR_SEARCH', askSpecialtyAgain: true, raw: rawText };
        }
      }

      if (memory.taskStep === 'ASK_SPECIALTY') {
        for (const doc of DOCTOR_TYPE_PATTERNS) {
          if (includesAny(text, doc.phrases)) {
            return {
              intent: 'DOCTOR_SEARCH',
              doctorType: doc.type,
              area: extractArea(cleanRaw),
              raw: rawText,
            };
          }
        }
        if (!isNegative(text)) {
          return {
            intent: 'DOCTOR_SEARCH',
            doctorType: 'physician',
            area: extractArea(cleanRaw),
            raw: rawText,
          };
        }
      }

      if (memory.taskStep === 'ASK_AREA' && !isNegative(text)) {
        const cleanedArea = cleanRaw
          .replace(/^(in|near|at|around)\s+/i, '')
          .replace(/\s+(में|के पास|नजदीक|তে|এলাকায়|ରେ|ନିକଟରେ|ல்|அருகில்|లో|దగ్గర|मध्ये|जवळ)$/i, '')
          .replace(/[.!?।]+$/, '')
          .trim();
        return {
          intent: 'DOCTOR_SEARCH',
          doctorType: memory.lastSelectedDoctorType || 'physician',
          area: cleanedArea,
          isAreaFollowUp: true,
          raw: rawText,
        };
      }

      if (memory.taskStep === 'CONFIRM_DOCTOR_SEARCH') {
        if (isAffirmative(text)) {
          return {
            intent: 'DOCTOR_SEARCH',
            doctorType: memory.lastSelectedDoctorType || 'physician',
            area: memory.lastDoctorArea,
            confirmedSearch: true,
            raw: rawText,
          };
        }
        if (isNegative(text)) {
          return {
            intent: 'DOCTOR_SEARCH',
            doctorType: memory.lastSelectedDoctorType || 'physician',
            declinedSearchArea: true,
            raw: rawText,
          };
        }
      }

      if (
        (memory.taskStep === 'CONFIRM_BOOKING' && (wantsBook || isAffirmative(text))) ||
        (memory.taskStep === 'SELECT_DOCTOR' && wantsBook)
      ) {
        return {
          intent: 'DOCTOR_SEARCH',
          doctorType: memory.lastSelectedDoctorType || 'physician',
          area: memory.lastDoctorArea,
          confirmBooking: true,
          raw: rawText,
        };
      }

      if (memory.taskStep === 'SELECT_DOCTOR' && isAffirmative(text)) {
        return {
          intent: 'DOCTOR_SEARCH',
          doctorType: memory.lastSelectedDoctorType || 'physician',
          area: memory.lastDoctorArea,
          doctorIndex: -1,
          raw: rawText,
        };
      }
    }
  }

  // Follow-up attribute question even after booking completed ("Tell me the clinic name")
  if (memory.lastDoctor && !switchedTopic) {
    const attr = extractDoctorAttributeQuestion(text);
    if (attr) {
      return {
        intent: 'DOCTOR_SEARCH',
        followUpAttribute: attr,
        raw: rawText,
      };
    }
  }

  if (isNegative(text) && memory.taskStep && memory.taskStep !== 'NONE') {
    return { intent: 'HOME', declinedFollowUp: true, raw: rawText };
  }

  // 4. Context follow-up for remembered symptom ("what should I do?")
  if (
    memory.lastSymptom &&
    includesAny(text, [
      'what should i do',
      'what do i do',
      'what can i do',
      'how to treat',
      'tips',
      'advice',
      'tell me more',
      'क्या करूं',
      'क्या करूँ',
      'কি করব',
      'କଣ କରିବି',
      'என்ன செய்வது',
      'ఏం చేయాలి',
      'काय करू',
    ])
  ) {
    return {
      intent: 'HEALTH_QUESTION',
      symptom: memory.lastSymptom,
      confirmed: true,
      isFollowUp: true,
      raw: rawText,
    };
  }

  // 5. Medicine Reminder Intent
  if (
    includesAny(text, [
      'medicine reminder',
      'add medicine reminder',
      'set medicine reminder',
      'set a reminder',
      'add reminder',
      'remind me',
      'reminder',
      'रिमाइंडर',
      'याद दिला',
      'রিমাইন্ডার',
      'ରିମାଇଣ୍ଡର',
      'நினைவூட்டல்',
      'రిమైండర్',
      'रिमाइंडर',
    ])
  ) {
    const isTest = includesAny(text, ['test alert', 'test reminder', 'अलर्ट जाँचें', 'অ্যালার্ট পরীক্ষা', 'ଆଲର୍ଟ ଯାଞ୍ଚ']);
    const isWater = includesAny(text, ['water', 'पानी', 'জল', 'ପାଣି', 'தண்ணீர்', 'నీరు', 'पाणी']);
    if (isTest) return { intent: 'MEDICINE_HELP', subAction: 'test_alert', raw: rawText };
    if (isWater) return { intent: 'MEDICINE_HELP', subAction: 'quick_water_reminder', raw: rawText };
    return { intent: 'MEDICINE_REMINDER', subAction: 'start', raw: rawText };
  }

  // 6. Doctor search intent
  for (const doc of DOCTOR_TYPE_PATTERNS) {
    if (includesAny(text, doc.phrases)) {
      return {
        intent: 'DOCTOR_SEARCH',
        doctorType: doc.type,
        area: extractArea(cleanRaw),
        raw: rawText,
      };
    }
  }

  if (
    includesAny(text, [
      'find doctor',
      'find a doctor',
      'need a doctor',
      'see a doctor',
      'book appointment',
      'book doctor',
      'appointment',
      'doctor',
      'hospital',
      'clinic',
      'डॉक्टर',
      'ডাক্তার',
      'ଡାକ୍ତର',
      'மருத்துவர்',
      'డాక్టర్',
    ])
  ) {
    return {
      intent: 'DOCTOR_SEARCH',
      doctorType: null,
      area: extractArea(cleanRaw),
      raw: rawText,
    };
  }

  // 7. Report Explainer intent
  if (
    includesAny(text, [
      'report',
      'blood test',
      'blood report',
      'lab test',
      'lab report',
      'hemoglobin',
      'hb',
      'glucose',
      'sugar level',
      'platelet',
      'cholesterol',
      'रिपोर्ट',
      'जांच रिपोर्ट',
      'রিপোর্ট',
      'রক্ত পরীক্ষা',
      'ରିପୋର୍ଟ',
      'ରକ୍ତ ପରୀକ୍ଷା',
      'அறிக்கை',
      'రిపోర్ట్',
    ])
  ) {
    return {
      intent: 'REPORT_EXPLAINER',
      reportTerm: extractReportTerm(text),
      raw: rawText,
    };
  }

  // 8. Medicine Check / Forgot medicine
  if (
    includesAny(text, [
      'forgot my medicine',
      'forgot medicine',
      'missed dose',
      'medicine',
      'medicines',
      'tablet',
      'pill',
      'dose',
      'taken',
      'mark taken',
      'दवा',
      'दवाइयाँ',
      'गोली',
      'औषध',
      'औषधे',
      'गोळी',
      'ওষুধ',
      'ଟ্যাবଲେଟ୍',
      'ଔଷଧ',
      'மருந்து',
      'మందు',
      'మందులు',
    ])
  ) {
    const markTaken = includesAny(text, [
      'mark taken',
      'mark morning',
      'i took',
      'taken',
      'ले ली',
      'খেয়েছি',
      'ଖାଇଛି',
      'எடுத்தேன்',
      'వేసుకున్నాను',
      'घेतले',
    ]);
    return {
      intent: 'MEDICINE_HELP',
      subAction: markTaken ? 'mark_taken' : 'open_medicines',
      raw: rawText,
    };
  }

  // 9. Women's Health intent
  if (
    includesAny(text, [
      'women',
      "women's health",
      'womens health',
      'track my period',
      'period',
      'menstrual',
      'cycle',
      'cramps',
      'महिला',
      'पीरियड',
      'নারী স্বাস্থ্য',
      'পিরিয়ড',
      'ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ',
      'ମାସିକ',
      'பெண்கள் நலம்',
      'மாதவிடாய்',
      'మహిళా ఆరోగ్యం',
      'महिला आरोग्य',
      'पाळी',
    ])
  ) {
    return {
      intent: 'WOMENS_HEALTH',
      subAction: 'start',
      raw: rawText,
    };
  }

  // 10. Health Question / Symptom matching across all 7 languages
  for (const symptom of SYMPTOM_PATTERNS) {
    if (includesAny(text, symptom.phrases)) {
      return {
        intent: 'HEALTH_QUESTION',
        symptom: symptom.id,
        raw: rawText,
      };
    }
  }

  if (
    includesAny(text, [
      'health question',
      'not feeling well',
      'unwell',
      'sick',
      'symptom',
      'symptoms',
      'तबीयत',
      'लक्षण',
      'অসুস্থ',
      'লক্ষণ',
      'ଅସୁସ୍ଥ',
      'ଲକ୍ଷଣ',
      'உடல்நலம்',
      'ఆరోగ్యం',
      'आजारी',
      'लक्षणे',
    ])
  ) {
    return {
      intent: 'HEALTH_QUESTION',
      symptom: memory.lastSymptom || 'fever',
      raw: rawText,
    };
  }

  if (
    includesAny(text, [
      'new topic',
      'start over',
      'home',
      'मुख्य पृष्ठ',
      'होम',
      'नया विषय',
      'হোম',
      'নতুন বিষয়',
      'ମୁଖ୍ୟ ପୃଷ୍ଠା',
      'ନୂଆ ବିଷୟ',
      'புதிய தலைப்பு',
      'కొత్త విషయం',
      'नवीन विषय',
    ])
  ) {
    return { intent: 'HOME', raw: rawText };
  }

  return { intent: 'UNKNOWN', raw: rawText };
}
