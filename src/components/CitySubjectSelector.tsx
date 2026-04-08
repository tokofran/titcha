import React, { useState } from 'react';
import { MapPin, BookOpen, Plus, X } from 'lucide-react';
import { cameroonCities, cameroonSubjects, educationLevels } from '../data/cameroonData';

interface CitySubjectSelectorProps {
  selectedCity: string;
  selectedSubject: string;
  selectedLevel: string;
  onCityChange: (city: string) => void;
  onSubjectChange: (subject: string) => void;
  onLevelChange: (level: string) => void;
  onAddCity?: (city: string) => void;
  onAddSubject?: (subject: string) => void;
  showAddOptions?: boolean;
  showSearch?: boolean;
}

export default function CitySubjectSelector({
  selectedCity,
  selectedSubject,
  selectedLevel,
  onCityChange,
  onSubjectChange,
  onLevelChange,
  onAddCity,
  onAddSubject,
  showAddOptions = false,
  showSearch = false
}: CitySubjectSelectorProps) {
  const [showCityInput, setShowCityInput] = useState(false);
  const [showSubjectInput, setShowSubjectInput] = useState(false);
  const [newCity, setNewCity] = useState('');
  const [newSubject, setNewSubject] = useState('');
  const [citySearch, setCitySearch] = useState('');
  const [filteredSubjects, setFilteredSubjects] = useState<string[]>([]);

  // Filtrer les villes selon la recherche
  const filteredCities = cameroonCities.filter(city =>
    city.toLowerCase().includes(citySearch.toLowerCase())
  );

  // Filtrer les matières selon le niveau sélectionné
  React.useEffect(() => {
    let subjects: string[] = [];
    
    if (selectedLevel.includes('Primaire')) {
      subjects = cameroonSubjects.primaire;
    } else if (selectedLevel.includes('1er cycle')) {
      subjects = cameroonSubjects.secondaire_1er_cycle;
    } else if (selectedLevel.includes('2nd cycle')) {
      subjects = cameroonSubjects.secondaire_2nd_cycle;
    } else if (selectedLevel.includes('Technique')) {
      subjects = cameroonSubjects.technique;
    } else if (selectedLevel.includes('Universitaire')) {
      subjects = cameroonSubjects.universitaire;
    } else if (selectedLevel.includes('Professionnel')) {
      subjects = cameroonSubjects.professionnel;
    } else {
      // Si aucun niveau spécifique, montrer toutes les matières
      subjects = [
        ...cameroonSubjects.primaire,
        ...cameroonSubjects.secondaire_1er_cycle,
        ...cameroonSubjects.secondaire_2nd_cycle,
        ...cameroonSubjects.technique,
        ...cameroonSubjects.universitaire,
        ...cameroonSubjects.professionnel
      ].filter((subject, index, array) => array.indexOf(subject) === index); // Supprimer les doublons
    }
    
    setFilteredSubjects(subjects.sort());
  }, [selectedLevel]);

  const handleAddCity = () => {
    if (newCity.trim() && onAddCity) {
      onAddCity(newCity.trim());
      onCityChange(newCity.trim());
      setNewCity('');
      setShowCityInput(false);
    }
  };

  const handleAddSubject = () => {
    if (newSubject.trim() && onAddSubject) {
      onAddSubject(newSubject.trim());
      onSubjectChange(newSubject.trim());
      setNewSubject('');
      setShowSubjectInput(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Sélection du niveau d'éducation */}
      {!showSearch && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <BookOpen className="inline h-4 w-4 mr-2" />
            Niveau d'éducation *
          </label>
          <select
            value={selectedLevel}
            onChange={(e) => onLevelChange(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            required
          >
            <option value="">Sélectionner un niveau</option>
            {educationLevels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>
      )}

      {/* Sélection de la ville */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <MapPin className="inline h-4 w-4 mr-2" />
          Ville {!showSearch && '*'}
        </label>
        <div className="space-y-2">
          {showSearch && (
            <input
              type="text"
              placeholder="Rechercher une ville..."
              value={citySearch}
              onChange={(e) => setCitySearch(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          )}
          
          <select
            value={selectedCity}
            onChange={(e) => {
              if (e.target.value === 'add_new') {
                setShowCityInput(true);
              } else {
                onCityChange(e.target.value);
              }
            }}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            required={!showSearch}
          >
            <option value="">
              {showSearch ? 'Toutes les villes' : 'Sélectionner une ville'}
            </option>
            {filteredCities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
            {showAddOptions && (
              <option value="add_new" className="text-emerald-600 font-medium">
                + Ajouter une nouvelle ville
              </option>
            )}
          </select>

          {showCityInput && (
            <div className="flex space-x-2">
              <input
                type="text"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                placeholder="Nom de la nouvelle ville"
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <button
                onClick={handleAddCity}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
              >
                <Plus className="h-4 w-4" />
              </button>
              <button
                onClick={() => {
                  setShowCityInput(false);
                  setNewCity('');
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Sélection de la matière */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <BookOpen className="inline h-4 w-4 mr-2" />
          Matière {!showSearch && '*'}
        </label>
        <div className="space-y-2">
          <select
            value={selectedSubject}
            onChange={(e) => {
              if (e.target.value === 'add_new') {
                setShowSubjectInput(true);
              } else {
                onSubjectChange(e.target.value);
              }
            }}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            required={!showSearch}
            disabled={!showSearch && !selectedLevel}
          >
            <option value="">
              {showSearch ? 'Toutes les matières' : 
               selectedLevel ? 'Sélectionner une matière' : 'Sélectionnez d\'abord un niveau'}
            </option>
            {(showSearch ? 
              [...new Set([
                ...cameroonSubjects.primaire,
                ...cameroonSubjects.secondaire_1er_cycle,
                ...cameroonSubjects.secondaire_2nd_cycle,
                ...cameroonSubjects.technique,
                ...cameroonSubjects.universitaire,
                ...cameroonSubjects.professionnel
              ])].sort() : 
              filteredSubjects
            ).map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
            {showAddOptions && (showSearch || selectedLevel) && (
              <option value="add_new" className="text-emerald-600 font-medium">
                + Ajouter une nouvelle matière
              </option>
            )}
          </select>

          {showSubjectInput && (
            <div className="flex space-x-2">
              <input
                type="text"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                placeholder="Nom de la nouvelle matière"
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <button
                onClick={handleAddSubject}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
              >
                <Plus className="h-4 w-4" />
              </button>
              <button
                onClick={() => {
                  setShowSubjectInput(false);
                  setNewSubject('');
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {selectedLevel && !showSearch && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm text-blue-800">
            <strong>Niveau sélectionné :</strong> {selectedLevel}
          </p>
          <p className="text-xs text-blue-600 mt-1">
            Les matières affichées correspondent à ce niveau d'éducation camerounais.
          </p>
        </div>
      )}
    </div>
  );
}