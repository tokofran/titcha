import React, { useState } from 'react';
import { BookOpen, Calendar, Star, Clock, MessageSquare, Settings, User, Heart, Euro, TrendingDown } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useFinancialData } from '../../hooks/useFinancialData';

interface StudentDashboardProps {
  onNavigate: (page: string) => void;
}

export default function StudentDashboard({ onNavigate }: StudentDashboardProps) {
  const { user } = useAuth();
  const { transactions, stats, loading } = useFinancialData(user);
  const [activeTab, setActiveTab] = useState('overview');

  // Vérifier si c'est un nouveau compte
  const joinDate = new Date(user?.joinDate || '');
  const now = new Date();
  const daysSinceJoin = Math.floor((now.getTime() - joinDate.getTime()) / (1000 * 60 * 60 * 24));
  const isNewAccount = daysSinceJoin < 7;

  const upcomingCourses = [
    {
      id: '1',
      title: 'Python pour débutants',
      teacher: 'Marie Dubois',
      date: '2024-01-15',
      time: '14:00',
      image: 'https://images.pexels.com/photos/1181672/pexels-photo-1181672.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: '2',
      title: 'Mathématiques Terminale S',
      teacher: 'Jean Martin',
      date: '2024-01-16',
      time: '10:00',
      image: 'https://images.pexels.com/photos/3729557/pexels-photo-3729557.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const completedCourses = [
    {
      id: '1',
      title: 'Introduction à JavaScript',
      teacher: 'Sophie Durand',
      completedDate: '2024-01-10',
      rating: 5,
      image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: '2',
      title: 'Anglais conversationnel',
      teacher: 'Sarah Johnson',
      completedDate: '2024-01-08',
      rating: 4,
      image: 'https://images.pexels.com/photos/3771115/pexels-photo-3771115.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de votre tableau de bord...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Mon tableau de bord
              {isNewAccount && (
                <span className="ml-3 px-3 py-1 bg-emerald-100 text-emerald-800 text-sm rounded-full">
                  Nouveau compte
                </span>
              )}
            </h1>
            <p className="text-gray-600">
              {isNewAccount 
                ? 'Bienvenue ! Découvrez nos cours et commencez votre apprentissage.' 
                : 'Suivez votre progression et gérez vos cours'
              }
            </p>
          </div>
          <button
            onClick={() => onNavigate('search')}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Trouver des cours
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Cours suivis</p>
                <p className="text-2xl font-bold text-gray-900">
                  {isNewAccount ? '0' : stats.completedCourses}
                </p>
              </div>
              <div className="p-3 rounded-full bg-gray-100 text-emerald-600">
                <BookOpen className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Heures d'apprentissage</p>
                <p className="text-2xl font-bold text-gray-900">
                  {isNewAccount ? '0h' : '24h'}
                </p>
              </div>
              <div className="p-3 rounded-full bg-gray-100 text-blue-600">
                <Clock className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Dépenses ce mois</p>
                <p className="text-2xl font-bold text-gray-900 flex items-center">
                  <Euro className="h-5 w-5 mr-1" />
                  {stats.monthlyExpenses.toFixed(2)}
                </p>
              </div>
              <div className="p-3 rounded-full bg-gray-100 text-red-600">
                <TrendingDown className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Cours favoris</p>
                <p className="text-2xl font-bold text-gray-900">
                  {isNewAccount ? '0' : '5'}
                </p>
              </div>
              <div className="p-3 rounded-full bg-gray-100 text-red-600">
                <Heart className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Welcome Message for New Accounts */}
        {isNewAccount && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">
                  Bienvenue sur EduMarket ! 🎓
                </h3>
                <p className="text-blue-700 mb-4">
                  Votre compte élève a été créé avec succès. Découvrez des milliers de cours 
                  avec des enseignants passionnés et commencez votre parcours d'apprentissage.
                </p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                    <span className="text-blue-800">Explorez nos cours par matière</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-bold">2</div>
                    <span className="text-gray-600">Réservez votre premier cours</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-bold">3</div>
                    <span className="text-gray-600">Commencez à apprendre !</span>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('search')}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Découvrir les cours
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Vue d\'ensemble', icon: BookOpen },
                { id: 'finances', label: 'Mes dépenses', icon: Euro },
                { id: 'upcoming', label: 'Cours à venir', icon: Calendar },
                { id: 'completed', label: 'Cours terminés', icon: Star },
                { id: 'messages', label: 'Messages', icon: MessageSquare },
                { id: 'settings', label: 'Paramètres', icon: Settings }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-emerald-600 text-emerald-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {isNewAccount ? (
                  <div className="text-center py-12">
                    <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Commencez votre parcours d'apprentissage
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Explorez nos cours et réservez votre première session avec un enseignant.
                    </p>
                    <button
                      onClick={() => onNavigate('search')}
                      className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
                    >
                      Découvrir les cours
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Upcoming Courses */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Prochains cours</h3>
                      <div className="space-y-3">
                        {upcomingCourses.slice(0, 3).map((course) => (
                          <div key={course.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                            <img
                              src={course.image}
                              alt={course.title}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <p className="font-medium">{course.title}</p>
                              <p className="text-sm text-gray-600">Par {course.teacher}</p>
                              <p className="text-sm text-gray-500">{course.date} à {course.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Progress Chart Placeholder */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Votre progression</h3>
                      <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                        <p className="text-gray-500">Graphique de progression</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Finances Tab */}
            {activeTab === 'finances' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">Mes dépenses d'apprentissage</h3>
                
                {isNewAccount ? (
                  <div className="text-center py-12">
                    <Euro className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Aucune dépense pour le moment
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Vos achats de cours et dépenses d'apprentissage apparaîtront ici.
                    </p>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 max-w-md mx-auto">
                      <h4 className="font-medium text-emerald-900 mb-2">💡 Investissez dans votre avenir</h4>
                      <ul className="text-sm text-emerald-800 space-y-1">
                        <li>• Paiements sécurisés</li>
                        <li>• Annulation gratuite 24h avant</li>
                        <li>• Suivi détaillé de vos dépenses</li>
                        <li>• Certificats de formation</li>
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Financial Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <TrendingDown className="h-5 w-5 text-red-600" />
                          <span className="font-medium text-red-900">Dépenses totales</span>
                        </div>
                        <p className="text-2xl font-bold text-red-900">€{stats.totalExpenses.toFixed(2)}</p>
                      </div>
                      
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Calendar className="h-5 w-5 text-blue-600" />
                          <span className="font-medium text-blue-900">Ce mois</span>
                        </div>
                        <p className="text-2xl font-bold text-blue-900">€{stats.monthlyExpenses.toFixed(2)}</p>
                      </div>
                      
                      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <BookOpen className="h-5 w-5 text-emerald-600" />
                          <span className="font-medium text-emerald-900">Cours suivis</span>
                        </div>
                        <p className="text-2xl font-bold text-emerald-900">{stats.completedCourses}</p>
                      </div>
                    </div>

                    {/* Recent Transactions */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">Achats récents</h4>
                      <div className="space-y-3">
                        {transactions.slice(0, 5).map((transaction) => (
                          <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                            <div>
                              <p className="font-medium">{transaction.description}</p>
                              <p className="text-sm text-gray-600">
                                Enseignant: {transaction.teacherName}
                              </p>
                              <p className="text-sm text-gray-500">{transaction.date}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-red-600">-€{transaction.amount}</p>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                transaction.status === 'completed'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-orange-100 text-orange-800'
                              }`}>
                                {transaction.status === 'completed' ? 'Payé' : 'En attente'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Upcoming Courses Tab */}
            {activeTab === 'upcoming' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">Cours à venir</h3>
                {isNewAccount ? (
                  <div className="text-center py-12">
                    <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Aucun cours programmé
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Réservez votre premier cours pour commencer votre apprentissage.
                    </p>
                    <button
                      onClick={() => onNavigate('search')}
                      className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
                    >
                      Réserver un cours
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {upcomingCourses.map((course) => (
                      <div key={course.id} className="border border-gray-200 rounded-xl overflow-hidden">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                          <h4 className="font-semibold mb-2">{course.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">Par {course.teacher}</p>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-500">{course.date}</span>
                            <span className="font-medium text-emerald-600">{course.time}</span>
                          </div>
                          <div className="mt-4 flex space-x-2">
                            <button className="flex-1 px-3 py-2 bg-emerald-600 text-white rounded-lg text-sm hover:bg-emerald-700">
                              Rejoindre
                            </button>
                            <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                              Annuler
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Completed Courses Tab */}
            {activeTab === 'completed' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">Cours terminés</h3>
                {isNewAccount ? (
                  <div className="text-center py-12">
                    <Star className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Aucun cours terminé
                    </h3>
                    <p className="text-gray-600">
                      Vos cours terminés et certificats apparaîtront ici.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {completedCourses.map((course) => (
                      <div key={course.id} className="border border-gray-200 rounded-xl overflow-hidden">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                          <h4 className="font-semibold mb-2">{course.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">Par {course.teacher}</p>
                          <p className="text-sm text-gray-500 mb-3">Terminé le {course.completedDate}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-1">
                              <span className="text-sm text-gray-600">Votre note:</span>
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < course.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <button className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded text-sm">
                              Certificat
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Messages Tab */}
            {activeTab === 'messages' && (
              <div className="text-center py-12">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucun message</h3>
                <p className="text-gray-600">Vos conversations avec les enseignants apparaîtront ici</p>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">Paramètres du compte</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Préférences de notification
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-emerald-600" defaultChecked />
                        <span className="ml-2 text-sm">Rappels de cours</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-emerald-600" defaultChecked />
                        <span className="ml-2 text-sm">Nouveaux messages</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-emerald-600" />
                        <span className="ml-2 text-sm">Recommandations de cours</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fuseau horaire
                    </label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                      <option>Europe/Paris (UTC+1)</option>
                      <option>Europe/London (UTC+0)</option>
                      <option>America/New_York (UTC-5)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}