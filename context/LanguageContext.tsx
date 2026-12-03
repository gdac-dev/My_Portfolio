import React, { createContext, useContext, useCallback, useEffect } from 'react';
import { useRouter } from 'next/router';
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

// The language comes from the URL ("/" = French, "/en" = English, see i18n in next.config),
// so the server renders each language and search engines can index both.
export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const locale: Locale = router.locale === 'en' ? 'en' : 'fr';

  // Keep <html lang> right after switching language without a reload.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // One-time move of the choice saved by the previous version of the site (localStorage)
  // into the cookie, so the visitor's next visit to "/" opens in that language.
  useEffect(() => {
    try {
      const saved = localStorage.getItem('portfolio-lang');
      if (saved === 'en' || saved === 'fr') {
        if (!document.cookie.includes('NEXT_LOCALE=')) {
          document.cookie = `NEXT_LOCALE=${saved}; path=/; max-age=31536000; SameSite=Lax`;
        }
        localStorage.removeItem('portfolio-lang');
      }
    } catch {}
  }, []);

  const setLocale = useCallback(
    (newLocale: Locale) => {
      // Remember the choice: Next.js reads this cookie when a visitor comes back to "/".
      document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;
      router.push({ pathname: router.pathname, query: router.query }, undefined, {
        locale: newLocale,
        scroll: false,
      });
    },
    [router]
  );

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
