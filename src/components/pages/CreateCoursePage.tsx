import React, { useState } from 'react';
import { Upload, X, Plus, Save } from 'lucide-react';
import CitySubjectSelector from '../CitySubjectSelector';
import { cameroonCities, cameroonSubjects, educationLevels } from '../../data/cameroonData';

interface CreateCoursePageProps {
  onNavigate: (page: string) => void;
}

export default function CreateCoursePage({ onNavigate }: CreateCoursePageProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subject: '',
    level: '',
    format: '',
    price: '',
    duration: '',
    maxStudents: '',
    location: '',
    tags: [] as string[],
    images: [] as string[]
  });

  const [newTag, setNewTag] = useState('');
  const [customCities, setCustomCities] = useState<string[]>([]);
  const [customSubjects, setCustomSubjects] = useState<string[]>([]);

  const formats = ['En ligne', 'Présentiel', 'Hybride'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.title || !formData.subject || !formData.level || !formData.price) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    // Simuler la création du cours
    console.log('Course created:', formData);
    alert('Cours créé avec succès ! Il sera examiné par notre équipe dans les 24-48h.');
    onNavigate('teacher-dashboard');
  };

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, newTag.trim()]
      });
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const handleAddCity = (city: string) => {
    setCustomCities([...customCities, city]);
    // Ici, vous pourriez faire un appel API pour ajouter la ville à la base de données
    console.log('Nouvelle ville ajoutée:', city);
  };

  const handleAddSubject = (subject: string) => {
    setCustomSubjects([...customSubjects, subject]);
    // Ici, vous pourriez faire un appel API pour ajouter la matière à la base de données
    console.log('Nouvelle matière ajoutée:', subject);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => onNavigate('teacher-dashboard')}
            className="text-emerald-600 hover:text-emerald-700 font-medium mb-4"
          >
            ← Retour au tableau de bord
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Créer un nouveau cours</h1>
          <p className="text-gray-600">Partagez vos connaissances avec des élèves camerounais</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Informations de base */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-6">📚 Informations de base</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Titre du cours *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="Ex: Mathématiques - Terminale C - Préparation Baccalauréat"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description détaillée *
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="Décrivez votre cours, les objectifs d'apprentissage, la méthodologie, les supports fournis..."
                />
              </div>

              {/* Sélecteur de ville et matière */}
              <CitySubjectSelector
                selectedCity={formData.location}
                selectedSubject={formData.subject}
                selectedLevel={formData.level}
                onCityChange={(city) => setFormData({...formData, location: city})}
                onSubjectChange={(subject) => setFormData({...formData, subject: subject})}
                onLevelChange={(level) => setFormData({...formData, level: level})}
                onAddCity={handleAddCity}
                onAddSubject={handleAddSubject}
                showAddOptions={true}
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Format du cours *
                </label>
                <select
                  required
                  value={formData.format}
                  onChange={(e) => setFormData({...formData, format: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Sélectionner un format</option>
                  {formats.map(format => (
                    <option key={format} value={format}>{format}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Tarifs et logistique */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-6">💰 Tarifs et logistique</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prix par heure (FCFA) *
                </label>
                <input
                  type="number"
                  required
                  min="1000"
                  step="500"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="5000"
                />
                <p className="text-xs text-gray-500 mt-1">Prix recommandé: 3000-8000 FCFA/heure</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Durée minimale (heures) *
                </label>
                <select
                  required
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Sélectionner</option>
                  <option value="1">1 heure</option>
                  <option value="1.5">1h30</option>
                  <option value="2">2 heures</option>
                  <option value="3">3 heures</option>
                  <option value="4">4 heures</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre max d'élèves *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  max="50"
                  value={formData.maxStudents}
                  onChange={(e) => setFormData({...formData, maxStudents: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="10"
                />
              </div>
            </div>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">💡 Informations importantes</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Commission plateforme: 10% du montant total</li>
                <li>• Taxes: 10% du montant total</li>
                <li>• Vous recevrez 80% du montant payé par les élèves</li>
                <li>• Paiements hebdomadaires automatiques</li>
                <li>• Reçus PDF générés automatiquement</li>
              </ul>
            </div>
          </div>

          {/* Mots-clés */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-6">🏷️ Mots-clés</h2>
            
            <div className="mb-4">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="Ajouter un mot-clé (ex: baccalauréat, examens, exercices)"
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="ml-2 text-emerald-600 hover:text-emerald-800"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Images */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-6">📸 Images du cours</h2>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">Glissez-déposez vos images ici ou</p>
              <button
                type="button"
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
              >
                Choisir des fichiers
              </button>
              <p className="text-sm text-gray-500 mt-2">PNG, JPG jusqu'à 5MB par image</p>
            </div>
          </div>

          {/* Aperçu du calcul */}
          {formData.price && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-emerald-900 mb-4">💰 Simulation de revenus</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">{parseInt(formData.price).toLocaleString()} FCFA</div>
                  <div className="text-sm text-emerald-700">Prix par heure</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">{Math.round(parseInt(formData.price) * 0.8).toLocaleString()} FCFA</div>
                  <div className="text-sm text-emerald-700">Vous recevez par heure</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">{Math.round(parseInt(formData.price) * 0.2).toLocaleString()} FCFA</div>
                  <div className="text-sm text-emerald-700">Frais plateforme + taxes</div>
                </div>
              </div>
            </div>
          )}

          {/* Boutons de soumission */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => onNavigate('teacher-dashboard')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex items-center space-x-2 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
            >
              <Save className="h-4 w-4" />
              <span>Publier le cours</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}