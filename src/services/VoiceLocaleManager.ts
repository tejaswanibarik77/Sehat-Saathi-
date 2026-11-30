import { LanguageCode } from '../types/health';

export const VOICE_LOCALE_MAP: Record<LanguageCode, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  bn: 'bn-IN',
  or: 'or-IN',
  ta: 'ta-IN',
  te: 'te-IN',
  mr: 'mr-IN',
};

export const VoiceLocaleManager = {
  getLocale(language: LanguageCode): string {
    return VOICE_LOCALE_MAP[language] || 'en-IN';
  },

  getBaseCode(language: LanguageCode): string {
    return this.getLocale(language).split('-')[0].toLowerCase();
  },

  findBestVoice(
    voices: SpeechSynthesisVoice[],
    language: LanguageCode
  ): SpeechSynthesisVoice | undefined {
    const targetLocale = this.getLocale(language).toLowerCase();
    const baseLang = this.getBaseCode(language);
    return (
      voices.find((v) => v.lang.toLowerCase() === targetLocale) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(`${baseLang}-`)) ||
      voices.find((v) => v.lang.toLowerCase() === baseLang)
    );
  },

  formatDate(date: Date, language: LanguageCode): string {
    const locale = this.getLocale(language);
    try {
      return date.toLocaleDateString(locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return date.toISOString().slice(0, 10);
    }
  },
};
