import React, { createContext, useContext, useEffect, useCallback, useSyncExternalStore } from 'react';
import en from '@/locales/en.json';
import fr from '@/locales/fr.json';

type Locale = 'en' | 'fr';

const translations: Record<Locale, Record<string, any>> = { en, fr };

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => any;
}

const LanguageContext = createContext<LanguageContextType>({
  locale: 'fr',
  setLocale: () => {},
  t: () => '',
});

export const useLanguage = () => useContext(LanguageContext);

// The saved language lives in localStorage (French by default, also on the server).
// React subscribes to it as an external store so the first browser render stays in sync.
const LANG_EVENT = 'portfolio-lang-change';
let memoryLocale: Locale = 'fr'; // fallback when storage is blocked

const subscribe = (onChange: () => void) => {
  window.addEventListener(LANG_EVENT, onChange);
  window.addEventListener('storage', onChange); // other tabs
  return () => {
    window.removeEventListener(LANG_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
};
const getSnapshot = (): Locale => {
  try {
    const saved = localStorage.getItem('portfolio-lang');
    if (saved === 'en' || saved === 'fr') return saved;
  } catch {}
  return memoryLocale;
};
const getServerSnapshot = (): Locale => 'fr';

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Keep <html lang> in sync for screen readers, translation tools and SEO.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((newLocale: Locale) => {
    memoryLocale = newLocale;
    try {
      localStorage.setItem('portfolio-lang', newLocale);
    } catch {}
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  const t = useCallback(
    (key: string): any => {
      const keys = key.split('.');
      let value: any = translations[locale];
      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = value[k];
        } else {
          return key; // fallback to key if not found
        }
      }
      return value;
    },
    [locale]
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
