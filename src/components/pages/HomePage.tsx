import React from 'react';
import { Search, Star, Users, BookOpen, Award, TrendingUp, Clock, ArrowRight, Play, CheckCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

interface HomePageProps {
  onNavigate: (page: string, courseId?: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const { t } = useLanguage();

  const subjects = [
    { name: 'Mathématiques', icon: '📐', courses: 1250, color: 'bg-emerald-100 text-emerald-800', popular: true },
    { name: 'Sciences', icon: '🔬', courses: 890, color: 'bg-green-100 text-green-800', popular: false },
    { name: 'Langues', icon: '🌍', courses: 2100, color: 'bg-teal-100 text-teal-800', popular: true },
    { name: 'Informatique', icon: '💻', courses: 750, color: 'bg-cyan-100 text-cyan-800', popular: true },
    { name: 'Arts', icon: '🎨', courses: 620, color: 'bg-lime-100 text-lime-800', popular: false },
    { name: 'Musique', icon: '🎵', courses: 480, color: 'bg-green-100 text-green-800', popular: false },
    { name: 'Histoire', icon: '📚', courses: 340, color: 'bg-amber-100 text-amber-800', popular: false },
    { name: 'Géographie', icon: '🌎', courses: 280, color: 'bg-blue-100 text-blue-800', popular: false }
  ];

  const featuredCourses = [
    {
      id: '1',
      title: 'Python pour débutants',
      teacher: 'Marie Ngono',
      rating: 4.9,
      price: 5000,
      originalPrice: 7000,
      image: 'https://images.pexels.com/photos/1181672/pexels-photo-1181672.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'Débutant',
      duration: 90,
      students: 127,
      badge: 'Bestseller',
      nextSlot: '2024-01-15 14:00'
    },
    {
      id: '2',
      title: 'Mathématiques Terminale C',
      teacher: 'Jean Mballa',
      rating: 4.8,
      price: 4000,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/3729557/pexels-photo-3729557.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'Avancé',
      duration: 120,
      students: 89,
      badge: 'Nouveau',
      nextSlot: '2024-01-16 10:00'
    },
    {
      id: '3',
      title: 'Anglais conversationnel',
      teacher: 'Sarah Fouda',
      rating: 4.9,
      price: 3500,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/3771115/pexels-photo-3771115.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'Intermédiaire',
      duration: 60,
      students: 203,
      badge: 'Populaire',
      nextSlot: '2024-01-17 16:00'
    }
  ];

  const stats = [
    { label: 'Enseignants vérifiés', value: '2,500+', icon: Users, description: 'Experts dans leur domaine' },
    { label: 'Cours disponibles', value: '15,000+', icon: BookOpen, description: 'Dans toutes les matières' },
    { label: 'Élèves satisfaits', value: '50,000+', icon: Award, description: 'Qui nous font confiance' },
    { label: 'Taux de satisfaction', value: '98%', icon: TrendingUp, description: 'Note moyenne des cours' }
  ];

  const testimonials = [
    {
      name: 'Alice Nkomo',
      role: 'Étudiante en informatique',
      avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
      comment: 'Grâce à Titcha, j\'ai trouvé le professeur parfait pour m\'aider en Python. Les cours sont de qualité et très abordables.',
      rating: 5
    },
    {
      name: 'Pierre Essomba',
      role: 'Enseignant de mathématiques',
      avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150',
      comment: 'En tant qu\'enseignant, cette plateforme me permet de partager ma passion et d\'aider de nombreux élèves camerounais. Interface intuitive et paiements sécurisés.',
      rating: 5
    },
    {
      name: 'Sophie Atangana',
      role: 'Lycéenne',
      avatar: 'https://images.pexels.com/photos/3771115/pexels-photo-3771115.jpeg?auto=compress&cs=tinysrgb&w=150',
      comment: 'J\'ai amélioré mes notes en anglais grâce aux cours personnalisés. Les enseignants sont patients et pédagogues.',
      rating: 5
    }
  ];

  const features = [
    {
      icon: CheckCircle,
      title: 'Enseignants vérifiés',
      description: 'Tous nos enseignants sont vérifiés et qualifiés'
    },
    {
      icon: Clock,
      title: 'Horaires flexibles',
      description: 'Réservez vos cours selon votre emploi du temps'
    },
    {
      icon: Award,
      title: 'Qualité garantie',
      description: 'Satisfaction garantie ou remboursé'
    },
    {
      icon: Users,
      title: 'Communauté active',
      description: 'Rejoignez une communauté de 50 000+ apprenants'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-green-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full text-sm font-medium mb-6">
                <Star className="h-4 w-4 mr-2" />
                Plus de 50 000 élèves camerounais nous font confiance
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                Trouvez le cours parfait avec le bon enseignant
              </h1>
              <p className="text-xl mb-8 text-emerald-100 leading-relaxed">
                Marketplace éducative camerounaise qui connecte enseignants passionnés et élèves motivés dans tout le pays.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button
                  onClick={() => onNavigate('search')}
                  className="px-8 py-4 bg-white text-emerald-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2 shadow-lg"
                >
                  <Search className="h-5 w-5" />
                  <span>Rechercher des cours</span>
                </button>
                <button
                  onClick={() => onNavigate('register')}
                  className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-colors"
                >
                  Devenir enseignant
                </button>
              </div>
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-emerald-200" />
                  <span>Inscription gratuite</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-emerald-200" />
                  <span>Paiement sécurisé</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-emerald-200" />
                  <span>Support 24/7</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Apprentissage en ligne"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-xl">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Award className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">98% de satisfaction</p>
                    <p className="text-sm text-gray-600">Plus de 50,000 élèves</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white rounded-xl p-4 shadow-xl">
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-8 h-8 bg-emerald-600 rounded-full border-2 border-white"></div>
                    ))}
                  </div>
                  <span className="text-sm font-medium text-gray-900">+2,500 enseignants</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center h-16 w-16 bg-emerald-100 rounded-full mb-4 group-hover:bg-emerald-200 transition-colors">
                  <stat.icon className="h-8 w-8 text-emerald-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explorez nos matières
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Découvrez des milliers de cours dans toutes les disciplines enseignées au Cameroun
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
            {subjects.map((subject, index) => (
              <div
                key={index}
                onClick={() => onNavigate('search')}
                className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 cursor-pointer group relative overflow-hidden"
              >
                {subject.popular && (
                  <div className="absolute top-2 right-2">
                    <span className="px-2 py-1 bg-emerald-600 text-white text-xs rounded-full">
                      Populaire
                    </span>
                  </div>
                )}
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {subject.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  {subject.name}
                </h3>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${subject.color}`}>
                  {subject.courses} cours
                </span>
                <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="h-4 w-4 text-emerald-600 mx-auto" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Cours populaires
            </h2>
            <p className="text-xl text-gray-600">
              Les cours les mieux notés par notre communauté camerounaise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <div
                key={course.id}
                onClick={() => onNavigate('course-detail', course.id)}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group border border-gray-100"
              >
                <div className="relative">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="px-3 py-1 bg-emerald-600 text-white text-sm rounded-full font-medium">
                      {course.level}
                    </span>
                    <span className={`px-3 py-1 text-sm rounded-full font-medium ${
                      course.badge === 'Bestseller' ? 'bg-orange-100 text-orange-800' :
                      course.badge === 'Nouveau' ? 'bg-blue-100 text-blue-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {course.badge}
                    </span>
                  </div>
                  {course.originalPrice && (
                    <div className="absolute top-4 right-4">
                      <span className="px-2 py-1 bg-red-600 text-white text-sm rounded-full font-medium">
                        -{Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}%
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors mb-2 line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 mb-3">Par {course.teacher}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{course.rating}</span>
                      <span className="text-sm text-gray-500">({course.students})</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{course.duration}min</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {course.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          {course.originalPrice.toLocaleString()} FCFA
                        </span>
                      )}
                      <span className="text-2xl font-bold text-emerald-600">
                        {course.price.toLocaleString()} FCFA
                      </span>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('course-detail', course.id);
                      }}
                      className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
                    >
                      Réserver
                    </button>
                  </div>
                  
                  <p className="text-xs text-gray-500 mt-3">
                    Prochain créneau : {new Date(course.nextSlot).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <button
              onClick={() => onNavigate('search')}
              className="px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
            >
              Voir tous les cours
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Pourquoi choisir Titcha ?
            </h2>
            <p className="text-xl text-gray-600">
              Une plateforme conçue pour votre réussite éducative au Cameroun
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center h-16 w-16 bg-emerald-100 rounded-full mb-4">
                  <feature.icon className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ce que disent nos utilisateurs
            </h2>
            <p className="text-xl text-gray-600">
              Découvrez les témoignages de notre communauté camerounaise
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{testimonial.comment}"
                </p>
                <div className="flex items-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Prêt à commencer votre aventure d'apprentissage ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Rejoignez des milliers d'élèves camerounais qui ont déjà transformé leur vie grâce à nos cours
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('register')}
              className="px-8 py-3 bg-white text-emerald-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Créer un compte élève
            </button>
            <button
              onClick={() => onNavigate('register')}
              className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-colors"
            >
              Devenir enseignant
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}