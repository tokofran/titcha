import React, { useState } from 'react';
import { Users, BookOpen, DollarSign, AlertTriangle, TrendingUp, Eye, Ban, Check, X } from 'lucide-react';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

export default function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Utilisateurs totaux', value: '12,450', icon: Users, color: 'text-blue-600', change: '+12%' },
    { label: 'Cours actifs', value: '3,280', icon: BookOpen, color: 'text-emerald-600', change: '+8%' },
    { label: 'Revenus ce mois', value: '45,230,000 FCFA', icon: DollarSign, color: 'text-green-600', change: '+15%' },
    { label: 'Signalements', value: '23', icon: AlertTriangle, color: 'text-red-600', change: '-5%' }
  ];

  const pendingUsers = [
    { id: '1', name: 'Marie Ngono', email: 'marie@example.com', role: 'teacher', joinDate: '2024-01-15' },
    { id: '2', name: 'Jean Mballa', email: 'jean@example.com', role: 'teacher', joinDate: '2024-01-14' },
    { id: '3', name: 'Sophie Atangana', email: 'sophie@example.com', role: 'teacher', joinDate: '2024-01-13' }
  ];

  const pendingCourses = [
    { id: '1', title: 'Python Avancé', teacher: 'Marie Ngono', price: 6000, status: 'pending' },
    { id: '2', title: 'React Native', teacher: 'Jean Mballa', price: 7000, status: 'pending' },
    { id: '3', title: 'Design UX/UI', teacher: 'Sophie Atangana', price: 5000, status: 'pending' }
  ];

  const reports = [
    { id: '1', type: 'Cours', title: 'Contenu inapproprié', reporter: 'Élève123', status: 'pending' },
    { id: '2', type: 'Utilisateur', title: 'Comportement abusif', reporter: 'Prof456', status: 'investigating' },
    { id: '3', type: 'Paiement', title: 'Transaction suspecte', reporter: 'Système', status: 'resolved' }
  ];

  const recentTransactions = [
    { id: '1', course: 'Python Débutant', student: 'Alice Nkomo', teacher: 'Marie Ngono', amount: 5000, commission: 500, date: '2024-01-15' },
    { id: '2', course: 'Maths Terminale', student: 'Bob Essomba', teacher: 'Jean Mballa', amount: 4000, commission: 400, date: '2024-01-15' },
    { id: '3', course: 'Anglais Business', student: 'Claire Fouda', teacher: 'Sarah Atangana', amount: 3500, commission: 350, date: '2024-01-14' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Titcha - Administration</h1>
          <p className="text-gray-600">Tableau de bord administrateur</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} ce mois
                  </p>
                </div>
                <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Vue d\'ensemble', icon: TrendingUp },
                { id: 'users', label: 'Utilisateurs', icon: Users },
                { id: 'courses', label: 'Cours', icon: BookOpen },
                { id: 'reports', label: 'Signalements', icon: AlertTriangle },
                { id: 'transactions', label: 'Transactions', icon: DollarSign }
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
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Pending Approvals */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Approbations en attente</h3>
                    <div className="space-y-3">
                      <div className="p-4 border border-orange-200 bg-orange-50 rounded-lg">
                        <p className="font-medium text-orange-800">3 nouveaux enseignants</p>
                        <p className="text-sm text-orange-600">À vérifier et approuver</p>
                      </div>
                      <div className="p-4 border border-blue-200 bg-blue-50 rounded-lg">
                        <p className="font-medium text-blue-800">5 nouveaux cours</p>
                        <p className="text-sm text-blue-600">En attente de modération</p>
                      </div>
                      <div className="p-4 border border-red-200 bg-red-50 rounded-lg">
                        <p className="font-medium text-red-800">2 signalements</p>
                        <p className="text-sm text-red-600">Nécessitent une investigation</p>
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Activité récente</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium">Nouveau cours approuvé</p>
                          <p className="text-xs text-gray-600">Il y a 2 heures</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium">Enseignant vérifié</p>
                          <p className="text-xs text-gray-600">Il y a 4 heures</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium">Signalement résolu</p>
                          <p className="text-xs text-gray-600">Il y a 6 heures</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">Gestion des utilisateurs</h3>
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">Enseignants en attente d'approbation</h4>
                  {pendingUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <p className="text-sm text-gray-500">Inscrit le {user.joinDate}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-green-600 hover:bg-green-50 rounded">
                          <Check className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Courses Tab */}
            {activeTab === 'courses' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">Modération des cours</h3>
                <div className="space-y-4">
                  {pendingCourses.map((course) => (
                    <div key={course.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium">{course.title}</p>
                        <p className="text-sm text-gray-600">Par {course.teacher}</p>
                        <p className="text-sm text-emerald-600 font-medium">{course.price.toLocaleString()} FCFA</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-green-600 hover:bg-green-50 rounded">
                          <Check className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reports Tab */}
            {activeTab === 'reports' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">Signalements</h3>
                <div className="space-y-4">
                  {reports.map((report) => (
                    <div key={report.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium">{report.title}</p>
                        <p className="text-sm text-gray-600">Type: {report.type}</p>
                        <p className="text-sm text-gray-500">Signalé par {report.reporter}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          report.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          report.status === 'investigating' ? 'bg-blue-100 text-blue-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {report.status === 'pending' ? 'En attente' :
                           report.status === 'investigating' ? 'Investigation' : 'Résolu'}
                        </span>
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Transactions Tab */}
            {activeTab === 'transactions' && (
              <div>
                <h3 className="text-lg font-semibold mb-6">Transactions récentes</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Cours</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Élève</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Enseignant</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Montant</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Commission</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentTransactions.map((transaction) => (
                        <tr key={transaction.id} className="border-b border-gray-100">
                          <td className="py-3 px-4">{transaction.course}</td>
                          <td className="py-3 px-4">{transaction.student}</td>
                          <td className="py-3 px-4">{transaction.teacher}</td>
                          <td className="py-3 px-4 font-medium">{transaction.amount.toLocaleString()} FCFA</td>
                          <td className="py-3 px-4 text-emerald-600">{transaction.commission.toLocaleString()} FCFA</td>
                          <td className="py-3 px-4 text-gray-600">{transaction.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}