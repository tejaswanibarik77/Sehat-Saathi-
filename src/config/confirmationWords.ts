import { LanguageCode } from '../types/health';

export interface LanguageConfirmationConfig {
  yesWords: string[];
  noWords: string[];
}

export const CONFIRMATION_WORDS: Record<LanguageCode, LanguageConfirmationConfig> = {
  en: {
    yesWords: [
      'yes',
      'yeah',
      'yep',
      'okay',
      'ok',
      'sure',
      'continue',
      'proceed',
      'correct',
      'confirm',
      'go ahead',
      'please do',
      'book it',
      'book appointment',
    ],
    noWords: ['no', 'nope', 'cancel', 'stop', 'go back', 'not now', 'skip', 'wrong'],
  },
  hi: {
    yesWords: [
      'हाँ',
      'हां',
      'हाँ जी',
      'हां जी',
      'ठीक है',
      'जी',
      'सही है',
      'सही',
      'आगे बढ़ो',
      'continue',
    ],
    noWords: ['नहीं', 'नही', 'गलत', 'वापस', 'रद्द करो', 'cancel'],
  },
  bn: {
    yesWords: ['হ্যাঁ', 'হ্যা', 'ঠিক আছে', 'ঠিক', 'হ্যাঁ ঠিক আছে'],
    noWords: ['না', 'ভুল', 'বাতিল'],
  },
  or: {
    yesWords: ['ହଁ', 'ଠିକ ଅଛି', 'ଠିକ୍ ଅଛି', 'ଠିକ', 'ଠିକ୍'],
    noWords: ['ନା', 'ବାତିଲ', 'ବାତିଲ୍', 'ଭୁଲ', 'ଭୁଲ୍'],
  },
  ta: {
    yesWords: ['ஆம்', 'சரி', 'சரிங்க', 'ஓகே'],
    noWords: ['இல்லை', 'வேண்டாம்', 'தவறு'],
  },
  te: {
    yesWords: ['అవును', 'సరే', 'ఓకే'],
    noWords: ['కాదు', 'వద్దు', 'తప్పు'],
  },
  mr: {
    yesWords: ['हो', 'होय', 'ठीक आहे', 'बरोबर'],
    noWords: ['नाही', 'चूक', 'रद्द करा'],
  },
};

function isAsciiPhrase(phrase: string): boolean {
  return /^[\x20-\x7E]+$/.test(phrase);
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchesConfirmationPhrase(normalizedText: string, phrase: string): boolean {
  const normPhrase = phrase.trim().toLowerCase().normalize('NFC');
  if (!normPhrase) return false;

  if (isAsciiPhrase(normPhrase)) {
    // Word-boundary partial phrase match so "ok" does not match "book" and "no" does not match "afternoon"
    const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegex(normPhrase)}([^a-z0-9]|$)`, 'i');
    return pattern.test(normalizedText);
  }

  // Case-insensitive partial phrase matching for regional Unicode scripts
  return normalizedText.includes(normPhrase);
}

function getWordListForLanguage(
  lang: LanguageCode | undefined,
  kind: 'yesWords' | 'noWords'
): string[] {
  if (lang && CONFIRMATION_WORDS[lang]) {
    const primary = CONFIRMATION_WORDS[lang][kind];
    if (lang === 'en') return primary;
    // Include English fallback alongside the selected regional language
    return [...primary, ...CONFIRMATION_WORDS.en[kind]];
  }
  return Object.values(CONFIRMATION_WORDS).flatMap((cfg) => cfg[kind]);
}

export function isConfirmationYes(input: string, lang?: LanguageCode): boolean {
  const normalized = (input || '').trim().toLowerCase().normalize('NFC');
  if (!normalized) return false;
  const words = getWordListForLanguage(lang, 'yesWords');
  return words.some((word) => matchesConfirmationPhrase(normalized, word));
}

export function isConfirmationNo(input: string, lang?: LanguageCode): boolean {
  const normalized = (input || '').trim().toLowerCase().normalize('NFC');
  if (!normalized) return false;
  const words = getWordListForLanguage(lang, 'noWords');
  return words.some((word) => matchesConfirmationPhrase(normalized, word));
}
