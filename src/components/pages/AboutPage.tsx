import React from 'react';
import { BookOpen, Users, Award, Target, Heart, Shield } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const values = [
    {
      icon: Target,
      title: 'Excellence pédagogique',
      description: 'Nous sélectionnons rigoureusement nos enseignants camerounais pour garantir la qualité de l\'apprentissage.'
    },
    {
      icon: Heart,
      title: 'Passion de l\'enseignement',
      description: 'Nos enseignants sont passionnés et dédiés à la réussite de leurs élèves camerounais.'
    },
    {
      icon: Shield,
      title: 'Sécurité et confiance',
      description: 'Plateforme sécurisée avec paiements protégés et vérification des profils.'
    },
    {
      icon: Users,
      title: 'Communauté bienveillante',
      description: 'Un environnement d\'apprentissage positif et encourageant pour tous les Camerounais.'
    }
  ];

  const team = [
    {
      name: 'Marie Ngono',
      role: 'Fondatrice & CEO',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Ancienne enseignante camerounaise passionnée par l\'innovation éducative.'
    },
    {
      name: 'Jean Mballa',
      role: 'CTO',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Expert en technologie éducative avec 10 ans d\'expérience au Cameroun.'
    },
    {
      name: 'Sophie Atangana',
      role: 'Responsable Pédagogique',
      image: 'https://images.pexels.com/photos/3771115/pexels-photo-3771115.jpeg?auto=compress&cs=tinysrgb&w=300',
      bio: 'Spécialiste en sciences de l\'éducation et formation des enseignants camerounais.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <BookOpen className="h-16 w-16 text-emerald-200 mx-auto mb-6" />
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              À propos de Titcha
            </h1>
            <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
              Nous révolutionnons l'éducation au Cameroun en connectant directement enseignants passionnés 
              et élèves motivés sur une plateforme moderne et sécurisée.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Notre mission
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Titcha a été créé avec une vision simple mais ambitieuse : démocratiser l'accès 
                à une éducation de qualité au Cameroun en supprimant les barrières entre enseignants et élèves.
              </p>
              <p className="text-gray-700 mb-6">
                Nous croyons que chaque Camerounais mérite d'avoir accès aux meilleurs enseignants, 
                peu importe sa localisation dans le pays ou ses contraintes. Notre plateforme permet aux 
                enseignants de partager leur passion et leur expertise tout en offrant aux élèves 
                un apprentissage personnalisé et flexible.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600 mb-2">2,500+</div>
                  <div className="text-gray-600">Enseignants</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600 mb-2">50,000+</div>
                  <div className="text-gray-600">Élèves</div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Éducation en ligne au Cameroun"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nos valeurs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Les principes qui guident notre action au quotidien pour l'éducation camerounaise
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-sm">
                <div className="inline-flex items-center justify-center h-16 w-16 bg-emerald-100 rounded-full mb-4">
                  <value.icon className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Notre équipe
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Des experts camerounais passionnés au service de l'éducation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-emerald-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Rejoignez notre communauté camerounaise
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Que vous soyez enseignant ou élève, découvrez une nouvelle façon d'apprendre et d'enseigner au Cameroun
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('register')}
              className="px-8 py-3 bg-white text-emerald-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Créer un compte
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-colors"
            >
              Nous contacter
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}