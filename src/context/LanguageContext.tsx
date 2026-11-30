import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { LanguagePersistenceService } from '../services/LanguagePersistenceService';
import { TranslationService } from '../services/TranslationService';
import { VoiceLocaleManager } from '../services/VoiceLocaleManager';
import { LanguageCode } from '../types/health';

interface LanguageContextValue {
  language: LanguageCode;
  hasPersistedLanguage: boolean;
  locale: string;
  setLanguage: (code: LanguageCode) => void;
  clearLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const initialPersisted = LanguagePersistenceService.getLanguage();
  const [language, setLanguageState] = useState<LanguageCode>(initialPersisted ?? 'en');
  const [hasPersistedLanguage, setHasPersistedLanguage] = useState<boolean>(
    Boolean(initialPersisted)
  );

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageState(code);
    setHasPersistedLanguage(true);
    LanguagePersistenceService.saveLanguage(code);
  }, []);

  const clearLanguage = useCallback(() => {
    setHasPersistedLanguage(false);
    LanguagePersistenceService.clearLanguage();
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      hasPersistedLanguage,
      locale: VoiceLocaleManager.getLocale(language),
      setLanguage,
      clearLanguage,
    }),
    [clearLanguage, hasPersistedLanguage, language, setLanguage]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return {
    ...ctx,
    langConfig: TranslationService.getLanguageConfig(ctx.language),
    voiceLabels: TranslationService.getVoiceLabels(ctx.language),
    convStrings: TranslationService.getConversationStrings(ctx.language),
    tapCommands: TranslationService.getTapCommands(ctx.language),
  };
}
