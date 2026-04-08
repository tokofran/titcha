import { useState, useEffect, createContext, useContext } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  fr: {
    'nav.home': 'Accueil',
    'nav.search': 'Rechercher',
    'nav.login': 'Connexion',
    'nav.register': 'S\'inscrire',
    'nav.dashboard': 'Tableau de bord',
    'nav.profile': 'Mon profil',
    'nav.messages': 'Messages',
    'nav.logout': 'Déconnexion',
    'nav.create_course': 'Créer un cours',
    'hero.title': 'Trouvez le cours parfait avec le bon enseignant',
    'hero.subtitle': 'Marketplace éducative camerounaise qui connecte enseignants passionnés et élèves motivés.',
    'search.placeholder': 'Que souhaitez-vous apprendre ?',
    'course.book': 'Réserver',
    'course.price': 'FCFA',
    'footer.about': 'À propos',
    'footer.contact': 'Contact',
    'footer.faq': 'FAQ',
    'footer.privacy': 'Confidentialité',
    'footer.terms': 'CGU'
  },
  en: {
    'nav.home': 'Home',
    'nav.search': 'Search',
    'nav.login': 'Login',
    'nav.register': 'Sign up',
    'nav.dashboard': 'Dashboard',
    'nav.profile': 'My profile',
    'nav.messages': 'Messages',
    'nav.logout': 'Logout',
    'nav.create_course': 'Create course',
    'hero.title': 'Find the perfect course with the right teacher',
    'hero.subtitle': 'Cameroonian educational marketplace connecting passionate teachers and motivated students.',
    'search.placeholder': 'What would you like to learn?',
    'course.book': 'Book',
    'course.price': 'FCFA',
    'footer.about': 'About',
    'footer.contact': 'Contact',
    'footer.faq': 'FAQ',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms'
  },
  es: {
    'nav.home': 'Inicio',
    'nav.search': 'Buscar',
    'nav.login': 'Iniciar sesión',
    'nav.register': 'Registrarse',
    'nav.dashboard': 'Panel',
    'nav.profile': 'Mi perfil',
    'nav.messages': 'Mensajes',
    'nav.logout': 'Cerrar sesión',
    'nav.create_course': 'Crear curso',
    'hero.title': 'Encuentra el curso perfecto con el profesor adecuado',
    'hero.subtitle': 'Marketplace educativo camerunés que conecta profesores apasionados y estudiantes motivados.',
    'search.placeholder': '¿Qué te gustaría aprender?',
    'course.book': 'Reservar',
    'course.price': 'FCFA',
    'footer.about': 'Acerca de',
    'footer.contact': 'Contacto',
    'footer.faq': 'FAQ',
    'footer.privacy': 'Privacidad',
    'footer.terms': 'Términos'
  }
};

export const useLanguageProvider = () => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>({
    code: 'fr',
    name: 'Français',
    flag: '🇫🇷'
  });

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
      const lang = JSON.parse(savedLanguage);
      setCurrentLanguage(lang);
    }
  }, []);

  const setLanguage = (language: Language) => {
    setCurrentLanguage(language);
    localStorage.setItem('language', JSON.stringify(language));
  };

  const t = (key: string): string => {
    return translations[currentLanguage.code][key] || key;
  };

  return {
    currentLanguage,
    setLanguage,
    t
  };
};

export { LanguageContext };