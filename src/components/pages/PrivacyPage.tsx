import React from 'react';
import { Shield, Calendar } from 'lucide-react';

interface PrivacyPageProps {
  onNavigate: (page: string) => void;
}

export default function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <Shield className="h-16 w-16 text-emerald-200 mx-auto mb-6" />
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Politique de Confidentialité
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
            <h2>1. Introduction</h2>
            <p>
              Titcha s'engage à protéger la confidentialité et la sécurité de vos données personnelles. 
              Cette politique explique comment nous collectons, utilisons et protégeons vos informations 
              conformément aux lois camerounaises sur la protection des données.
            </p>

            <h2>2. Responsable du traitement</h2>
            <p>
              <strong>Titcha SARL</strong><br />
              Quartier Bastos<br />
              Yaoundé, Cameroun<br />
              Email : privacy@titcha.cm<br />
              Téléphone : +237 6XX XXX XXX
            </p>

            <h2>3. Données collectées</h2>
            <h3>3.1 Données d'identification</h3>
            <ul>
              <li>Nom et prénom</li>
              <li>Adresse email</li>
              <li>Numéro de téléphone</li>
              <li>Date de naissance</li>
              <li>Adresse postale</li>
            </ul>

            <h3>3.2 Données de profil</h3>
            <ul>
              <li>Photo de profil</li>
              <li>Biographie</li>
              <li>Qualifications et diplômes (enseignants)</li>
              <li>Préférences d'apprentissage (élèves)</li>
            </ul>

            <h3>3.3 Données de transaction</h3>
            <ul>
              <li>Historique des réservations</li>
              <li>Informations de paiement (cryptées)</li>
              <li>Évaluations et avis</li>
              <li>Messages échangés sur la plateforme</li>
            </ul>

            <h3>3.4 Données techniques</h3>
            <ul>
              <li>Adresse IP</li>
              <li>Type de navigateur et appareil</li>
              <li>Pages visitées et temps de navigation</li>
              <li>Cookies et technologies similaires</li>
            </ul>

            <h2>4. Finalités du traitement</h2>
            <h3>4.1 Fourniture du service</h3>
            <ul>
              <li>Création et gestion de votre compte</li>
              <li>Mise en relation entre enseignants et élèves</li>
              <li>Traitement des réservations et paiements</li>
              <li>Communication entre utilisateurs</li>
            </ul>

            <h3>4.2 Amélioration du service</h3>
            <ul>
              <li>Analyse de l'utilisation de la plateforme</li>
              <li>Développement de nouvelles fonctionnalités</li>
              <li>Personnalisation de l'expérience utilisateur</li>
            </ul>

            <h3>4.3 Sécurité et conformité</h3>
            <ul>
              <li>Prévention de la fraude</li>
              <li>Respect des obligations légales</li>
              <li>Résolution des litiges</li>
            </ul>

            <h2>5. Base légale du traitement</h2>
            <p>Nous traitons vos données sur la base de :</p>
            <ul>
              <li><strong>Exécution du contrat :</strong> Pour fournir nos services</li>
              <li><strong>Intérêt légitime :</strong> Pour améliorer nos services et assurer la sécurité</li>
              <li><strong>Consentement :</strong> Pour les communications marketing (optionnel)</li>
              <li><strong>Obligation légale :</strong> Pour respecter nos obligations réglementaires</li>
            </ul>

            <h2>6. Partage des données</h2>
            <h3>6.1 Avec d'autres utilisateurs</h3>
            <p>
              Certaines informations de votre profil sont visibles par les autres utilisateurs 
              (nom, photo, évaluations, biographie pour les enseignants).
            </p>

            <h3>6.2 Avec nos partenaires</h3>
            <ul>
              <li><strong>Partenaires de paiement :</strong> Pour le traitement des paiements</li>
              <li><strong>Prestataires techniques :</strong> Pour l'hébergement et la maintenance</li>
              <li><strong>Services d'analyse :</strong> Pour améliorer nos services (données anonymisées)</li>
            </ul>

            <h3>6.3 Obligations légales</h3>
            <p>
              Nous pouvons partager vos données si requis par la loi camerounaise ou pour protéger nos droits légitimes.
            </p>

            <h2>7. Transferts internationaux</h2>
            <p>
              Vos données sont principalement traitées au Cameroun. 
              Tout transfert vers des pays tiers est encadré par des garanties appropriées.
            </p>

            <h2>8. Durée de conservation</h2>
            <ul>
              <li><strong>Comptes actifs :</strong> Pendant toute la durée d'utilisation du service</li>
              <li><strong>Comptes fermés :</strong> 3 ans après la fermeture</li>
              <li><strong>Données de transaction :</strong> 10 ans pour les obligations comptables</li>
              <li><strong>Données marketing :</strong> 3 ans après le dernier contact</li>
            </ul>

            <h2>9. Vos droits</h2>
            <p>Conformément aux lois camerounaises, vous disposez des droits suivants :</p>

            <h3>9.1 Droit d'accès</h3>
            <p>Vous pouvez demander l'accès à vos données personnelles.</p>

            <h3>9.2 Droit de rectification</h3>
            <p>Vous pouvez corriger vos données inexactes ou incomplètes.</p>

            <h3>9.3 Droit à l'effacement</h3>
            <p>Vous pouvez demander la suppression de vos données dans certains cas.</p>

            <h3>9.4 Droit à la limitation</h3>
            <p>Vous pouvez demander la limitation du traitement de vos données.</p>

            <h3>9.5 Droit à la portabilité</h3>
            <p>Vous pouvez récupérer vos données dans un format structuré.</p>

            <h3>9.6 Droit d'opposition</h3>
            <p>Vous pouvez vous opposer au traitement de vos données pour des raisons légitimes.</p>

            <h3>9.7 Exercice de vos droits</h3>
            <p>
              Pour exercer vos droits, contactez-nous à : 
              <a href="mailto:privacy@titcha.cm" className="text-emerald-600 hover:text-emerald-700">
                privacy@titcha.cm
              </a>
            </p>

            <h2>10. Sécurité des données</h2>
            <p>Nous mettons en place des mesures techniques et organisationnelles appropriées :</p>
            <ul>
              <li>Chiffrement des données sensibles</li>
              <li>Accès restreint aux données personnelles</li>
              <li>Surveillance et détection des intrusions</li>
              <li>Sauvegardes régulières et sécurisées</li>
              <li>Formation du personnel à la protection des données</li>
            </ul>

            <h2>11. Cookies</h2>
            <p>
              Nous utilisons des cookies pour améliorer votre expérience. 
              Vous pouvez gérer vos préférences de cookies dans les paramètres de votre navigateur.
            </p>

            <h3>11.1 Types de cookies</h3>
            <ul>
              <li><strong>Cookies essentiels :</strong> Nécessaires au fonctionnement du site</li>
              <li><strong>Cookies de performance :</strong> Pour analyser l'utilisation du site</li>
              <li><strong>Cookies de personnalisation :</strong> Pour adapter le contenu</li>
            </ul>

            <h2>12. Mineurs</h2>
            <p>
              Les mineurs de moins de 16 ans doivent obtenir l'autorisation de leurs parents 
              pour utiliser nos services. Nous ne collectons pas sciemment de données d'enfants de moins de 13 ans.
            </p>

            <h2>13. Modifications de la politique</h2>
            <p>
              Nous pouvons modifier cette politique de confidentialité. 
              Les modifications importantes vous seront notifiées par email ou via la plateforme.
            </p>

            <h2>14. Réclamations</h2>
            <p>
              Si vous estimez que vos droits ne sont pas respectés, vous pouvez déposer une réclamation 
              auprès des autorités camerounaises compétentes en matière de protection des données.
            </p>

            <h2>15. Contact</h2>
            <p>
              Pour toute question relative à cette politique de confidentialité :
            </p>
            <ul>
              <li>Email : <a href="mailto:privacy@titcha.cm" className="text-emerald-600 hover:text-emerald-700">privacy@titcha.cm</a></li>
              <li>Courrier : Titcha SARL - DPO, Quartier Bastos, Yaoundé, Cameroun</li>
            </ul>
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