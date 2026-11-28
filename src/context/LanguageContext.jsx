import { useEffect, useMemo, useState } from 'react';
import { portfolioContent } from '../data/portfolio';
import { LanguageContext } from './LanguageState';

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('portfolio-language') === 'de' ? 'de' : 'en');

  const value = useMemo(() => {
    const content = portfolioContent[language] || portfolioContent.en;

    return {
      content,
      language,
      toggleLanguage: () => setLanguage((current) => current === 'en' ? 'de' : 'en'),
    };
  }, [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('portfolio-language', language);
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
