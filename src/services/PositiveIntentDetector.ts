export const POSITIVE_PHRASES: readonly string[] = [
  // English
  'yes',
  'yeah',
  'yep',
  'ok',
  'okay',
  'correct',
  'sure',
  'right',
  'confirm',
  'go ahead',
  'please do',
  'book it',
  'book appointment',
  // Hindi
  'हाँ',
  'हां',
  'जी',
  'जी हाँ',
  'ठीक है',
  'सही है',
  'बिल्कुल',
  // Bengali
  'হ্যাঁ',
  'ঠিক আছে',
  'অবশ্যই',
  // Odia
  'ହଁ',
  'ଠିକ୍ ଅଛି',
  'ହଉ',
  'ଠିକ୍',
  // Tamil
  'ஆம்',
  'சரி',
  'நிச்சயமாக',
  // Telugu
  'అవును',
  'సరే',
  // Marathi
  'हो',
  'होय',
  'ठीक आहे',
  // Phonetic English confirmations when SpeechRecognition is in a regional locale
  'यस',
  'येस',
  'ओके',
  'ইয়েস',
  'ওকে',
  'ୟେସ୍',
  'ଓକେ',
  'எஸ்',
  'ஓகே',
  'యెస్',
  'ఓకే',
];

export const PositiveIntentDetector = {
  isPositive(rawInput: string): boolean {
    const text = (rawInput || '').trim().toLowerCase();
    if (!text) return false;
    return POSITIVE_PHRASES.some((phrase) => {
      const p = phrase.toLowerCase();
      // For short 2-3 char ASCII words like "ok", ensure word boundary so "book" isn't treated as "ok"
      if (/^[a-z]{2,4}$/.test(p)) {
        return new RegExp(`\\b${p}\\b`, 'i').test(text);
      }
      return text.includes(p);
    });
  },
};
