import React, { useState } from 'react';
import { Search, Filter, Star, Clock, MapPin, Grid3X3, List, SlidersHorizontal } from 'lucide-react';
import CitySubjectSelector from '../CitySubjectSelector';

interface SearchPageProps {
  onNavigate: (page: string, courseId?: string) => void;
}

export default function SearchPage({ onNavigate }: SearchPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [filters, setFilters] = useState({
    subject: '',
    level: '',
    format: '',
    priceMin: '',
    priceMax: '',
    rating: 0,
    location: '',
    availability: ''
  });

  const courses = [
    {
      id: '1',
      title: 'Python pour débutants - Programmation complète',
      teacher: 'Marie Ngono',
      rating: 4.9,
      reviewCount: 127,
      price: 5000,
      image: 'https://images.pexels.com/photos/1181672/pexels-photo-1181672.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'Débutant',
      duration: 90,
      format: 'En ligne',
      subject: 'Informatique',
      location: 'Yaoundé',
      description: 'Apprenez Python de zéro avec des projets pratiques et des exercices interactifs.',
      availability: 'Disponible',
      nextSlot: '2024-01-15 14:00'
    },
    {
      id: '2',
      title: 'Mathématiques Terminale C - Préparation Bac',
      teacher: 'Jean Mballa',
      rating: 4.8,
      reviewCount: 89,
      price: 4000,
      image: 'https://images.pexels.com/photos/3729557/pexels-photo-3729557.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'Avancé',
      duration: 120,
      format: 'Présentiel',
      subject: 'Mathématiques',
      location: 'Douala',
      description: 'Préparation intensive au baccalauréat scientifique en mathématiques.',
      availability: 'Disponible',
      nextSlot: '2024-01-16 10:00'
    },
    {
      id: '3',
      title: 'Anglais conversationnel - Business English',
      teacher: 'Sarah Fouda',
      rating: 4.9,
      reviewCount: 203,
      price: 3500,
      image: 'https://images.pexels.com/photos/3771115/pexels-photo-3771115.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'Intermédiaire',
      duration: 60,
      format: 'Hybride',
      subject: 'Langues',
      location: 'Bafoussam',
      description: 'Perfectionnez votre anglais professionnel avec des mises en situation réelles.',
      availability: 'Disponible',
      nextSlot: '2024-01-17 16:00'
    },
    {
      id: '4',
      title: 'Physique-Chimie Lycée - Méthodes et exercices',
      teacher: 'Pierre Essomba',
      rating: 4.7,
      reviewCount: 156,
      price: 4500,
      image: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'Intermédiaire',
      duration: 90,
      format: 'En ligne',
      subject: 'Sciences',
      location: 'Bamenda',
      description: 'Maîtrisez les concepts de physique-chimie avec des méthodes efficaces.',
      availability: 'Complet',
      nextSlot: '2024-01-20 14:00'
    },
    {
      id: '5',
      title: 'Histoire du Cameroun - Préparation concours',
      teacher: 'Catherine Atangana',
      rating: 4.6,
      reviewCount: 78,
      price: 3000,
      image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'Avancé',
      duration: 105,
      format: 'Présentiel',
      subject: 'Histoire',
      location: 'Garoua',
      description: 'Préparation spécialisée pour les concours d\'enseignement en histoire.',
      availability: 'Disponible',
      nextSlot: '2024-01-18 09:00'
    },
    {
      id: '6',
      title: 'Piano débutant - Méthode moderne',
      teacher: 'Antoine Biya',
      rating: 4.8,
      reviewCount: 92,
      price: 6000,
      image: 'https://images.pexels.com/photos/164743/pexels-photo-164743.jpeg?auto=compress&cs=tinysrgb&w=400',
      level: 'Débutant',
      duration: 60,
      format: 'Présentiel',
      subject: 'Musique',
      location: 'Bertoua',
      description: 'Apprenez le piano avec une méthode moderne et ludique.',
      availability: 'Disponible',
      nextSlot: '2024-01-16 15:00'
    }
  ];

  const subjects = ['Mathématiques', 'Sciences', 'Langues', 'Informatique', 'Arts', 'Musique', 'Histoire', 'Géographie'];
  const levels = ['Débutant', 'Intermédiaire', 'Avancé'];
  const formats = ['En ligne', 'Présentiel', 'Hybride'];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.teacher.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSubject = !filters.subject || course.subject === filters.subject;
    const matchesLevel = !filters.level || course.level === filters.level;
    const matchesFormat = !filters.format || course.format === filters.format;
    const matchesLocation = !filters.location || course.location === filters.location;
    const matchesAvailability = !filters.availability || course.availability === filters.availability;
    const matchesRating = course.rating >= filters.rating;
    
    const matchesPrice = (!filters.priceMin || course.price >= parseInt(filters.priceMin)) &&
                        (!filters.priceMax || course.price <= parseInt(filters.priceMax));

    return matchesSearch && matchesSubject && matchesLevel && matchesFormat && 
           matchesLocation && matchesAvailability && matchesRating && matchesPrice;
  });

  // Tri des résultats
  const sortedCourses = [...filteredCourses].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return new Date(b.nextSlot).getTime() - new Date(a.nextSlot).getTime();
      case 'reviews':
        return b.reviewCount - a.reviewCount;
      default:
        return 0;
    }
  });

  const clearFilters = () => {
    setFilters({
      subject: '',
      level: '',
      format: '',
      priceMin: '',
      priceMax: '',
      rating: 0,
      location: '',
      availability: ''
    });
    setSearchQuery('');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // La recherche se fait automatiquement via les filtres
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header avec recherche améliorée */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Rechercher des cours au Cameroun
          </h1>
          
          {/* Barre de recherche principale */}
          <form onSubmit={handleSearch} className="relative max-w-4xl mb-4">
            <div className="flex">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher par matière, enseignant, mot-clé..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-lg"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-4 bg-emerald-600 text-white rounded-r-lg hover:bg-emerald-700 transition-colors font-medium"
              >
                Rechercher
              </button>
            </div>
          </form>

          {/* Filtres rapides avec ville et matière */}
          <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
            <CitySubjectSelector
              selectedCity={filters.location}
              selectedSubject={filters.subject}
              selectedLevel=""
              onCityChange={(city) => setFilters({...filters, location: city})}
              onSubjectChange={(subject) => setFilters({...filters, subject: subject})}
              onLevelChange={() => {}}
              showSearch={true}
            />
          </div>

          {/* Filtres rapides par matière */}
          <div className="flex flex-wrap gap-2 mb-4">
            {subjects.slice(0, 6).map(subject => (
              <button
                key={subject}
                onClick={() => setFilters({...filters, subject: filters.subject === subject ? '' : subject})}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filters.subject === subject
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {subject}
              </button>
            ))}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Plus de filtres</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar de filtres */}
          <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Filter className="h-5 w-5 text-gray-600" />
                  <h2 className="text-lg font-semibold">Filtres</h2>
                </div>
                <button
                  onClick={clearFilters}
                  className="text-sm text-emerald-600 hover:text-emerald-700"
                >
                  Tout effacer
                </button>
              </div>

              <div className="space-y-6">
                {/* Niveau */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Niveau
                  </label>
                  <select
                    value={filters.level}
                    onChange={(e) => setFilters({...filters, level: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="">Tous les niveaux</option>
                    {levels.map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>

                {/* Format */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Format
                  </label>
                  <select
                    value={filters.format}
                    onChange={(e) => setFilters({...filters, format: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="">Tous les formats</option>
                    {formats.map(format => (
                      <option key={format} value={format}>{format}</option>
                    ))}
                  </select>
                </div>

                {/* Disponibilité */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Disponibilité
                  </label>
                  <select
                    value={filters.availability}
                    onChange={(e) => setFilters({...filters, availability: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="">Toutes</option>
                    <option value="Disponible">Disponible</option>
                    <option value="Complet">Complet</option>
                  </select>
                </div>

                {/* Prix */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prix (FCFA/heure)
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.priceMin}
                      onChange={(e) => setFilters({...filters, priceMin: e.target.value})}
                      className="w-24 border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-emerald-500"
                    />
                    <span className="text-gray-500">-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.priceMax}
                      onChange={(e) => setFilters({...filters, priceMax: e.target.value})}
                      className="w-24 border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                {/* Note minimum */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Note minimum
                  </label>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setFilters({...filters, rating: star === filters.rating ? 0 : star})}
                        className={`${
                          star <= filters.rating ? 'text-yellow-400' : 'text-gray-300'
                        } hover:text-yellow-400 transition-colors`}
                      >
                        <Star className="h-5 w-5 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Résultats */}
          <div className="flex-1">
            {/* En-tête des résultats */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
              <div>
                <p className="text-gray-600">
                  <span className="font-semibold">{sortedCourses.length}</span> cours trouvés
                  {searchQuery && (
                    <span> pour "<span className="font-medium">{searchQuery}</span>"</span>
                  )}
                </p>
                {Object.values(filters).some(filter => filter) && (
                  <p className="text-sm text-gray-500 mt-1">
                    Filtres actifs - 
                    <button 
                      onClick={clearFilters}
                      className="text-emerald-600 hover:text-emerald-700 ml-1"
                    >
                      Effacer tous les filtres
                    </button>
                  </p>
                )}
              </div>
              
              <div className="flex items-center space-x-4">
                {/* Tri */}
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="relevance">Pertinence</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                  <option value="rating">Mieux notés</option>
                  <option value="reviews">Plus d'avis</option>
                  <option value="newest">Plus récents</option>
                </select>
                
                {/* Mode d'affichage */}
                <div className="flex border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${
                      viewMode === 'grid' ? 'bg-emerald-600 text-white' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${
                      viewMode === 'list' ? 'bg-emerald-600 text-white' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Liste/Grille des cours */}
            {sortedCourses.length === 0 ? (
              <div className="text-center py-12">
                <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Aucun cours trouvé
                </h3>
                <p className="text-gray-600 mb-6">
                  Essayez de modifier vos critères de recherche ou vos filtres
                </p>
                <div className="space-y-2">
                  <button
                    onClick={clearFilters}
                    className="block mx-auto px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    Effacer tous les filtres
                  </button>
                  <button
                    onClick={() => onNavigate('home')}
                    className="block mx-auto px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Retour à l'accueil
                  </button>
                </div>
              </div>
            ) : (
              <div className={viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' 
                : 'space-y-6'
              }>
                {sortedCourses.map((course) => (
                  <div
                    key={course.id}
                    onClick={() => onNavigate('course-detail', course.id)}
                    className={`bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden group border border-gray-100 ${
                      viewMode === 'list' ? 'flex' : ''
                    }`}
                  >
                    <div className={`relative ${viewMode === 'list' ? 'w-80 flex-shrink-0' : ''}`}>
                      <img
                        src={course.image}
                        alt={course.title}
                        className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
                          viewMode === 'list' ? 'w-full h-full' : 'w-full h-48'
                        }`}
                      />
                      <div className="absolute top-3 left-3 flex flex-col gap-2">
                        <span className="px-2 py-1 bg-emerald-600 text-white text-xs rounded-full font-medium">
                          {course.level}
                        </span>
                        <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                          course.availability === 'Disponible' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {course.availability}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-gray-800 text-sm rounded-full font-bold">
                          {course.price.toLocaleString()} FCFA
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6 flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-2 flex-1">
                          {course.title}
                        </h3>
                      </div>
                      
                      <p className="text-gray-600 mb-2 font-medium">Par {course.teacher}</p>
                      
                      {viewMode === 'list' && (
                        <p className="text-gray-600 mb-4 text-sm line-clamp-2">
                          {course.description}
                        </p>
                      )}
                      
                      <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="font-medium">{course.rating}</span>
                          <span>({course.reviewCount})</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{course.duration}min</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{course.location}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                            {course.subject}
                          </span>
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                            {course.format}
                          </span>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            onNavigate('course-detail', course.id);
                          }}
                          disabled={course.availability === 'Complet'}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            course.availability === 'Complet'
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : 'bg-emerald-600 text-white hover:bg-emerald-700'
                          }`}
                        >
                          {course.availability === 'Complet' ? 'Complet' : 'Réserver'}
                        </button>
                      </div>

                      {course.availability === 'Disponible' && (
                        <p className="text-xs text-gray-500 mt-2">
                          Prochain créneau : {new Date(course.nextSlot).toLocaleDateString('fr-FR')} à {new Date(course.nextSlot).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {sortedCourses.length > 0 && (
              <div className="flex justify-center mt-12">
                <nav className="flex items-center space-x-2">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
                    Précédent
                  </button>
                  <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium">1</button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">2</button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">3</button>
                  <span className="px-2 text-gray-500">...</span>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">10</button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">
                    Suivant
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}