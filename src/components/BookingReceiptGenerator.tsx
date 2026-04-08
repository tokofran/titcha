import React from 'react';
import { Download, FileText, Calendar, User, DollarSign, BookOpen } from 'lucide-react';

interface BookingReceiptData {
  bookingId: string;
  course: {
    title: string;
    subject: string;
    level: string;
  };
  teacher: {
    name: string;
    email: string;
  };
  students: Array<{
    name: string;
    email: string;
  }>;
  booking: {
    date: string;
    startTime: string;
    duration: number;
    units: number;
    totalHours: number;
  };
  pricing: {
    pricePerHour: number;
    totalAmount: number;
    teacherAmount: number;
    commission: number;
    tax: number;
    platformFee: number;
  };
  paymentDate: string;
}

interface BookingReceiptGeneratorProps {
  bookingData: BookingReceiptData;
  onDownload: () => void;
}

export default function BookingReceiptGenerator({ bookingData, onDownload }: BookingReceiptGeneratorProps) {
  const generatePDFContent = () => {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Reçu de Réservation - Titcha Cameroun</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
        .header { text-align: center; border-bottom: 2px solid #059669; padding-bottom: 20px; margin-bottom: 30px; }
        .logo { color: #059669; font-size: 24px; font-weight: bold; }
        .receipt-title { font-size: 20px; margin: 10px 0; }
        .section { margin: 20px 0; }
        .section-title { font-size: 16px; font-weight: bold; color: #059669; border-bottom: 1px solid #e5e7eb; padding-bottom: 5px; margin-bottom: 10px; }
        .info-row { display: flex; justify-content: space-between; margin: 8px 0; }
        .info-label { font-weight: bold; }
        .total-section { background-color: #f0fdf4; padding: 15px; border-radius: 8px; margin-top: 20px; }
        .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #666; }
        table { width: 100%; border-collapse: collapse; margin: 10px 0; }
        th, td { padding: 8px; text-align: left; border-bottom: 1px solid #e5e7eb; }
        th { background-color: #f9fafb; font-weight: bold; }
    </style>
</head>
<body>
    <div class="header">
        <div class="logo">📚 Titcha Cameroun</div>
        <div class="receipt-title">REÇU DE RÉSERVATION DE COURS</div>
        <div>Reçu N° ${bookingData.bookingId}</div>
        <div>Date d'émission: ${new Date().toLocaleDateString('fr-FR')}</div>
    </div>

    <div class="section">
        <div class="section-title">📖 INFORMATIONS DU COURS</div>
        <div class="info-row">
            <span class="info-label">Titre du cours:</span>
            <span>${bookingData.course.title}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Matière:</span>
            <span>${bookingData.course.subject}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Niveau:</span>
            <span>${bookingData.course.level}</span>
        </div>
    </div>

    <div class="section">
        <div class="section-title">👨‍🏫 ENSEIGNANT</div>
        <div class="info-row">
            <span class="info-label">Nom:</span>
            <span>${bookingData.teacher.name}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Email:</span>
            <span>${bookingData.teacher.email}</span>
        </div>
    </div>

    <div class="section">
        <div class="section-title">👥 ÉLÈVES INSCRITS (${bookingData.students.length})</div>
        <table>
            <thead>
                <tr>
                    <th>Nom</th>
                    <th>Email</th>
                </tr>
            </thead>
            <tbody>
                ${bookingData.students.map(student => `
                    <tr>
                        <td>${student.name}</td>
                        <td>${student.email}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    </div>

    <div class="section">
        <div class="section-title">📅 DÉTAILS DE LA RÉSERVATION</div>
        <div class="info-row">
            <span class="info-label">Date du cours:</span>
            <span>${new Date(bookingData.booking.date).toLocaleDateString('fr-FR', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            })}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Heure de début:</span>
            <span>${bookingData.booking.startTime}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Durée par unité:</span>
            <span>${bookingData.booking.duration}h</span>
        </div>
        <div class="info-row">
            <span class="info-label">Nombre d'unités:</span>
            <span>${bookingData.booking.units}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Durée totale:</span>
            <span>${bookingData.booking.totalHours}h</span>
        </div>
    </div>

    <div class="section">
        <div class="section-title">💰 DÉTAILS FINANCIERS</div>
        <table>
            <tr>
                <td>Prix par heure</td>
                <td>${bookingData.pricing.pricePerHour.toLocaleString()} FCFA</td>
            </tr>
            <tr>
                <td>Nombre d'heures totales</td>
                <td>${bookingData.booking.totalHours}h</td>
            </tr>
            <tr>
                <td>Montant brut</td>
                <td>${bookingData.pricing.totalAmount.toLocaleString()} FCFA</td>
            </tr>
            <tr>
                <td>Commission plateforme (10%)</td>
                <td>-${bookingData.pricing.commission.toLocaleString()} FCFA</td>
            </tr>
            <tr>
                <td>Taxe (10%)</td>
                <td>-${bookingData.pricing.tax.toLocaleString()} FCFA</td>
            </tr>
            <tr style="background-color: #f0fdf4; font-weight: bold;">
                <td>MONTANT REÇU PAR L'ENSEIGNANT</td>
                <td>${bookingData.pricing.teacherAmount.toLocaleString()} FCFA</td>
            </tr>
        </table>
    </div>

    <div class="total-section">
        <div style="text-align: center;">
            <div style="font-size: 18px; font-weight: bold; margin-bottom: 10px;">
                RÉSUMÉ FINANCIER
            </div>
            <div style="font-size: 14px; margin: 5px 0;">
                💳 Montant payé par les élèves: <strong>${bookingData.pricing.totalAmount.toLocaleString()} FCFA</strong>
            </div>
            <div style="font-size: 14px; margin: 5px 0;">
                👨‍🏫 Montant reçu par l'enseignant: <strong>${bookingData.pricing.teacherAmount.toLocaleString()} FCFA</strong>
            </div>
            <div style="font-size: 14px; margin: 5px 0;">
                🏢 Commission Titcha: <strong>${bookingData.pricing.commission.toLocaleString()} FCFA</strong>
            </div>
            <div style="font-size: 14px; margin: 5px 0;">
                🏛️ Taxes: <strong>${bookingData.pricing.tax.toLocaleString()} FCFA</strong>
            </div>
        </div>
    </div>

    <div class="footer">
        <p><strong>Titcha Cameroun</strong> - Marketplace Éducative</p>
        <p>📧 contact@titcha.cm | 📞 +237 6XX XXX XXX</p>
        <p>🌐 www.titcha.cm</p>
        <p style="margin-top: 15px; font-size: 11px;">
            Ce reçu certifie la réservation et le paiement du cours mentionné ci-dessus.<br>
            En cas de questions, veuillez contacter notre service client.<br>
            Document généré automatiquement le ${new Date().toLocaleString('fr-FR')}
        </p>
    </div>
</body>
</html>
    `;
  };

  const handleDownload = () => {
    const content = generatePDFContent();
    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `recu-reservation-${bookingData.bookingId}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onDownload();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <FileText className="h-6 w-6 text-emerald-600" />
          <h3 className="text-lg font-semibold">Reçu de Réservation</h3>
        </div>
        <button
          onClick={handleDownload}
          className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
        >
          <Download className="h-4 w-4" />
          <span>Télécharger PDF</span>
        </button>
      </div>

      {/* Aperçu du reçu */}
      <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
        <div className="text-center mb-6">
          <h4 className="text-xl font-bold text-emerald-600">📚 Titcha Cameroun</h4>
          <p className="text-lg font-semibold">REÇU DE RÉSERVATION</p>
          <p className="text-sm text-gray-600">Reçu N° {bookingData.bookingId}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
              <BookOpen className="h-4 w-4 mr-2" />
              Cours
            </h5>
            <div className="space-y-2 text-sm">
              <p><strong>Titre:</strong> {bookingData.course.title}</p>
              <p><strong>Matière:</strong> {bookingData.course.subject}</p>
              <p><strong>Niveau:</strong> {bookingData.course.level}</p>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
              <User className="h-4 w-4 mr-2" />
              Enseignant
            </h5>
            <div className="space-y-2 text-sm">
              <p><strong>Nom:</strong> {bookingData.teacher.name}</p>
              <p><strong>Email:</strong> {bookingData.teacher.email}</p>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Réservation
            </h5>
            <div className="space-y-2 text-sm">
              <p><strong>Date:</strong> {new Date(bookingData.booking.date).toLocaleDateString('fr-FR')}</p>
              <p><strong>Heure:</strong> {bookingData.booking.startTime}</p>
              <p><strong>Durée totale:</strong> {bookingData.booking.totalHours}h</p>
              <p><strong>Unités:</strong> {bookingData.booking.units}</p>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
              <DollarSign className="h-4 w-4 mr-2" />
              Finances
            </h5>
            <div className="space-y-2 text-sm">
              <p><strong>Montant total:</strong> {bookingData.pricing.totalAmount.toLocaleString()} FCFA</p>
              <p><strong>Commission (10%):</strong> {bookingData.pricing.commission.toLocaleString()} FCFA</p>
              <p><strong>Taxe (10%):</strong> {bookingData.pricing.tax.toLocaleString()} FCFA</p>
              <p className="text-emerald-600 font-bold">
                <strong>Montant enseignant:</strong> {bookingData.pricing.teacherAmount.toLocaleString()} FCFA
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-300">
          <p className="text-center text-xs text-gray-600">
            Document généré automatiquement - Titcha Cameroun
          </p>
        </div>
      </div>
    </div>
  );
}