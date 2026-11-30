import { EmergencyDetectionResult } from '../types/health';

interface TriggerGroup {
  category: NonNullable<EmergencyDetectionResult['category']>;
  phrases: string[];
}

const EMERGENCY_TRIGGERS: TriggerGroup[] = [
  {
    category: 'cardiac',
    phrases: [
      'chest pain',
      'chest tightness',
      'pain in chest',
      'heart attack',
      'crushing pain',
      'left arm pain',
      'सीने में दर्द',
      'छाती में दर्द',
      'छातीत दुखणे',
      'மார்பு வலி',
      'ఛాతీ నొప్పి',
      'বুকে ব্যথা',
      'ଛାତିରେ ଯନ୍ତ୍ରଣା',
      'ଛାତି ଦରଜ',
    ],
  },
  {
    category: 'breathing',
    phrases: [
      'cant breathe',
      "can't breathe",
      'cannot breathe',
      'difficulty breathing',
      'trouble breathing',
      'shortness of breath',
      'gasping',
      'suffocating',
      'सांस लेने में तकलीफ',
      'सांस नहीं आ रही',
      'सांस नहीं ले पा रहा',
      'सांस नहीं ले पा रही',
      'दम घुटना',
      'শ্বাসকষ্ট',
      'শ্বাস নিতে পারছি না',
      'மூச்சுத் திணறல்',
      'மூச்சு விட முடியவில்லை',
      'శ్వాస తీసుకోవడంలో ఇబ్బంది',
      'శ్వాస తీసుకోలేకపోతున్నాను',
      'ନିଶ୍ୱାସ ନେବାରେ କଷ୍ଟ',
      'ନିଶ୍ୱାସ ନେଇପାରୁନାହିଁ',
      'ଶ୍ୱାସକଷ୍ଟ',
      'श्वास घेता येत नाही',
    ],
  },
  {
    category: 'unconscious',
    phrases: [
      'unconscious',
      'fainted',
      'fainting',
      'passed out',
      'not waking up',
      'unresponsive',
      'collapsed',
      'बेहोश',
      'चक्कर आकर गिर',
      'मूर्च्छा',
      'অজ্ঞান',
      'மயக்கம்',
      'స్పృహ కోల్పోయారు',
      'ଅଚେତ',
      'ବେହୋସ',
    ],
  },
  {
    category: 'bleeding',
    phrases: [
      'severe bleeding',
      'heavy bleeding',
      'bleeding heavily',
      'wont stop bleeding',
      "won't stop bleeding",
      'vomiting blood',
      'coughing blood',
      'तेज खून',
      'खून नहीं रुक',
      'अतिरिक्त रक्तस्राव',
      'রক্তপাত',
      'கடுமையான இரத்தப்போக்கு',
      'తీవ్రమైన రక్తస్రావం',
      'ଅଧିକ ରକ୍ତସ୍ରାବ',
    ],
  },
  {
    category: 'stroke_seizure',
    phrases: [
      'seizure',
      'fits',
      'convulsion',
      'stroke',
      'face drooping',
      'slurred speech',
      'sudden weakness one side',
      'दौरा पड़ना',
      'मिर्गी',
      'लकवा',
      'খিঁচুনি',
      'வலிப்பு',
      'పక్షవాతం',
      'ବାତ ମାରିବା',
    ],
  },
  {
    category: 'poison_allergy',
    phrases: [
      'swelling of throat',
      'throat closing',
      'swelling face lips',
      'poison',
      'poisoning',
      'swallowed chemical',
      'snake bite',
      'जहर',
      'सांप ने काटा',
      'गले में सूजन',
      'ବିଷ',
      'ସାପ କାମୁଡ଼ିବା',
    ],
  },
  {
    category: 'crisis',
    phrases: [
      'suicide',
      'kill myself',
      'end my life',
      'hurt myself',
      'self harm',
      'self-harm',
      'आत्महत्या',
      'खुद को नुकसान',
      'ଆତ୍ମହତ୍ୟା',
    ],
  },
  {
    category: 'emergency_call',
    phrases: [
      'emergency',
      'ambulance',
      'urgent help',
      'call 112',
      'call 108',
      'आपातकाल',
      'एम्बुलेंस',
      'জরুরি',
      'অ্যাম্বুলেন্স',
      'ଜରୁରୀ',
      'ଆମ୍ବୁଲାନ୍ସ',
      'அவசரம்',
      'ஆம்புலன்ஸ்',
      'అత్యవసరం',
      'అంబులెన్స్',
      'आणीबाणी',
      'अ‍ॅम्ब्युलन्स',
    ],
  },
];

export function detectEmergency(rawInput: string): EmergencyDetectionResult {
  const normalized = rawInput.trim().toLowerCase();
  if (!normalized) {
    return { isEmergency: false };
  }

  for (const group of EMERGENCY_TRIGGERS) {
    for (const phrase of group.phrases) {
      if (normalized.includes(phrase.toLowerCase())) {
        return {
          isEmergency: true,
          matchedPhrase: phrase,
          category: group.category,
        };
      }
    }
  }

  return { isEmergency: false };
}
