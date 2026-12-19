import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AppLanguage, LANGUAGE_STORAGE_KEY } from './types';
import { formatUiText, UiKey } from './uiStrings';

export function getStoredLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'es';
  try {
    const raw = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (raw === 'es' || raw === 'en' || raw === 'ro') return raw;
  } catch {
    // ignore storage errors
  }
  return 'es';
}

interface I18nContextValue {
  lang: AppLanguage;
  setLang: (next: AppLanguage) => void;
  t: (key: UiKey, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'es',
  setLang: () => {},
  t: (key, params) => formatUiText('es', key, params),
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>(getStoredLanguage);

  const setLang = useCallback((next: AppLanguage) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const t = useCallback(
    (key: UiKey, params?: Record<string, string | number>) => formatUiText(lang, key, params),
    [lang]
  );

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
