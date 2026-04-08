import React from 'react';
import { FileText, Calendar } from 'lucide-react';

interface CGUPageProps {
  onNavigate: (page: string) => void;
}

export default function CGUPage({ onNavigate }: CGUPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <FileText className="h-16 w-16 text-emerald-200 mx-auto mb-6" />
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Conditions Générales d'Utilisation
            </h1>
            <div className="flex items-center justify-center space-x-2 text-emerald-100">
              <Calendar className="h-5 w-5" />
              <span>Dernière mise à jour : 1er janvier 2024</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="prose prose-lg max-w-none">
            <h2>1. Objet</h2>
            <p>
              Les présentes Conditions Générales d'Utilisation (CGU) régissent l'utilisation de la plateforme Titcha, 
              marketplace éducative permettant la mise en relation entre enseignants et élèves au Cameroun.
            </p>

            <h2>2. Définitions</h2>
            <ul>
              <li><strong>Plateforme :</strong> Le site web et l'application mobile Titcha</li>
              <li><strong>Utilisateur :</strong> Toute personne utilisant la plateforme</li>
              <li><strong>Enseignant :</strong> Utilisateur proposant des cours sur la plateforme</li>
              <li><strong>Élève :</strong> Utilisateur réservant des cours sur la plateforme</li>
              <li><strong>Cours :</strong> Service éducatif proposé par un enseignant</li>
            </ul>

            <h2>3. Inscription et compte utilisateur</h2>
            <h3>3.1 Conditions d'inscription</h3>
            <p>
              L'inscription sur Titcha est ouverte à toute personne physique majeure ou mineure avec autorisation parentale. 
              L'utilisateur s'engage à fournir des informations exactes et à jour.
            </p>

            <h3>3.2 Vérification des enseignants</h3>
            <p>
              Les enseignants doivent fournir des justificatifs de leur identité et de leurs qualifications. 
              Titcha se réserve le droit de refuser ou suspendre tout compte ne respectant pas nos critères de qualité.
            </p>

            <h2>4. Utilisation de la plateforme</h2>
            <h3>4.1 Obligations générales</h3>
            <p>L'utilisateur s'engage à :</p>
            <ul>
              <li>Utiliser la plateforme de manière loyale et conforme à sa destination</li>
              <li>Respecter les droits des autres utilisateurs</li>
              <li>Ne pas porter atteinte à l'ordre public et aux bonnes mœurs</li>
              <li>Ne pas diffuser de contenu illégal, diffamatoire ou inapproprié</li>
            </ul>

            <h3>4.2 Obligations spécifiques aux enseignants</h3>
            <p>Les enseignants s'engagent à :</p>
            <ul>
              <li>Fournir des cours de qualité conformes aux descriptions</li>
              <li>Respecter les horaires convenus avec les élèves</li>
              <li>Maintenir un niveau de professionnalisme approprié</li>
              <li>Signaler tout problème ou incident</li>
            </ul>

            <h2>5. Réservations et paiements</h2>
            <h3>5.1 Processus de réservation</h3>
            <p>
              Les élèves peuvent réserver des cours en sélectionnant un créneau disponible et en procédant au paiement. 
              La réservation est confirmée après validation du paiement.
            </p>

            <h3>5.2 Tarification et commission</h3>
            <p>
              Les prix sont fixés librement par les enseignants. Titcha prélève une commission de 10% sur chaque transaction 
              pour couvrir les frais de plateforme, de paiement et de support.
            </p>

            <h3>5.3 Paiements</h3>
            <p>
              Les paiements sont traités de manière sécurisée par nos partenaires de paiement. Les enseignants reçoivent leurs 
              paiements chaque semaine, déduction faite de la commission.
            </p>

            <h2>6. Annulations et remboursements</h2>
            <h3>6.1 Annulation par l'élève</h3>
            <ul>
              <li>Annulation gratuite jusqu'à 24h avant le cours</li>
              <li>Annulation entre 24h et 2h avant : 50% de remboursement</li>
              <li>Annulation moins de 2h avant : aucun remboursement</li>
            </ul>

            <h3>6.2 Annulation par l'enseignant</h3>
            <p>
              En cas d'annulation par l'enseignant, l'élève est remboursé intégralement. 
              Les annulations répétées peuvent entraîner la suspension du compte enseignant.
            </p>

            <h2>7. Évaluations et avis</h2>
            <p>
              Après chaque cours, élèves et enseignants peuvent s'évaluer mutuellement. 
              Les avis doivent être constructifs et respectueux. Titcha se réserve le droit de modérer les contenus inappropriés.
            </p>

            <h2>8. Responsabilités</h2>
            <h3>8.1 Responsabilité de Titcha</h3>
            <p>
              Titcha agit en tant qu'intermédiaire technique. Nous ne sommes pas responsables du contenu des cours 
              ou de la qualité de l'enseignement dispensé.
            </p>

            <h3>8.2 Responsabilité des utilisateurs</h3>
            <p>
              Chaque utilisateur est responsable de ses actes sur la plateforme et des conséquences de l'utilisation du service.
            </p>

            <h2>9. Protection des données</h2>
            <p>
              Le traitement des données personnelles est régi par notre Politique de Confidentialité, 
              conforme aux lois camerounaises sur la protection des données.
            </p>

            <h2>10. Propriété intellectuelle</h2>
            <p>
              Les contenus de la plateforme sont protégés par le droit d'auteur. 
              Les enseignants conservent leurs droits sur leurs contenus pédagogiques.
            </p>

            <h2>11. Suspension et résiliation</h2>
            <p>
              Titcha peut suspendre ou résilier un compte en cas de non-respect des présentes CGU, 
              après mise en demeure restée sans effet.
            </p>

            <h2>12. Modification des CGU</h2>
            <p>
              Titcha se réserve le droit de modifier les présentes CGU. 
              Les utilisateurs seront informés des modifications par email et devront accepter les nouvelles conditions.
            </p>

            <h2>13. Droit applicable et juridiction</h2>
            <p>
              Les présentes CGU sont soumises au droit camerounais. 
              En cas de litige, les tribunaux de Yaoundé seront seuls compétents.
            </p>

            <h2>14. Contact</h2>
            <p>
              Pour toute question relative aux présentes CGU, vous pouvez nous contacter à l'adresse : 
              <a href="mailto:legal@titcha.cm" className="text-emerald-600 hover:text-emerald-700">
                legal@titcha.cm
              </a>
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Version 1.0 - Entrée en vigueur le 1er janvier 2024
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
              >
                Nous contacter
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}