import React from 'react';
import { BookOpen, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-8 w-8 text-emerald-400" />
              <span className="text-xl font-bold">Titcha</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              La marketplace éducative qui connecte enseignants passionnés et élèves motivés au Cameroun. 
              Découvrez, apprenez et grandissez ensemble.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Mail className="h-4 w-4" />
                <span>contact@titcha.cm</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Phone className="h-4 w-4" />
                <span>+237 6XX XXX XXX</span>
              </div>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('search')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Trouver des cours
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('register')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Devenir enseignant
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {t('footer.about')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('faq')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {t('footer.faq')}
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {t('footer.contact')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('cgu')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {t('footer.terms')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('privacy')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {t('footer.privacy')}
                </button>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Centre d'aide
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Titcha. Tous droits réservés.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400 mt-4 md:mt-0">
              <MapPin className="h-4 w-4" />
              <span>Yaoundé, Cameroun</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}