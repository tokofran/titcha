import React, { useState } from 'react';
import { Star, Clock, MapPin, Users, Calendar, MessageSquare, Heart, Share2, ChevronLeft, ChevronRight, CheckCircle, AlertCircle, Play, Download, Globe } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface CourseDetailPageProps {
  onNavigate: (page: string, courseId?: string) => void;
  courseId: string | null;
}

export default function CourseDetailPage({ onNavigate, courseId }: CourseDetailPageProps) {
  const { user } = useAuth();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('description');
  const [isFavorite, setIsFavorite] = useState(false);

  // Mock course data avec plus de détails
  const course = {
    id: courseId || '1',
    title: 'Python pour débutants - Programmation complète',
    description: 'Apprenez Python de zéro avec des projets pratiques et des exercices interactifs. Ce cours couvre tous les fondamentaux de la programmation Python, des variables aux fonctions avancées.',
    fullDescription: `Ce cours complet de Python est conçu pour les débutants absolus qui souhaitent apprendre la programmation. 

**Ce que vous allez apprendre :**
• Les bases de la syntaxe Python
• Variables, types de données et opérateurs
• Structures de contrôle (if, for, while)
• Fonctions et modules
• Manipulation de fichiers
• Programmation orientée objet
• Gestion des erreurs et exceptions
• Projets pratiques concrets

**Prérequis :**
Aucun prérequis nécessaire. Ce cours est parfait pour les débutants.

**Matériel fourni :**
• Support de cours PDF
• Exercices pratiques
• Projets à réaliser
• Accès à une plateforme de code en ligne`,
    teacher: {
      id: '1',
      name: 'Marie Ngono',
      avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 4.9,
      reviewCount: 127,
      bio: 'Développeuse senior avec 8 ans d\'expérience en Python. Passionnée par l\'enseignement et l\'accompagnement des débutants. Diplômée d\'un Master en Informatique.',
      verified: true,
      experience: '8 ans d\'expérience',
      students: 450,
      courses: 12,
      responseTime: '< 2h',
      languages: ['Français', 'Anglais']
    },
    rating: 4.9,
    reviewCount: 127,
    price: 5000,
    originalPrice: 7000,
    images: [
      'https://images.pexels.com/photos/1181672/pexels-photo-1181672.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    level: 'Débutant',
    duration: 90,
    format: 'En ligne',
    subject: 'Informatique',
    location: 'Yaoundé',
    maxStudents: 8,
    currentStudents: 5,
    tags: ['Python', 'Programmation', 'Débutant', 'Projets pratiques', 'Web Development'],
    features: [
      'Accès à vie au contenu',
      'Certificat de fin de formation',
      'Support par email',
      'Projets pratiques inclus',
      'Groupe privé Discord'
    ],
    requirements: [
      'Ordinateur avec accès internet',
      'Motivation pour apprendre',
      'Aucune expérience préalable requise'
    ],
    targetAudience: [
      'Débutants en programmation',
      'Étudiants en informatique',
      'Professionnels en reconversion',
      'Passionnés de technologie'
    ],
    availableSlots: [
      { id: '1', date: '2024-01-15', time: '14:00-15:30', available: true, spots: 3 },
      { id: '2', date: '2024-01-16', time: '10:00-11:30', available: true, spots: 2 },
      { id: '3', date: '2024-01-17', time: '16:00-17:30', available: false, spots: 0 },
      { id: '4', date: '2024-01-18', time: '14:00-15:30', available: true, spots: 5 },
      { id: '5', date: '2024-01-19', time: '09:00-10:30', available: true, spots: 1 }
    ],
    curriculum: [
      {
        title: 'Introduction à Python',
        duration: '20 min',
        lessons: [
          'Qu\'est-ce que Python ?',
          'Installation et configuration',
          'Premier programme'
        ]
      },
      {
        title: 'Variables et types de données',
        duration: '25 min',
        lessons: [
          'Déclaration de variables',
          'Types de données de base',
          'Conversion de types'
        ]
      },
      {
        title: 'Structures de contrôle',
        duration: '30 min',
        lessons: [
          'Conditions if/else',
          'Boucles for et while',
          'Exercices pratiques'
        ]
      },
      {
        title: 'Projet final',
        duration: '15 min',
        lessons: [
          'Création d\'un mini-projet',
          'Révision et questions'
        ]
      }
    ]
  };

  const reviews = [
    {
      id: '1',
      student: 'Pierre Mballa',
      avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 5,
      comment: 'Excellent cours ! Marie explique très bien et les exercices sont parfaits pour débuter. J\'ai pu créer mon premier programme en quelques heures.',
      date: '2024-01-10',
      helpful: 12,
      verified: true
    },
    {
      id: '2',
      student: 'Sophie Atangana',
      avatar: 'https://images.pexels.com/photos/3771115/pexels-photo-3771115.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 5,
      comment: 'J\'ai enfin compris Python grâce à ce cours. Très pédagogue et patiente. Le support fourni est excellent.',
      date: '2024-01-08',
      helpful: 8,
      verified: true
    },
    {
      id: '3',
      student: 'Lucas Essomba',
      avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
      rating: 4,
      comment: 'Très bon cours pour débuter. Peut-être un peu rapide sur certains concepts mais globalement très satisfait.',
      date: '2024-01-05',
      helpful: 5,
      verified: false
    }
  ];

  const relatedCourses = [
    {
      id: '2',
      title: 'JavaScript pour débutants',
      teacher: 'Jean Mballa',
      price: 4500,
      rating: 4.8,
      image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: '3',
      title: 'HTML/CSS Fondamentaux',
      teacher: 'Sophie Atangana',
      price: 3500,
      rating: 4.7,
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const handleBooking = () => {
    if (!user) {
      onNavigate('login');
      return;
    }
    
    if (!selectedSlot) {
      alert('Veuillez sélectionner un créneau');
      return;
    }

    onNavigate('booking', courseId);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: course.title,
        text: course.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Lien copié dans le presse-papiers !');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <div className="flex items-center space-x-2 text-sm">
            <button
              onClick={() => onNavigate('home')}
              className="text-gray-500 hover:text-gray-700"
            >
              Accueil
            </button>
            <span className="text-gray-400">/</span>
            <button
              onClick={() => onNavigate('search')}
              className="text-gray-500 hover:text-gray-700"
            >
              Cours
            </button>
            <span className="text-gray-400">/</span>
            <span className="text-emerald-600 font-medium">{course.subject}</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contenu principal */}
          <div className="lg:col-span-2">
            {/* Galerie d'images */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
              <div className="relative">
                <img
                  src={course.images[selectedImage]}
                  alt={course.title}
                  className="w-full h-96 object-cover"
                />
                <button
                  onClick={() => setSelectedImage(selectedImage > 0 ? selectedImage - 1 : course.images.length - 1)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setSelectedImage(selectedImage < course.images.length - 1 ? selectedImage + 1 : 0)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="px-3 py-1 bg-emerald-600 text-white text-sm rounded-full font-medium">
                    {course.level}
                  </span>
                  {course.originalPrice > course.price && (
                    <span className="px-3 py-1 bg-red-600 text-white text-sm rounded-full font-medium">
                      -{Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
              </div>
              
              {/* Miniatures */}
              <div className="flex space-x-2 p-4 overflow-x-auto">
                {course.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 flex-shrink-0 ${
                      selectedImage === index ? 'border-emerald-600' : 'border-gray-200'
                    }`}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Informations du cours */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">{course.title}</h1>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="font-medium">{course.rating}</span>
                      <span>({course.reviewCount} avis)</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration} minutes</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{course.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{course.currentStudents}/{course.maxStudents} élèves</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2 ml-4">
                  <button 
                    onClick={() => setIsFavorite(!isFavorite)}
                    className={`p-3 rounded-lg border transition-colors ${
                      isFavorite 
                        ? 'border-red-300 bg-red-50 text-red-600' 
                        : 'border-gray-300 hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
                  </button>
                  <button 
                    onClick={handleShare}
                    className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600"
                  >
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {course.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Onglets */}
              <div className="border-b border-gray-200 mb-6">
                <nav className="flex space-x-8">
                  {[
                    { id: 'description', label: 'Description' },
                    { id: 'curriculum', label: 'Programme' },
                    { id: 'reviews', label: 'Avis' },
                    { id: 'teacher', label: 'Enseignant' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-2 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-emerald-600 text-emerald-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Contenu des onglets */}
              {activeTab === 'description' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Description du cours</h3>
                    <div className="prose prose-gray max-w-none">
                      <p className="whitespace-pre-line">{course.fullDescription}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center">
                        <CheckCircle className="h-5 w-5 text-emerald-600 mr-2" />
                        Ce qui est inclus
                      </h4>
                      <ul className="space-y-2">
                        {course.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-sm">
                            <CheckCircle className="h-4 w-4 text-emerald-600 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3 flex items-center">
                        <AlertCircle className="h-5 w-5 text-blue-600 mr-2" />
                        Prérequis
                      </h4>
                      <ul className="space-y-2">
                        {course.requirements.map((req, index) => (
                          <li key={index} className="flex items-center text-sm">
                            <AlertCircle className="h-4 w-4 text-blue-600 mr-2 flex-shrink-0" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">À qui s'adresse ce cours ?</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {course.targetAudience.map((audience, index) => (
                        <li key={index} className="flex items-center text-sm">
                          <Users className="h-4 w-4 text-gray-600 mr-2 flex-shrink-0" />
                          {audience}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'curriculum' && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Programme du cours</h3>
                  <div className="space-y-4">
                    {course.curriculum.map((section, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium">{section.title}</h4>
                          <span className="text-sm text-gray-500">{section.duration}</span>
                        </div>
                        <ul className="space-y-2">
                          {section.lessons.map((lesson, lessonIndex) => (
                            <li key={lessonIndex} className="flex items-center text-sm text-gray-600">
                              <Play className="h-3 w-3 mr-2 flex-shrink-0" />
                              {lesson}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">Avis des élèves</h3>
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold">{course.rating}</div>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < Math.round(course.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="text-sm text-gray-600">{course.reviewCount} avis</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                        <div className="flex items-start space-x-4">
                          <img
                            src={review.avatar}
                            alt={review.student}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <h4 className="font-medium">{review.student}</h4>
                                {review.verified && (
                                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                                )}
                              </div>
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                            <div className="flex items-center space-x-1 mb-2">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="text-gray-700 mb-3">{review.comment}</p>
                            <button className="text-sm text-gray-500 hover:text-gray-700">
                              👍 Utile ({review.helpful})
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'teacher' && (
                <div>
                  <h3 className="text-lg font-semibold mb-6">Votre enseignant</h3>
                  <div className="flex items-start space-x-6">
                    <img
                      src={course.teacher.avatar}
                      alt={course.teacher.name}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="text-xl font-semibold">{course.teacher.name}</h4>
                        {course.teacher.verified && (
                          <CheckCircle className="h-5 w-5 text-emerald-600" />
                        )}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="text-center">
                          <div className="font-semibold">{course.teacher.rating}</div>
                          <div className="text-sm text-gray-600">Note</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">{course.teacher.students}</div>
                          <div className="text-sm text-gray-600">Élèves</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">{course.teacher.courses}</div>
                          <div className="text-sm text-gray-600">Cours</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold">{course.teacher.responseTime}</div>
                          <div className="text-sm text-gray-600">Réponse</div>
                        </div>
                      </div>
                      <p className="text-gray-700 mb-4">{course.teacher.bio}</p>
                      <div className="flex items-center space-x-4">
                        <button 
                          onClick={() => onNavigate('messages')}
                          className="flex items-center space-x-2 px-4 py-2 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors"
                        >
                          <MessageSquare className="h-4 w-4" />
                          <span>Contacter</span>
                        </button>
                        <div className="flex items-center space-x-2">
                          <Globe className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            Parle {course.teacher.languages.join(', ')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Cours similaires */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Cours similaires</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relatedCourses.map((relatedCourse) => (
                  <div
                    key={relatedCourse.id}
                    onClick={() => onNavigate('course-detail', relatedCourse.id)}
                    className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:border-emerald-300 cursor-pointer transition-colors"
                  >
                    <img
                      src={relatedCourse.image}
                      alt={relatedCourse.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{relatedCourse.title}</h4>
                      <p className="text-sm text-gray-600">Par {relatedCourse.teacher}</p>
                      <div className="flex items-center justify-between mt-1">
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 text-yellow-400 fill-current" />
                          <span className="text-sm">{relatedCourse.rating}</span>
                        </div>
                        <span className="font-bold text-emerald-600">{relatedCourse.price.toLocaleString()} FCFA</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar de réservation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              {/* Prix */}
              <div className="text-center mb-6">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  {course.originalPrice > course.price && (
                    <span className="text-lg text-gray-500 line-through">
                      {course.originalPrice.toLocaleString()} FCFA
                    </span>
                  )}
                  <span className="text-3xl font-bold text-emerald-600">
                    {course.price.toLocaleString()} FCFA
                  </span>
                </div>
                <p className="text-gray-600">par session de {course.duration} minutes</p>
              </div>

              {/* Créneaux disponibles */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Créneaux disponibles</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {course.availableSlots.map((slot) => (
                    <button
                      key={slot.id}
                      onClick={() => slot.available && setSelectedSlot(slot.id)}
                      disabled={!slot.available}
                      className={`w-full p-3 rounded-lg border text-left transition-colors ${
                        selectedSlot === slot.id
                          ? 'border-emerald-600 bg-emerald-50'
                          : slot.available
                          ? 'border-gray-300 hover:border-emerald-300'
                          : 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{slot.date}</div>
                          <div className="text-sm text-gray-600">{slot.time}</div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            {slot.available ? (
                              <span className="text-sm text-emerald-600">
                                {slot.spots} place{slot.spots > 1 ? 's' : ''}
                              </span>
                            ) : (
                              <span className="text-sm text-red-600">Complet</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Bouton de réservation */}
              <button
                onClick={handleBooking}
                disabled={!selectedSlot}
                className="w-full py-3 px-4 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed mb-4"
              >
                {user ? 'Réserver ce cours' : 'Se connecter pour réserver'}
              </button>

              {/* Garanties */}
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span>Annulation gratuite jusqu'à 24h avant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span>Paiement sécurisé</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span>Confirmation immédiate</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span>Support client 7j/7</span>
                </div>
              </div>

              {/* Informations supplémentaires */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Format :</span>
                    <span className="font-medium">{course.format}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Niveau :</span>
                    <span className="font-medium">{course.level}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Durée :</span>
                    <span className="font-medium">{course.duration} min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Places max :</span>
                    <span className="font-medium">{course.maxStudents} élèves</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}