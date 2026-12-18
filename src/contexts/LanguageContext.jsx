import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { defaultLanguage, languages, translations } from '../i18n';

const STORAGE_KEY = 'site-lang';
const LanguageContext = createContext();

const getInitialLanguage = () => {
  if (typeof window === 'undefined') return defaultLanguage;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return languages.includes(stored) ? stored : defaultLanguage;
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(getInitialLanguage);

  const t = translations[lang] ?? translations[defaultLanguage];
  const dir = t.dir;
  const isRtl = dir === 'rtl';

  useEffect(() => {
    const root = window.document.documentElement;
    root.lang = lang;
    root.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Storage can be unavailable in private mode; language still works for this visit.
    }
  }, [lang, dir]);

  const setLang = useCallback((next) => {
    if (languages.includes(next)) setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const value = useMemo(
    () => ({ lang, dir, isRtl, t, setLang, toggleLang }),
    [lang, dir, isRtl, t, setLang, toggleLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
