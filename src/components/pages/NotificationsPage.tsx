import React, { useState } from 'react';
import { Bell, Check, X, MessageSquare, Calendar, DollarSign, Star, Settings } from 'lucide-react';

interface NotificationsPageProps {
  onNavigate: (page: string) => void;
}

export default function NotificationsPage({ onNavigate }: NotificationsPageProps) {
  const [filter, setFilter] = useState('all');

  const notifications = [
    {
      id: '1',
      type: 'booking',
      title: 'Nouvelle réservation',
      message: 'Marie Dubois a réservé votre cours "Python Débutant"',
      time: '2 minutes',
      read: false,
      icon: Calendar,
      color: 'text-emerald-600'
    },
    {
      id: '2',
      type: 'message',
      title: 'Nouveau message',
      message: 'Jean Martin vous a envoyé un message',
      time: '1 heure',
      read: false,
      icon: MessageSquare,
      color: 'text-blue-600'
    },
    {
      id: '3',
      type: 'payment',
      title: 'Paiement reçu',
      message: 'Vous avez reçu 45€ pour le cours "JavaScript Avancé"',
      time: '3 heures',
      read: true,
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      id: '4',
      type: 'review',
      title: 'Nouvel avis',
      message: 'Sophie Durand a laissé un avis 5 étoiles',
      time: '1 jour',
      read: true,
      icon: Star,
      color: 'text-yellow-600'
    },
    {
      id: '5',
      type: 'system',
      title: 'Cours approuvé',
      message: 'Votre cours "React Basics" a été approuvé',
      time: '2 jours',
      read: true,
      icon: Check,
      color: 'text-emerald-600'
    }
  ];

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : filter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications.filter(n => n.type === filter);

  const markAsRead = (id: string) => {
    // Simulate marking as read
    console.log('Marking notification as read:', id);
  };

  const markAllAsRead = () => {
    // Simulate marking all as read
    console.log('Marking all notifications as read');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600">Restez informé de toute l'activité</p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={markAllAsRead}
              className="px-4 py-2 text-emerald-600 hover:text-emerald-700 font-medium"
            >
              Tout marquer comme lu
            </button>
            <button
              onClick={() => onNavigate('profile')}
              className="p-2 text-gray-600 hover:text-gray-900"
            >
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Toutes' },
              { id: 'unread', label: 'Non lues' },
              { id: 'booking', label: 'Réservations' },
              { id: 'message', label: 'Messages' },
              { id: 'payment', label: 'Paiements' },
              { id: 'review', label: 'Avis' },
              { id: 'system', label: 'Système' }
            ].map((filterOption) => (
              <button
                key={filterOption.id}
                onClick={() => setFilter(filterOption.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === filterOption.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filterOption.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications List */}
        <div className="bg-white rounded-xl shadow-sm">
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Aucune notification
              </h3>
              <p className="text-gray-600">
                Vous n'avez aucune notification pour le moment.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-6 hover:bg-gray-50 transition-colors ${
                    !notification.read ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 p-2 rounded-full bg-gray-100 ${notification.color}`}>
                      <notification.icon className="h-5 w-5" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className={`text-sm font-medium ${
                            !notification.read ? 'text-gray-900' : 'text-gray-700'
                          }`}>
                            {notification.title}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-2">
                            Il y a {notification.time}
                          </p>
                        </div>
                        
                        <div className="flex items-center space-x-2 ml-4">
                          {!notification.read && (
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          )}
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="p-1 text-gray-400 hover:text-gray-600"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-gray-600">
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
          <h3 className="text-lg font-semibold mb-4">Paramètres de notification</h3>
          <div className="space-y-4">
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Nouvelles réservations</span>
              <input type="checkbox" className="rounded border-gray-300 text-emerald-600" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Nouveaux messages</span>
              <input type="checkbox" className="rounded border-gray-300 text-emerald-600" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Paiements reçus</span>
              <input type="checkbox" className="rounded border-gray-300 text-emerald-600" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Nouveaux avis</span>
              <input type="checkbox" className="rounded border-gray-300 text-emerald-600" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Rappels de cours</span>
              <input type="checkbox" className="rounded border-gray-300 text-emerald-600" defaultChecked />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}