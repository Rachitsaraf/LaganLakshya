
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type Language = 'en' | 'hi';

type LanguageProviderProps = {
  children: ReactNode;
  defaultLanguage?: Language;
  storageKey?: string;
};

type LanguageProviderState = {
  language: Language;
  languageSelected: boolean;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
};

const initialState: LanguageProviderState = {
  language: 'hi',
  languageSelected: false,
  setLanguage: () => null,
  toggleLanguage: () => null,
};

const LanguageProviderContext = createContext<LanguageProviderState>(initialState);

export function LanguageProvider({
  children,
  defaultLanguage = 'hi',
  storageKey = 'lakshya-ui-language',
  ...props
}: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(defaultLanguage);
  const [languageSelected, setLanguageSelected] = useState<boolean>(false);

  useEffect(() => {
    const storedLanguage = localStorage.getItem(storageKey) as Language | null;
    if (storedLanguage) {
      setLanguageState(storedLanguage);
      setLanguageSelected(true);
    }
  }, [storageKey]);

  const setLanguage = (lang: Language) => {
    localStorage.setItem(storageKey, lang);
    setLanguageState(lang);
    setLanguageSelected(true);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => {
        const newLang = prev === 'en' ? 'hi' : 'en';
        localStorage.setItem(storageKey, newLang);
        return newLang;
    });
  };

  const value = {
    language,
    languageSelected,
    setLanguage,
    toggleLanguage,
  };

  return (
    <LanguageProviderContext.Provider {...props} value={value}>
      {children}
    </LanguageProviderContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageProviderContext);

  if (context === undefined)
    throw new Error('useLanguage must be used within a LanguageProvider');

  return context;
};
