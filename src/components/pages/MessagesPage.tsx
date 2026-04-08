import React, { useState } from 'react';
import { Search, Send, Paperclip, MoreVertical, Phone, Video, Info, Smile, Image, File } from 'lucide-react';

interface MessagesPageProps {
  onNavigate: (page: string) => void;
}

export default function MessagesPage({ onNavigate }: MessagesPageProps) {
  const [selectedConversation, setSelectedConversation] = useState('1');
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const conversations = [
    {
      id: '1',
      participant: 'Marie Ngono',
      avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
      lastMessage: 'Merci pour le cours d\'aujourd\'hui ! J\'ai beaucoup appris.',
      timestamp: '14:30',
      unread: 2,
      online: true,
      role: 'teacher',
      course: 'Python pour débutants'
    },
    {
      id: '2',
      participant: 'Jean Mballa',
      avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150',
      lastMessage: 'À quelle heure demain pour le cours de maths ?',
      timestamp: '12:15',
      unread: 0,
      online: false,
      role: 'teacher',
      course: 'Mathématiques Terminale'
    },
    {
      id: '3',
      participant: 'Sophie Atangana',
      avatar: 'https://images.pexels.com/photos/3771115/pexels-photo-3771115.jpeg?auto=compress&cs=tinysrgb&w=150',
      lastMessage: 'J\'ai une question sur l\'exercice 3',
      timestamp: 'Hier',
      unread: 1,
      online: true,
      role: 'student',
      course: 'Anglais Business'
    },
    {
      id: '4',
      participant: 'Pierre Essomba',
      avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
      lastMessage: 'Parfait, à bientôt !',
      timestamp: 'Hier',
      unread: 0,
      online: false,
      role: 'teacher',
      course: 'Piano débutant'
    }
  ];

  const messages = [
    {
      id: '1',
      senderId: '2',
      content: 'Bonjour ! J\'ai une question concernant le cours de demain.',
      timestamp: '14:25',
      isMe: false,
      type: 'text'
    },
    {
      id: '2',
      senderId: '1',
      content: 'Bonjour ! Bien sûr, je vous écoute. 😊',
      timestamp: '14:26',
      isMe: true,
      type: 'text'
    },
    {
      id: '3',
      senderId: '2',
      content: 'Est-ce que vous pourriez m\'envoyer les supports de cours à l\'avance ?',
      timestamp: '14:27',
      isMe: false,
      type: 'text'
    },
    {
      id: '4',
      senderId: '1',
      content: 'Absolument ! Je vous les envoie dans quelques minutes.',
      timestamp: '14:28',
      isMe: true,
      type: 'text'
    },
    {
      id: '5',
      senderId: '1',
      content: 'https://example.com/python-course.pdf',
      timestamp: '14:29',
      isMe: true,
      type: 'file',
      fileName: 'Cours Python - Chapitre 1.pdf',
      fileSize: '2.3 MB'
    },
    {
      id: '6',
      senderId: '2',
      content: 'Merci beaucoup ! C\'est parfait.',
      timestamp: '14:30',
      isMe: false,
      type: 'text'
    },
    {
      id: '7',
      senderId: '2',
      content: 'Merci pour le cours d\'aujourd\'hui ! J\'ai beaucoup appris.',
      timestamp: '14:30',
      isMe: false,
      type: 'text'
    }
  ];

  const emojis = ['😊', '😂', '❤️', '👍', '👎', '😢', '😮', '😡', '🎉', '🔥', '💯', '👏'];

  const filteredConversations = conversations.filter(conv =>
    conv.participant.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      // Simuler l'envoi du message
      console.log('Sending message:', newMessage);
      setNewMessage('');
      setShowEmojiPicker(false);
    }
  };

  const handleEmojiClick = (emoji: string) => {
    setNewMessage(prev => prev + emoji);
    setShowEmojiPicker(false);
  };

  const selectedConv = conversations.find(c => c.id === selectedConversation);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-600">Communiquez avec vos enseignants et élèves</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ height: '700px' }}>
          <div className="flex h-full">
            {/* Liste des conversations */}
            <div className="w-1/3 border-r border-gray-200 flex flex-col">
              {/* Recherche */}
              <div className="p-4 border-b border-gray-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher une conversation..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Conversations */}
              <div className="flex-1 overflow-y-auto">
                {filteredConversations.map((conversation) => (
                  <button
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation.id)}
                    className={`w-full p-4 text-left hover:bg-gray-50 border-b border-gray-100 transition-colors ${
                      selectedConversation === conversation.id ? 'bg-emerald-50 border-emerald-200' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <img
                          src={conversation.avatar}
                          alt={conversation.participant}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        {conversation.online && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center space-x-2">
                            <p className="font-medium text-gray-900 truncate">
                              {conversation.participant}
                            </p>
                            <span className={`px-2 py-0.5 text-xs rounded-full ${
                              conversation.role === 'teacher' 
                                ? 'bg-blue-100 text-blue-800' 
                                : 'bg-green-100 text-green-800'
                            }`}>
                              {conversation.role === 'teacher' ? 'Enseignant' : 'Élève'}
                            </span>
                          </div>
                          <span className="text-xs text-gray-500">
                            {conversation.timestamp}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mb-1">{conversation.course}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-gray-600 truncate">
                            {conversation.lastMessage}
                          </p>
                          {conversation.unread > 0 && (
                            <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-medium text-white bg-emerald-600 rounded-full">
                              {conversation.unread}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Zone de chat */}
            <div className="flex-1 flex flex-col">
              {selectedConv ? (
                <>
                  {/* En-tête du chat */}
                  <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <img
                          src={selectedConv.avatar}
                          alt={selectedConv.participant}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        {selectedConv.online && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{selectedConv.participant}</h3>
                        <div className="flex items-center space-x-2">
                          <p className="text-sm text-gray-500">
                            {selectedConv.online ? 'En ligne' : 'Hors ligne'}
                          </p>
                          <span className="text-gray-300">•</span>
                          <p className="text-sm text-gray-500">{selectedConv.course}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                        <Phone className="h-5 w-5" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                        <Video className="h-5 w-5" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                        <Info className="h-5 w-5" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                        <MoreVertical className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.isMe ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-xs lg:max-w-md ${message.isMe ? 'order-2' : 'order-1'}`}>
                          {message.type === 'text' ? (
                            <div
                              className={`px-4 py-2 rounded-lg ${
                                message.isMe
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-gray-100 text-gray-900'
                              }`}
                            >
                              <p className="text-sm">{message.content}</p>
                            </div>
                          ) : message.type === 'file' ? (
                            <div
                              className={`px-4 py-3 rounded-lg border ${
                                message.isMe
                                  ? 'bg-emerald-600 text-white border-emerald-700'
                                  : 'bg-gray-100 text-gray-900 border-gray-200'
                              }`}
                            >
                              <div className="flex items-center space-x-3">
                                <File className="h-8 w-8 text-red-500" />
                                <div>
                                  <p className="text-sm font-medium">{message.fileName}</p>
                                  <p className="text-xs opacity-75">{message.fileSize}</p>
                                </div>
                              </div>
                            </div>
                          ) : null}
                          <p
                            className={`text-xs mt-1 ${
                              message.isMe ? 'text-right text-emerald-100' : 'text-gray-500'
                            }`}
                          >
                            {message.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Zone de saisie */}
                  <div className="p-4 border-t border-gray-200">
                    {/* Picker d'emojis */}
                    {showEmojiPicker && (
                      <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                        <div className="grid grid-cols-6 gap-2">
                          {emojis.map((emoji, index) => (
                            <button
                              key={index}
                              onClick={() => handleEmojiClick(emoji)}
                              className="text-xl hover:bg-gray-200 rounded p-1 transition-colors"
                            >
                              {emoji}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <form onSubmit={handleSendMessage} className="flex items-end space-x-2">
                      <div className="flex space-x-1">
                        <button
                          type="button"
                          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                          <Paperclip className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                          <Image className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                          <Smile className="h-5 w-5" />
                        </button>
                      </div>
                      <div className="flex-1 relative">
                        <textarea
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          onKeyPress={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              handleSendMessage(e);
                            }
                          }}
                          placeholder="Tapez votre message..."
                          rows={1}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                          style={{ minHeight: '40px', maxHeight: '120px' }}
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={!newMessage.trim()}
                        className="p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Send className="h-5 w-5" />
                      </button>
                    </form>
                    
                    <p className="text-xs text-gray-500 mt-2">
                      Appuyez sur Entrée pour envoyer, Shift+Entrée pour une nouvelle ligne
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Sélectionnez une conversation
                    </h3>
                    <p className="text-gray-600">
                      Choisissez une conversation pour commencer à discuter
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}