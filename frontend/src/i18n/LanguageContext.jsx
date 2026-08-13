import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from './translations';

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (k) => k,
});

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('tutellus_lang') : null;
    return saved || 'en';
  });

  useEffect(() => {
    localStorage.setItem('tutellus_lang', lang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const setLang = (l) => setLangState(l);
  const toggle = () => setLangState((p) => (p === 'en' ? 'es' : 'en'));

  const t = (key) => {
    const dict = translations[lang] || translations.en;
    // Support dot-notation lookups: e.g. "hero.title"
    const value = key.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), dict);
    if (value === undefined) {
      // Fallback to English
      const en = key.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), translations.en);
      return en !== undefined ? en : key;
    }
    return value;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
