import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Smartphone, Building } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import BookingCalendar, { BookingSlot } from '../BookingCalendar';
import BookingReceiptGenerator from '../BookingReceiptGenerator';

interface BookingPageProps {
  onNavigate: (page: string) => void;
  courseId: string | null;
}

export default function BookingPage({ onNavigate, courseId }: BookingPageProps) {
  const { user } = useAuth();
  const [selectedSlot, setSelectedSlot] = useState<BookingSlot | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('mobile_money');
  const [showReceipt, setShowReceipt] = useState(false);
  const [bookingData, setBookingData] = useState(null);

  // Mock course data
  const course = {
    id: courseId || '1',
    title: 'Mathématiques - Terminale C',
    teacher: {
      name: 'Dr. Marie Ngono',
      email: 'marie.ngono@titcha.cm',
      avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    price: 5000, // Prix en FCFA par heure
    subject: 'Mathématiques',
    level: 'Terminale C',
    image: 'https://images.pexels.com/photos/3729557/pexels-photo-3729557.jpeg?auto=compress&cs=tinysrgb&w=400'
  };

  const calculatePricing = (slot: BookingSlot) => {
    const totalHours = slot.duration * slot.units;
    const totalAmount = course.price * totalHours;
    const commission = Math.round(totalAmount * 0.10); // 10% commission
    const tax = Math.round(totalAmount * 0.10); // 10% taxe
    const teacherAmount = totalAmount - commission - tax;

    return {
      pricePerHour: course.price,
      totalAmount,
      commission,
      tax,
      teacherAmount,
      platformFee: commission + tax
    };
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) {
      alert('Veuillez sélectionner un créneau');
      return;
    }

    // Simuler le traitement du paiement
    const pricing = calculatePricing(selectedSlot);
    const bookingId = `TITCHA${Date.now()}`;
    
    const receipt = {
      bookingId,
      course: {
        title: course.title,
        subject: course.subject,
        level: course.level
      },
      teacher: course.teacher,
      students: [
        {
          name: `${user?.firstName} ${user?.lastName}`,
          email: user?.email || ''
        }
      ],
      booking: {
        date: selectedSlot.date,
        startTime: selectedSlot.startTime,
        duration: selectedSlot.duration,
        units: selectedSlot.units,
        totalHours: selectedSlot.duration * selectedSlot.units
      },
      pricing,
      paymentDate: new Date().toISOString()
    };

    setBookingData(receipt);
    setShowReceipt(true);
  };

  if (!user) {
    onNavigate('login');
    return null;
  }

  if (showReceipt && bookingData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <button
              onClick={() => setShowReceipt(false)}
              className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 font-medium mb-4"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Retour à la réservation</span>
            </button>
            <h1 className="text-3xl font-bold text-gray-900">Réservation Confirmée ✅</h1>
            <p className="text-gray-600">Votre cours a été réservé avec succès</p>
          </div>

          <BookingReceiptGenerator
            bookingData={bookingData}
            onDownload={() => {
              alert('Reçu téléchargé avec succès !');
              onNavigate('student-dashboard');
            }}
          />

          <div className="mt-8 text-center">
            <button
              onClick={() => onNavigate('student-dashboard')}
              className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
            >
              Retour au tableau de bord
            </button>
          </div>
        </div>
      </div>
    );
  }

  const pricing = selectedSlot ? calculatePricing(selectedSlot) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => onNavigate('course-detail', courseId)}
            className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 font-medium mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Retour au cours</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Réserver votre cours</h1>
          <p className="text-gray-600">Choisissez vos créneaux et finalisez votre réservation</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulaire de réservation */}
          <div className="lg:col-span-2">
            <form onSubmit={handleBooking} className="space-y-8">
              {/* Résumé du cours */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4">📚 Cours sélectionné</h2>
                <div className="flex items-center space-x-4">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{course.title}</h3>
                    <p className="text-gray-600">Par {course.teacher.name}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                      <span>📍 {course.level}</span>
                      <span>💰 {course.price.toLocaleString()} FCFA/heure</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sélection des créneaux */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4">📅 Choisir vos créneaux</h2>
                <BookingCalendar
                  onSlotSelect={setSelectedSlot}
                  selectedSlot={selectedSlot}
                />
              </div>

              {/* Méthode de paiement */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4">💳 Méthode de paiement</h2>
                
                <div className="space-y-4 mb-6">
                  <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="payment"
                      value="mobile_money"
                      checked={paymentMethod === 'mobile_money'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="text-emerald-600"
                    />
                    <Smartphone className="h-5 w-5 text-green-600" />
                    <div>
                      <span className="font-medium">Mobile Money</span>
                      <p className="text-sm text-gray-600">Orange Money, MTN Mobile Money</p>
                    </div>
                  </label>
                  
                  <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="payment"
                      value="bank_transfer"
                      checked={paymentMethod === 'bank_transfer'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="text-emerald-600"
                    />
                    <Building className="h-5 w-5 text-blue-600" />
                    <div>
                      <span className="font-medium">Virement Bancaire</span>
                      <p className="text-sm text-gray-600">Banques camerounaises</p>
                    </div>
                  </label>

                  <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="text-emerald-600"
                    />
                    <CreditCard className="h-5 w-5 text-purple-600" />
                    <div>
                      <span className="font-medium">Carte Bancaire</span>
                      <p className="text-sm text-gray-600">Visa, Mastercard</p>
                    </div>
                  </label>
                </div>

                {paymentMethod === 'mobile_money' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-medium text-green-900 mb-2">Instructions Mobile Money</h4>
                    <ol className="text-sm text-green-800 space-y-1">
                      <li>1. Composez le code de votre opérateur</li>
                      <li>2. Entrez le montant: {pricing?.totalAmount.toLocaleString()} FCFA</li>
                      <li>3. Numéro marchand: 237XXXXXXX</li>
                      <li>4. Confirmez le paiement</li>
                    </ol>
                  </div>
                )}
              </div>

              {/* Bouton de confirmation */}
              <button
                type="submit"
                disabled={!selectedSlot}
                className="w-full py-4 px-6 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed text-lg"
              >
                {pricing ? `Confirmer la réservation - ${pricing.totalAmount.toLocaleString()} FCFA` : 'Sélectionnez un créneau'}
              </button>
            </form>
          </div>

          {/* Résumé de la réservation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h3 className="text-lg font-semibold mb-4">📋 Résumé</h3>
              
              {selectedSlot && pricing ? (
                <div className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Prix par heure:</span>
                      <span className="font-medium">{course.price.toLocaleString()} FCFA</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Durée par unité:</span>
                      <span className="font-medium">{selectedSlot.duration}h</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Nombre d'unités:</span>
                      <span className="font-medium">{selectedSlot.units}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Heures totales:</span>
                      <span className="font-medium">{selectedSlot.duration * selectedSlot.units}h</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between">
                      <span className="font-semibold">Sous-total:</span>
                      <span className="font-bold">{pricing.totalAmount.toLocaleString()} FCFA</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Commission plateforme (10%):</span>
                      <span>{pricing.commission.toLocaleString()} FCFA</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Taxes (10%):</span>
                      <span>{pricing.tax.toLocaleString()} FCFA</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between">
                      <span className="font-bold text-lg">Total à payer:</span>
                      <span className="font-bold text-lg text-emerald-600">{pricing.totalAmount.toLocaleString()} FCFA</span>
                    </div>
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mt-4">
                    <h4 className="font-medium text-emerald-900 mb-2">💰 Répartition</h4>
                    <div className="text-sm text-emerald-800 space-y-1">
                      <div className="flex justify-between">
                        <span>Enseignant reçoit:</span>
                        <span className="font-medium">{pricing.teacherAmount.toLocaleString()} FCFA</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Frais plateforme:</span>
                        <span className="font-medium">{pricing.platformFee.toLocaleString()} FCFA</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">Sélectionnez un créneau pour voir le résumé</p>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="text-xs text-gray-500 space-y-1">
                  <p>✅ Paiement sécurisé</p>
                  <p>✅ Annulation gratuite 24h avant</p>
                  <p>✅ Confirmation immédiate</p>
                  <p>✅ Reçu téléchargeable</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}