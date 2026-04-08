import React, { useState } from 'react';
import { Calendar, Clock, Users, Plus, Minus } from 'lucide-react';
import { timeSlots, courseDurations } from '../data/cameroonData';

interface BookingCalendarProps {
  onSlotSelect: (slot: BookingSlot) => void;
  selectedSlot: BookingSlot | null;
}

export interface BookingSlot {
  date: string;
  startTime: string;
  duration: number;
  units: number;
}

export default function BookingCalendar({ onSlotSelect, selectedSlot }: BookingCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedDuration, setSelectedDuration] = useState<number>(1);
  const [units, setUnits] = useState<number>(1);

  // Générer les 30 prochains jours
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        value: date.toISOString().split('T')[0],
        label: date.toLocaleDateString('fr-FR', { 
          weekday: 'short', 
          day: 'numeric', 
          month: 'short' 
        })
      });
    }
    return dates;
  };

  const dates = generateDates();

  const handleSlotSelection = () => {
    if (selectedDate && selectedTime) {
      const slot: BookingSlot = {
        date: selectedDate,
        startTime: selectedTime,
        duration: selectedDuration,
        units: units
      };
      onSlotSelect(slot);
    }
  };

  React.useEffect(() => {
    handleSlotSelection();
  }, [selectedDate, selectedTime, selectedDuration, units]);

  const calculateEndTime = (startTime: string, duration: number) => {
    const [hours, minutes] = startTime.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes + (duration * 60);
    const endHours = Math.floor(totalMinutes / 60);
    const endMinutes = totalMinutes % 60;
    return `${endHours.toString().padStart(2, '0')}:${endMinutes.toString().padStart(2, '0')}`;
  };

  const calculateTotalPrice = (basePrice: number) => {
    return basePrice * selectedDuration * units;
  };

  return (
    <div className="space-y-6">
      {/* Sélection de la date */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          <Calendar className="inline h-4 w-4 mr-2" />
          Choisir une date
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
          {dates.map((date) => (
            <button
              key={date.value}
              onClick={() => setSelectedDate(date.value)}
              className={`p-3 text-sm rounded-lg border transition-colors ${
                selectedDate === date.value
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                  : 'border-gray-300 hover:border-emerald-300 hover:bg-gray-50'
              }`}
            >
              {date.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sélection de l'heure */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          <Clock className="inline h-4 w-4 mr-2" />
          Choisir une heure de début
        </label>
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
          {timeSlots.map((time) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`p-2 text-sm rounded-lg border transition-colors ${
                selectedTime === time
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                  : 'border-gray-300 hover:border-emerald-300 hover:bg-gray-50'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* Durée du cours */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Durée du cours
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {courseDurations.map((duration) => (
            <button
              key={duration.value}
              onClick={() => setSelectedDuration(duration.value)}
              className={`p-3 text-sm rounded-lg border transition-colors ${
                selectedDuration === duration.value
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                  : 'border-gray-300 hover:border-emerald-300 hover:bg-gray-50'
              }`}
            >
              {duration.label}
            </button>
          ))}
        </div>
      </div>

      {/* Nombre d'unités de cours */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          <Users className="inline h-4 w-4 mr-2" />
          Nombre d'unités de cours
        </label>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setUnits(Math.max(1, units - 1))}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="px-4 py-2 bg-gray-50 rounded-lg font-medium min-w-[60px] text-center">
            {units}
          </span>
          <button
            onClick={() => setUnits(units + 1)}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Plus className="h-4 w-4" />
          </button>
          <span className="text-sm text-gray-600">
            unité{units > 1 ? 's' : ''} de cours
          </span>
        </div>
      </div>

      {/* Résumé de la sélection */}
      {selectedDate && selectedTime && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
          <h4 className="font-medium text-emerald-900 mb-2">Résumé de votre réservation</h4>
          <div className="space-y-1 text-sm text-emerald-800">
            <p><strong>Date :</strong> {new Date(selectedDate).toLocaleDateString('fr-FR', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</p>
            <p><strong>Heure :</strong> {selectedTime} - {calculateEndTime(selectedTime, selectedDuration)}</p>
            <p><strong>Durée :</strong> {selectedDuration}h par unité</p>
            <p><strong>Nombre d'unités :</strong> {units}</p>
            <p><strong>Durée totale :</strong> {selectedDuration * units}h</p>
          </div>
        </div>
      )}
    </div>
  );
}