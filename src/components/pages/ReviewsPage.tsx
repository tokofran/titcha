import React, { useState } from 'react';
import { Star, ThumbsUp, MessageSquare, Filter, Search } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface ReviewsPageProps {
  onNavigate: (page: string) => void;
}

export default function ReviewsPage({ onNavigate }: ReviewsPageProps) {
  const { user } = useAuth();
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const reviews = [
    {
      id: '1',
      reviewer: {
        name: 'Alice Martin',
        avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      course: 'Python pour débutants',
      rating: 5,
      comment: 'Excellent cours ! Marie explique très bien et les exercices sont parfaits pour débuter en programmation.',
      date: '2024-01-15',
      helpful: 12,
      response: null
    },
    {
      id: '2',
      reviewer: {
        name: 'Bob Durand',
        avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      course: 'JavaScript Avancé',
      rating: 4,
      comment: 'Très bon cours, contenu riche. Peut-être un peu rapide pour certains concepts.',
      date: '2024-01-12',
      helpful: 8,
      response: 'Merci pour votre retour ! Je vais adapter le rythme pour les prochaines sessions.'
    },
    {
      id: '3',
      reviewer: {
        name: 'Claire Petit',
        avatar: 'https://images.pexels.com/photos/3771115/pexels-photo-3771115.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      course: 'React Basics',
      rating: 5,
      comment: 'Parfait pour débuter avec React. Les exemples pratiques sont très utiles.',
      date: '2024-01-10',
      helpful: 15,
      response: null
    },
    {
      id: '4',
      reviewer: {
        name: 'David Moreau',
        avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      course: 'Node.js Fundamentals',
      rating: 3,
      comment: 'Cours correct mais manque d\'exemples concrets. Pourrait être amélioré.',
      date: '2024-01-08',
      helpful: 3,
      response: null
    }
  ];

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = review.course.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         review.comment.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filter === 'all') return matchesSearch;
    if (filter === '5') return review.rating === 5 && matchesSearch;
    if (filter === '4') return review.rating === 4 && matchesSearch;
    if (filter === '3') return review.rating <= 3 && matchesSearch;
    if (filter === 'responded') return review.response && matchesSearch;
    if (filter === 'pending') return !review.response && matchesSearch;
    
    return matchesSearch;
  });

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const ratingDistribution = {
    5: reviews.filter(r => r.rating === 5).length,
    4: reviews.filter(r => r.rating === 4).length,
    3: reviews.filter(r => r.rating === 3).length,
    2: reviews.filter(r => r.rating === 2).length,
    1: reviews.filter(r => r.rating === 1).length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Avis et évaluations</h1>
          <p className="text-gray-600">
            {user?.role === 'teacher' ? 'Consultez les avis de vos élèves' : 'Vos avis sur les cours suivis'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Rating Summary */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4">Résumé des notes</h3>
              
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-gray-900">{averageRating.toFixed(1)}</div>
                <div className="flex items-center justify-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.round(averageRating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-600">{reviews.length} avis</p>
              </div>

              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="flex items-center space-x-2">
                    <span className="text-sm w-3">{rating}</span>
                    <Star className="h-3 w-3 text-yellow-400 fill-current" />
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{
                          width: `${(ratingDistribution[rating] / reviews.length) * 100}%`
                        }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-6">{ratingDistribution[rating]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Filtres</h3>
              
              <div className="space-y-2">
                {[
                  { id: 'all', label: 'Tous les avis' },
                  { id: '5', label: '5 étoiles' },
                  { id: '4', label: '4 étoiles' },
                  { id: '3', label: '3 étoiles et moins' },
                  { id: 'responded', label: 'Avec réponse' },
                  { id: 'pending', label: 'Sans réponse' }
                ].map((filterOption) => (
                  <button
                    key={filterOption.id}
                    onClick={() => setFilter(filterOption.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      filter === filterOption.id
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {filterOption.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-3">
            {/* Search and Sort */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher dans les avis..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
                <select className="border border-gray-300 rounded-lg px-3 py-2">
                  <option>Plus récents</option>
                  <option>Plus anciens</option>
                  <option>Note croissante</option>
                  <option>Note décroissante</option>
                  <option>Plus utiles</option>
                </select>
              </div>
            </div>

            {/* Reviews */}
            <div className="space-y-6">
              {filteredReviews.map((review) => (
                <div key={review.id} className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={review.reviewer.avatar}
                      alt={review.reviewer.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-gray-900">{review.reviewer.name}</h4>
                          <p className="text-sm text-gray-600">{review.course}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-1 mb-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-xs text-gray-500">{review.date}</p>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 mb-4">{review.comment}</p>
                      
                      {review.response && (
                        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <MessageSquare className="h-4 w-4 text-emerald-600" />
                            <span className="text-sm font-medium text-emerald-900">Réponse de l'enseignant</span>
                          </div>
                          <p className="text-sm text-emerald-800">{review.response}</p>
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between">
                        <button className="flex items-center space-x-2 text-gray-500 hover:text-gray-700">
                          <ThumbsUp className="h-4 w-4" />
                          <span className="text-sm">Utile ({review.helpful})</span>
                        </button>
                        
                        {user?.role === 'teacher' && !review.response && (
                          <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm">
                            Répondre
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredReviews.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <Star className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Aucun avis trouvé
                </h3>
                <p className="text-gray-600">
                  Aucun avis ne correspond à vos critères de recherche.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}