import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const LangContext = createContext(null);

function initialLang() {
  try { return localStorage.getItem('wafi-lang') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; }
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('wafi-lang', lang); } catch (e) {}
  }, [lang]);

  const value = useMemo(() => ({
    lang,
    toggle: () => setLang((l) => (l === 'ar' ? 'en' : 'ar')),
    // t({ar, en}) picks the current language; plain strings pass through.
    t: (x) => (x && typeof x === 'object' ? x[lang] ?? x.ar : x),
  }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

export function formatDate(iso, lang) {
  try {
    return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-IQ-u-nu-latn' : 'en-GB',
      { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));
  } catch (e) { return iso; }
}

export function useTitle(title) {
  useEffect(() => { if (title) document.title = title; }, [title]);
}
