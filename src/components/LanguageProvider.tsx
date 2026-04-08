import React from 'react';
import { LanguageContext, useLanguageProvider } from '../hooks/useLanguage';

interface LanguageProviderProps {
  children: React.ReactNode;
}

export default function LanguageProvider({ children }: LanguageProviderProps) {
  const language = useLanguageProvider();
  
  return (
    <LanguageContext.Provider value={language}>
      {children}
    </LanguageContext.Provider>
  );
}