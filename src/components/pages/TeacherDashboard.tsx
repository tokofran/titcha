import React, { useState } from 'react';
import { Plus, BookOpen, Users, DollarSign, Star, Calendar, MessageSquare, Settings, TrendingUp, Clock, Euro } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useFinancialData } from '../../hooks/useFinancialData';

interface TeacherDashboardProps {
  onNavigate: (page: string) => void;
}

export default function TeacherDashboard({ onNavigate }: TeacherDashboardProps) {
  const { user } = useAuth();
  const { transactions, stats, loading } = useFinancialData(user);
  const [activeTab, setActiveTab] = useState('overview');

  // Vérifier si c'est un nouveau compte
  const joinDate = new Date(user?.joinDate || '');
  const now = new Date();
  const daysSinceJoin = Math.floor((now.getTime() - joinDate.getTime()) / (1000 * 60 * 60 * 24));
  const isNewAccount = daysSinceJoin < 7;

  const recentBookings = [
    { id: '1', student: 'Marie Dubois', course: 'Python Débutant', date: '2024-01-15', time: '14:00', status: 'confirmed' },
    { id: '2', student: 'Jean Martin', course: 'JavaScript Avancé', date: '2024-01-16', time: '10:00', status: 'pending' },
    { id: '3', student: 'Sophie Durand', course: 'React Basics', date: '2024-01-17', time: '16:00', status: 'confirmed' }
  ];

  const courses = [
    {
      id: '1',
      title: 'Python pour débutants',
      students: 15,
      rating: 4.9,
      price: 45,
      status: 'active',
      image: 'https://images.pexels.com/photos/1181672/pexels-photo-1181672.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: '2',
      title: 'JavaScript Avancé',
      students: 8,
      rating: 4.8,
      price: 55,
      status: 'active',
      image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=300'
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
              Tableau de bord enseignant
              {isNewAccount && (
                <span className="ml-3 px-3 py-1 bg-emerald-100 text-emerald-800 text-sm rounded-full">
                  Nouveau compte
                </span>
              )}
            </h1>
            <p className="text-gray-600">
              {isNewAccount 
                ? 'Bienvenue ! Commencez par créer votre premier cours.' 
                : 'Gérez vos cours et suivez vos performances'
              }
            </p>
          </div>
          <button
            onClick={() => onNavigate('create-course')}
            className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Nouveau cours</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Cours actifs</p>
                <p className="text-2xl font-bold text-gray-900">
                  {isNewAccount ? '0' : courses.length}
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
                <p className="text-sm text-gray-600 mb-1">Élèves totaux</p>
                <p className="text-2xl font-bold text-gray-900">
                  {isNewAccount ? '0' : '23'}
                </p>
              </div>
              <div className="p-3 rounded-full bg-gray-100 text-blue-600">
                <Users className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Revenus ce mois</p>
                <p className="text-2xl font-bold text-gray-900 flex items-center">
                  <Euro className="h-5 w-5 mr-1" />
                  {stats.monthlyIncome.toFixed(2)}
                </p>
                {stats.pendingPayments > 0 && (
                  <p className="text-sm text-orange-600">
                    €{stats.pendingPayments} en attente
                  </p>
                )}
              </div>
              <div className="p-3 rounded-full bg-gray-100 text-green-600">
                <DollarSign className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Note moyenne</p>
                <p className="text-2xl font-bold text-gray-900">
                  {isNewAccount ? '-' : stats.averageRating.toFixed(1)}
                </p>
              </div>
              <div className="p-3 rounded-full bg-gray-100 text-yellow-600">
                <Star className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Welcome Message for New Accounts */}
        {isNewAccount && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-emerald-900 mb-2">
                  Bienvenue sur EduMarket ! 🎉
                </h3>
                <p className="text-emerald-700 mb-4">
                  Votre compte enseignant a été créé avec succès. Pour commencer à gagner de l'argent, 
                  suivez ces étapes simples :
                </p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                    <span className="text-emerald-800">Créez votre premier cours</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-bold">2</div>
                    <span className="text-gray-600">Attendez l'approbation (24-48h)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-bold">3</div>
                    <span className="text-gray-600">Commencez à recevoir des réservations</span>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('create-course')}
                  className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
                >
                  Créer mon premier cours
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
                { id: 'overview', label: 'Vue d\'ensemble', icon: TrendingUp },
                { id: 'finances', label: 'Finances', icon: DollarSign },
                { id: 'courses', label: 'Mes cours', icon: BookOpen },
                { id: 'bookings', label: 'Réservations', icon: Calendar },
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
                      Aucune activité pour le moment
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Créez votre premier cours pour commencer à voir vos statistiques ici.
                    </p>
                    <button
                      onClick={() => onNavigate('create-course')}
                      className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
                    >
                      Créer un cours
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Bookings */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Réservations récentes</h3>
                      <div className="space-y-3">
                        {recentBookings.map((booking) => (
                          <div key={booking.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                            <div>
                              <p className="font-medium">{booking.student}</p>
                              <p className="text-sm text-gray-600">{booking.course}</p>
                              <p className="text-sm text-gray-500">{booking.date} à {booking.time}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              booking.status === 'confirmed'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {booking.status === 'confirmed' ? 'Confirmé' : 'En attente'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Performance Chart Placeholder */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Performances ce mois</h3>
                      <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                        <p className="text-gray-500">Graphique des performances</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Finances Tab */}
            {activeTab === 'finances' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">Gestion financière</h3>
                
                {isNewAccount ? (
                  <div className="text-center py-12">
                    <Euro className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Aucune transaction pour le moment
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Vos revenus et transactions apparaîtront ici une fois que vous aurez donné vos premiers cours.
                    </p>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
                      <h4 className="font-medium text-blue-900 mb-2">💡 Comment ça marche ?</h4>
                      <ul className="text-sm text-blue-800 space-y-1">
                        <li>• Vous fixez vos prix librement</li>
                        <li>• Commission de 10% sur chaque vente</li>
                        <li>• Paiements hebdomadaires automatiques</li>
                        <li>• Suivi détaillé de tous vos revenus</li>
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Financial Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <TrendingUp className="h-5 w-5 text-green-600" />
                          <span className="font-medium text-green-900">Revenus totaux</span>
                        </div>
                        <p className="text-2xl font-bold text-green-900">€{stats.totalIncome.toFixed(2)}</p>
                      </div>
                      
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Clock className="h-5 w-5 text-orange-600" />
                          <span className="font-medium text-orange-900">En attente</span>
                        </div>
                        <p className="text-2xl font-bold text-orange-900">€{stats.pendingPayments.toFixed(2)}</p>
                      </div>
                      
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <BookOpen className="h-5 w-5 text-blue-600" />
                          <span className="font-medium text-blue-900">Cours donnés</span>
                        </div>
                        <p className="text-2xl font-bold text-blue-900">{stats.completedCourses}</p>
                      </div>
                    </div>

                    {/* Recent Transactions */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-4">Transactions récentes</h4>
                      <div className="space-y-3">
                        {transactions.slice(0, 5).map((transaction) => (
                          <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                            <div>
                              <p className="font-medium">{transaction.description}</p>
                              <p className="text-sm text-gray-600">
                                Élève: {transaction.studentName}
                              </p>
                              <p className="text-sm text-gray-500">{transaction.date}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-green-600">+€{transaction.amount}</p>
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

            {/* Courses Tab */}
            {activeTab === 'courses' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">Mes cours</h3>
                  <button
                    onClick={() => onNavigate('create-course')}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    Ajouter un cours
                  </button>
                </div>
                
                {isNewAccount ? (
                  <div className="text-center py-12">
                    <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Aucun cours créé
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Créez votre premier cours pour commencer à enseigner et gagner de l'argent.
                    </p>
                    <button
                      onClick={() => onNavigate('create-course')}
                      className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
                    >
                      Créer mon premier cours
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course) => (
                      <div key={course.id} className="border border-gray-200 rounded-xl overflow-hidden">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                          <h4 className="font-semibold mb-2">{course.title}</h4>
                          <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                            <span>{course.students} élèves</span>
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span>{course.rating}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-bold text-emerald-600">€{course.price}</span>
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              course.status === 'active'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {course.status === 'active' ? 'Actif' : 'Inactif'}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Other tabs remain the same but with empty state handling */}
            {activeTab === 'bookings' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Toutes les réservations</h3>
                {isNewAccount ? (
                  <div className="text-center py-12">
                    <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Aucune réservation
                    </h3>
                    <p className="text-gray-600">
                      Les réservations de vos cours apparaîtront ici.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {recentBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div>
                          <p className="font-medium">{booking.student}</p>
                          <p className="text-sm text-gray-600">{booking.course}</p>
                          <p className="text-sm text-gray-500">{booking.date} à {booking.time}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            booking.status === 'confirmed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {booking.status === 'confirmed' ? 'Confirmé' : 'En attente'}
                          </span>
                          <button className="px-3 py-1 bg-emerald-600 text-white rounded text-sm hover:bg-emerald-700">
                            Gérer
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="text-center py-12">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucun message</h3>
                <p className="text-gray-600">Vos conversations avec les élèves apparaîtront ici</p>
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">Paramètres du compte</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Disponibilité par défaut
                    </label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                      <option>Lundi - Vendredi, 9h-18h</option>
                      <option>Tous les jours, 8h-20h</option>
                      <option>Personnalisé</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Notifications
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-emerald-600" defaultChecked />
                        <span className="ml-2 text-sm">Nouvelles réservations</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-emerald-600" defaultChecked />
                        <span className="ml-2 text-sm">Messages des élèves</span>
                      </label>
                    </div>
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