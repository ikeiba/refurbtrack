// components/content/legal/PrivacyFR.tsx
// Traducción al francés de la página de Privacidad (autoridad de control: CNIL).
import { getIntlLocale } from "@/lib/i18n";

export function PrivacyFR({ locale }: { locale: string }) {
  return (
    <div className="space-y-6 text-sm md:text-base leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Politique de confidentialité</h1>
      <p className="text-muted-foreground text-sm">Dernière mise à jour : {new Date().toLocaleDateString(getIntlLocale(locale))}</p>

      <div className="bg-blue-50 dark:bg-blue-900/10 border-l-4 border-blue-500 p-4 my-6">
        <p className="font-semibold text-blue-800 dark:text-blue-200">Notre engagement de transparence</p>
        <p className="text-sm text-blue-700 dark:text-blue-300">
          Chez RefurbTrack, nous prenons la protection de vos données personnelles au sérieux et respectons pleinement le Règlement général sur la protection des données (RGPD) de l’Union européenne.
        </p>
      </div>

      <h3 className="text-xl font-bold mt-8">1. Responsable du traitement</h3>
      <p>
        Vous pouvez nous contacter <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">ici</a> pour exercer vos droits ou pour toute question sur le traitement de vos données.
      </p>

      <h3 className="text-xl font-bold mt-8">2. Les informations que nous collectons</h3>
      <p>
        RefurbTrack est un comparateur de prix, pas une boutique. <strong>Nous ne traitons aucun paiement et ne gérons aucune livraison.</strong> Nous ne conservons donc ni coordonnées bancaires ni adresses de livraison.
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Données de navigation :</strong> adresse IP, type de navigateur, système d’exploitation et pages visitées (via Google Analytics), pour améliorer l’expérience utilisateur et nos services.</li>
        <li><strong>E-mail (facultatif) :</strong> uniquement si vous vous inscrivez explicitement à nos alertes de prix ou à notre newsletter. Vous pouvez vous désabonner à tout moment.</li>
        <li><strong>Préférences :</strong> thème (mode sombre/clair), produits favoris et filtres enregistrés dans le stockage local de votre navigateur.</li>
        <li><strong>Cookies et traceurs :</strong> consultez notre <a href={`/${locale}/cookies`} className="text-emerald-600 hover:underline">Politique de cookies</a> pour plus de détails.</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">3. Finalités du traitement</h3>
      <p>Nous utilisons vos données pour :</p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>Fournir et améliorer notre service de comparaison de prix</li>
        <li>Analyser les tendances d’usage et les comportements agrégés (sans identifier les utilisateurs)</li>
        <li>Envoyer des alertes de prix et des communications (uniquement avec votre consentement explicite)</li>
        <li>Respecter nos obligations légales et prévenir la fraude</li>
        <li>Gérer les programmes d’affiliation avec les plateformes de vente partenaires</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">4. Base légale du traitement</h3>
      <p>
        Le traitement de vos données repose sur :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Le consentement :</strong> pour l’envoi de newsletters et d’alertes personnalisées</li>
        <li><strong>L’intérêt légitime :</strong> pour les statistiques et l’amélioration du service</li>
        <li><strong>L’exécution du contrat :</strong> pour fournir les services demandés</li>
        <li><strong>L’obligation légale :</strong> pour respecter la réglementation fiscale et commerciale</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">5. Liens d’affiliation et sites tiers</h3>
      <p>
        Notre site contient des liens vers des sites tiers. Si vous cliquez sur une offre et êtes redirigé, le site de destination peut collecter ses propres données selon sa propre politique de confidentialité. <strong>RefurbTrack n’est pas responsable des pratiques de ces sites en matière de confidentialité.</strong>
      </p>
      <p className="mt-4">
        Nous participons à des programmes d’affiliation via le réseau <strong>Awin</strong>. Les liens d’affiliation passent par le domaine de suivi d’Awin, qui utilise des codes de suivi et des cookies pour attribuer les ventes générées depuis notre site ; cela nous permet de percevoir une commission sans surcoût pour vous. Avec le clic, nous transmettons un numéro de référence interne, sans aucune donnée personnelle, pour rapprocher nos statistiques des commissions. Lorsqu’une boutique ne fait pas partie de notre programme d’affiliation, le lien mène directement à sa page, sans passer par Awin. Plus de détails dans notre Politique de cookies.
      </p>

      <h3 className="text-xl font-bold mt-8">6. Partage des informations avec des tiers</h3>
      <p>
        Nous ne vendons ni ne louons vos données personnelles. Nous les partageons uniquement avec :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Nos prestataires :</strong> Google Analytics (analyse d’audience), Mailjet (e-mails), dans le cadre d’accords de confidentialité</li>
        <li><strong>Les réseaux d’affiliation :</strong> uniquement des informations anonymes sur les clics et les conversions pour le calcul des commissions</li>
        <li><strong>Les autorités compétentes :</strong> lorsque la loi l’exige</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">7. Durée de conservation</h3>
      <p>
        Nous conservons vos données personnelles uniquement tant que vous utilisez activement notre service, ou le temps nécessaire pour respecter nos obligations légales :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Données de navigation :</strong> jusqu’à 26 mois (exigence de Google Analytics)</li>
        <li><strong>Abonnements e-mail :</strong> jusqu’à votre désabonnement</li>
        <li><strong>Demandes de contact :</strong> jusqu’à 2 ans après le dernier échange</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">8. Vos droits RGPD</h3>
      <p>Vous avez le droit de :</p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Accès :</strong> savoir quelles données nous détenons sur vous</li>
        <li><strong>Rectification :</strong> corriger des données inexactes ou incomplètes</li>
        <li><strong>Effacement :</strong> demander la suppression de vos données (« droit à l’oubli »)</li>
        <li><strong>Opposition :</strong> vous opposer au traitement de vos données pour certaines finalités</li>
        <li><strong>Portabilité :</strong> recevoir vos données dans un format structuré et lisible par machine</li>
        <li><strong>Limitation :</strong> limiter le traitement dans certaines circonstances</li>
        <li><strong>Retrait du consentement :</strong> retirer votre consentement à tout moment</li>
      </ul>
      <p className="mt-4">
        Pour exercer ces droits, contactez-nous <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">ici</a>. Nous vous répondrons dans un délai maximum de 30 jours.
      </p>

      <h3 className="text-xl font-bold mt-8">9. Sécurité des données</h3>
      <p>
        Nous mettons en place des mesures techniques et organisationnelles adaptées pour protéger vos données contre tout accès, modification, divulgation ou destruction non autorisés, notamment :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>Chiffrement SSL/TLS de toutes les communications</li>
        <li>Accès aux données personnelles réservé au personnel autorisé</li>
        <li>Sauvegardes régulières et procédures de restauration</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">10. Transferts internationaux</h3>
      <p>
        Certains de nos prestataires (comme Google) peuvent traiter des données en dehors de l’Espace économique européen. Dans ce cas, nous veillons à ce que des garanties appropriées soient en place, comme les clauses contractuelles types approuvées par la Commission européenne.
      </p>

      <h3 className="text-xl font-bold mt-8">11. Mineurs</h3>
      <p>
        RefurbTrack ne s’adresse pas aux moins de 15 ans. Nous ne collectons pas sciemment de données concernant des mineurs. Si vous êtes parent ou tuteur et découvrez que votre enfant nous a transmis des informations personnelles, contactez-nous pour que nous les supprimions.
      </p>

      <h3 className="text-xl font-bold mt-8">12. Modifications de cette politique</h3>
      <p>
        Nous pouvons mettre à jour cette politique de confidentialité de temps à autre. Nous vous informerons des changements importants par un avis bien visible sur le site ou par e-mail (si vous êtes abonné). En continuant à utiliser le site après ces changements, vous acceptez la politique mise à jour.
      </p>

      <h3 className="text-xl font-bold mt-8">13. Contact et réclamations</h3>
      <p>
        Pour toute question sur le traitement de vos données ou pour déposer une réclamation :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Formulaire de contact :</strong> <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">contactez-nous ici</a></li>
        <li><strong>Autorité de contrôle :</strong> vous avez le droit d’introduire une réclamation auprès de la Commission nationale de l’informatique et des libertés (CNIL), l’autorité française de protection des données, sur <a href="https://www.cnil.fr" target="_blank" rel="noopener" className="text-emerald-600 hover:underline">cnil.fr</a></li>
      </ul>

    </div>
  )
}
