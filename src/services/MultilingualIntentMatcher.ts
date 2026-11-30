import { FlowId, LanguageCode } from '../types/health';
import { detectEmergency } from '../utils/emergencyDetector';
import { detectIntent, DetectedIntentResult } from '../utils/intentEngine';
import { NegativeIntentDetector } from './NegativeIntentDetector';
import { PositiveIntentDetector } from './PositiveIntentDetector';

const CHANGE_LANGUAGE_COMMANDS: readonly string[] = [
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
];

const CHANGE_LANGUAGE_PATTERNS: readonly RegExp[] = [
  /^languages?$/i,
  /\b(change|switch|choose|select|set|pick|use|different|another|other)\b.*\blanguages?\b/i,
  /\blanguages?\b.*\b(change|switch|setup|settings|option|menu|select)\b/i,
  /^(भाषा|ভাষা|ଭାଷା|மொழி|భాష)$/i,
];

export const MultilingualIntentMatcher = {
  isPositive(text: string): boolean {
    return PositiveIntentDetector.isPositive(text);
  },

  isNegative(text: string): boolean {
    return NegativeIntentDetector.isNegative(text);
  },

  isEmergency(text: string): boolean {
    return detectEmergency(text).isEmergency;
  },

  isChangeLanguageCommand(rawText: string): boolean {
    const text = (rawText || '').trim().toLowerCase();
    if (!text) return false;
    if (CHANGE_LANGUAGE_COMMANDS.some((phrase) => text.includes(phrase.toLowerCase()))) {
      return true;
    }
    return CHANGE_LANGUAGE_PATTERNS.some((pattern) => pattern.test(text));
  },

  match(
    rawText: string,
    memory: Record<string, unknown> = {},
    currentFlow: FlowId = 'home',
    _language?: LanguageCode
  ): DetectedIntentResult {
    const delegated = detectIntent(rawText, memory, currentFlow);
    if (delegated.intent === 'CHANGE_LANGUAGE' || delegated.intent === 'EMERGENCY') {
      return delegated;
    }
    if (this.isChangeLanguageCommand(rawText)) {
      if (currentFlow === 'language' && memory.pendingLanguageConfirm) {
        return { intent: 'CHANGE_LANGUAGE', cancelLanguage: true, raw: rawText };
      }
      return { intent: 'CHANGE_LANGUAGE', raw: rawText };
    }
    return delegated;
  },
};
