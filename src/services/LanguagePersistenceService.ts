import { LanguageCode } from '../types/health';

const STORAGE_KEY = 'sehatsaathi_language';
const SUPPORTED_LANGUAGES: readonly LanguageCode[] = ['en', 'hi', 'bn', 'or', 'ta', 'te', 'mr'];

export const LanguagePersistenceService = {
  isSupported(code: string | null | undefined): code is LanguageCode {
    return Boolean(code && SUPPORTED_LANGUAGES.includes(code as LanguageCode));
  },

  getLanguage(): LanguageCode | null {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return this.isSupported(raw) ? raw : null;
    } catch {
      return null;
    }
  },

  saveLanguage(code: LanguageCode): void {
    try {
      sessionStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  },

  clearLanguage(): void {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  },
};
