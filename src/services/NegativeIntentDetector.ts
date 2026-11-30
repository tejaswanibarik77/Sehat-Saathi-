export const NEGATIVE_PHRASES: readonly string[] = [
  // English
  'no',
  'nope',
  'not now',
  'cancel',
  'skip',
  'wrong',
  'incorrect',
  // Hindi
  'नहीं',
  'ना',
  'गलत',
  'मत करो',
  // Bengali
  'না',
  'ভুল',
  // Odia
  'ନା',
  'ନାହିଁ',
  'ଭୁଲ',
  // Tamil
  'இல்லை',
  'வேண்டாம்',
  'தவறு',
  // Telugu
  'కాదు',
  'వద్దు',
  'తప్పు',
  // Marathi
  'नाही',
  'नको',
  'चूक',
  // Phonetic English rejections when SpeechRecognition is in a regional locale
  'नो',
  'कैंसल',
  'कॅन्सल',
  'নো',
  'ନୋ',
  'நோ',
  'నో',
];

export const NegativeIntentDetector = {
  isNegative(rawInput: string): boolean {
    const text = (rawInput || '').trim().toLowerCase();
    if (!text) return false;
    return NEGATIVE_PHRASES.some((phrase) => {
      const p = phrase.toLowerCase();
      if (/^[a-z]{2,4}$/.test(p)) {
        return new RegExp(`\\b${p}\\b`, 'i').test(text);
      }
      return text.includes(p);
    });
  },
};
