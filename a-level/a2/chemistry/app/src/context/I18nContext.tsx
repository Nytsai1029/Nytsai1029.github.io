import React, { createContext, useCallback, useContext } from 'react';
import { UI_STRINGS } from '../data/i18nStrings';
import type { BilingualText, Locale } from '../types/chemistry';
import { useStorage } from './StorageContext';

interface I18nContextValue {
  lang: Locale;
  setLang: (lang: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  pick: (text: BilingualText) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang, setLang } = useStorage();

  const t = useCallback(
    (key: string, params?: Record<string, string | number>): string => {
      const table = UI_STRINGS[lang] ?? UI_STRINGS.zh;
      let str = table[key] ?? UI_STRINGS.zh[key] ?? key;
      if (params) {
        Object.entries(params).forEach(([k, v]) => {
          str = str.split(`{${k}}`).join(String(v));
        });
      }
      return str;
    },
    [lang]
  );

  const pick = useCallback((text: BilingualText) => text[lang] || text.zh || text.en, [lang]);

  return <I18nContext.Provider value={{ lang, setLang, t, pick }}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
