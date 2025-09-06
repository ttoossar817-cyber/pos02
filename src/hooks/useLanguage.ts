import { useState } from 'react';
import { Language } from '../types';
import { translations } from '../utils/translations';

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>('fr');
  
  const t = (key: keyof typeof translations.fr): string => {
    return translations[language][key] || key;
  };
  
  const toggleLanguage = () => {
    setLanguage(prev => prev === 'fr' ? 'ar' : 'fr');
  };
  
  return { language, t, toggleLanguage };
};
