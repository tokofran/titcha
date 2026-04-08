import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, HelpCircle } from 'lucide-react';

interface FAQPageProps {
  onNavigate: (page: string) => void;
}

export default function FAQPage({ onNavigate }: FAQPageProps) {
  const [openItems, setOpenItems] = useState<string[]>(['1']);
  const [searchQuery, setSearchQuery] = useState('');

  const faqData = [
    {
      id: '1',
      category: 'Général',
      question: 'Comment fonctionne Titcha ?',
      answer: 'Titcha est une marketplace éducative qui connecte enseignants et élèves au Cameroun. Les enseignants créent des annonces de cours avec leurs disponibilités et tarifs, les élèves peuvent rechercher, comparer et réserver les cours qui les intéressent. Tous les paiements sont sécurisés et transitent par notre plateforme.'
    },
    {
      id: '2',
      category: 'Inscription',
      question: 'Comment créer un compte ?',
      answer: 'Cliquez sur "S\'inscrire" en haut de la page, choisissez votre type de compte (élève ou enseignant), remplissez vos informations personnelles et validez votre email. Pour les enseignants, une vérification supplémentaire peut être demandée.'
    },
    {
      id: '3',
      category: 'Enseignants',
      question: 'Comment publier une annonce de cours ?',
      answer: 'Une fois connecté en tant qu\'enseignant, cliquez sur "Créer un cours" dans votre tableau de bord. Remplissez les informations du cours (titre, description, matière, niveau, prix, etc.), ajoutez des photos et définissez vos créneaux de disponibilité.'
    },
    {
      id: '4',
      category: 'Élèves',
      question: 'Comment réserver un cours ?',
      answer: 'Utilisez la barre de recherche pour trouver des cours, filtrez selon vos critères, consultez les profils des enseignants et cliquez sur "Réserver" sur le cours qui vous intéresse. Choisissez un créneau disponible et procédez au paiement sécurisé.'
    },
    {
      id: '5',
      category: 'Paiements',
      question: 'Quels sont les moyens de paiement acceptés ?',
      answer: 'Nous acceptons les cartes bancaires (Visa, Mastercard), Mobile Money (Orange Money, MTN Mobile Money) et les virements bancaires. Tous les paiements sont sécurisés par nos partenaires de paiement. Les enseignants reçoivent leurs paiements chaque semaine, déduction faite de notre commission.'
    },
    {
      id: '6',
      category: 'Paiements',
      question: 'Quelle est votre commission ?',
      answer: 'Notre commission est de 10% sur chaque transaction. Cette commission nous permet de maintenir la plateforme, assurer la sécurité des paiements et fournir un support client de qualité.'
    },
    {
      id: '7',
      category: 'Annulations',
      question: 'Puis-je annuler un cours réservé ?',
      answer: 'Oui, vous pouvez annuler un cours jusqu\'à 24h avant le début. L\'annulation est gratuite et vous serez remboursé intégralement. Pour les annulations de dernière minute, des frais peuvent s\'appliquer selon la politique de l\'enseignant.'
    },
    {
      id: '8',
      category: 'Support',
      question: 'Comment contacter le support ?',
      answer: 'Vous pouvez nous contacter via le formulaire de contact, par email à support@titcha.cm ou par téléphone au +237 6XX XXX XXX. Notre équipe support est disponible du lundi au vendredi de 8h à 18h.'
    },
    {
      id: '9',
      category: 'Sécurité',
      question: 'Comment vérifiez-vous les enseignants ?',
      answer: 'Tous nos enseignants passent par un processus de vérification incluant la validation de leur identité, de leurs diplômes et de leur expérience. Nous vérifions également les avis et évaluations pour maintenir un haut niveau de qualité.'
    },
    {
      id: '10',
      category: 'Technique',
      question: 'Que faire si j\'ai des problèmes techniques ?',
      answer: 'Pour les cours en ligne, assurez-vous d\'avoir une connexion internet stable et un navigateur à jour. Si vous rencontrez des difficultés, contactez notre support technique qui vous aidera à résoudre le problème rapidement.'
    }
  ];

  const categories = [...new Set(faqData.map(item => item.category))];

  const toggleItem = (id: string) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const filteredFAQ = faqData.filter(item =>
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <HelpCircle className="h-16 w-16 text-emerald-200 mx-auto mb-6" />
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Questions fréquentes
            </h1>
            <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
              Trouvez rapidement les réponses à vos questions sur Titcha
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher dans la FAQ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-lg"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSearchQuery('')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                searchQuery === '' 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              Toutes
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSearchQuery(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  searchQuery === category 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQ.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div>
                  <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-xs rounded-full mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.question}
                  </h3>
                </div>
                {openItems.includes(item.id) ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </button>
              
              {openItems.includes(item.id) && (
                <div className="px-6 pb-4">
                  <p className="text-gray-700 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredFAQ.length === 0 && (
          <div className="text-center py-12">
            <HelpCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Aucun résultat trouvé
            </h3>
            <p className="text-gray-600 mb-4">
              Essayez avec d'autres mots-clés ou consultez toutes les questions
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              Voir toutes les questions
            </button>
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-12 bg-emerald-50 rounded-xl p-8 text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Vous ne trouvez pas votre réponse ?
          </h3>
          <p className="text-gray-600 mb-6">
            Notre équipe support camerounaise est là pour vous aider
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
          >
            Nous contacter
          </button>
        </div>
      </div>
    </div>
  );
}