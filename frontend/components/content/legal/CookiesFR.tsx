// components/content/legal/CookiesFR.tsx
// Traducción al francés de la página de Cookies.
// La sección de afiliación está redactada para que siga siendo cierta tanto
// sin programa de Awin en FR (enlaces directos) como cuando se apruebe.
import { getIntlLocale } from "@/lib/i18n";

export function CookiesFR({ locale }: { locale: string }) {
  return (
    <div className="space-y-6 text-sm md:text-base leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Politique de cookies</h1>
      <p className="text-muted-foreground text-sm">Dernière mise à jour : {new Date().toLocaleDateString(getIntlLocale(locale))}</p>

      <p className="text-lg">
        Chez RefurbTrack, nous utilisons des cookies et des technologies similaires pour améliorer votre navigation, analyser le trafic du site et personnaliser le contenu. Cette politique explique ce que sont les cookies, comment nous les utilisons et comment vous pouvez les contrôler.
      </p>

      <h3 className="text-xl font-bold mt-8">Qu’est-ce qu’un cookie ?</h3>
      <p>
        Les cookies sont de petits fichiers texte enregistrés sur votre appareil (ordinateur, tablette, smartphone) lorsque vous visitez un site. Ils permettent au site de mémoriser vos actions et préférences pendant un certain temps, pour que vous n’ayez pas à les redéfinir à chaque visite.
      </p>

      <h3 className="text-xl font-bold mt-8">Les types de cookies que nous utilisons</h3>

      <div className="space-y-6 mt-4">
        <div className="border-l-4 border-blue-500 pl-4 bg-blue-50 dark:bg-blue-900/10 p-4">
          <h4 className="font-bold text-lg mb-2">🔧 Cookies techniques (strictement nécessaires)</h4>
          <p className="mb-2">Ces cookies sont indispensables au fonctionnement de base du site et ne peuvent pas être désactivés.</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li><strong>Thème préféré :</strong> mémoriser si vous préférez le mode sombre ou clair</li>
            <li><strong>Consentement aux cookies :</strong> enregistrer votre choix dans le bandeau cookies</li>
            <li><strong>Session :</strong> garder votre session active pendant la navigation</li>
          </ul>
          <p className="text-xs mt-2 text-muted-foreground"><strong>Durée :</strong> session ou jusqu’à 1 an | <strong>Base légale :</strong> intérêt légitime (fonctionnement du site)</p>
        </div>

        <div className="border-l-4 border-green-500 pl-4 bg-green-50 dark:bg-green-900/10 p-4">
          <h4 className="font-bold text-lg mb-2">📊 Cookies d’analyse</h4>
          <p className="mb-2">Ils nous aident à comprendre comment les visiteurs utilisent le site, en collectant des informations de façon anonyme.</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li><strong>Google Analytics (_ga, _gid, _gat) :</strong> analyse du trafic, pages les plus vues, temps passé, taux de rebond</li>
            <li><strong>Données collectées :</strong> pages vues, source du trafic, type d’appareil, navigateur, données démographiques agrégées</li>
            <li><strong>IP anonymisée :</strong> nous activons l’anonymisation de l’IP conformément au RGPD</li>
          </ul>
          <p className="text-xs mt-2 text-muted-foreground"><strong>Durée :</strong> jusqu’à 26 mois | <strong>Base légale :</strong> consentement de l’utilisateur</p>
        </div>

        <div className="border-l-4 border-emerald-500 pl-4 bg-emerald-50 dark:bg-emerald-900/10 p-4">
          <h4 className="font-bold text-lg mb-2">💰 Liens et cookies marketing / d’affiliation</h4>
          <p className="mb-2"><strong>Les liens d’affiliation sont essentiels à notre modèle économique.</strong> Les boutons qui mènent à une boutique partenaire (par exemple « Voir sur Back Market ») peuvent être des liens d’affiliation : dans ce cas, vous passez un instant par le domaine de suivi de notre réseau d’affiliation, <strong>Awin</strong> (awin1.com), avant d’arriver sur la boutique. Lorsqu’une boutique ne fait pas encore partie de notre programme d’affiliation, le lien mène directement à sa fiche produit.</p>
          <p className="mt-2 text-sm">
            <strong>Qui dépose les cookies ?</strong> RefurbTrack ne dépose aucun cookie d’affiliation sur son propre domaine. Lorsque vous cliquez sur un lien d’affiliation, Awin peut déposer un cookie sur son domaine et ajoute un identifiant de clic à l’adresse de la boutique. La boutique décide ensuite de conserver ou non cet identifiant selon le consentement que vous lui donnez dans son propre bandeau cookies.
          </p>
          <p className="mt-2 text-sm">
            <strong>Quelles informations contiennent-ils ?</strong> Uniquement un identifiant indiquant que le visiteur vient de RefurbTrack. <strong>Ils ne contiennent AUCUNE donnée personnelle</strong> comme votre nom, votre e-mail ou votre adresse.
          </p>
          <p className="mt-2 text-sm">
            <strong>Comment fonctionnent-ils ?</strong> Si vous effectuez un achat pendant la période de validité (généralement 30 jours), le vendeur nous verse une petite commission, sans aucun surcoût pour vous.
          </p>
          <p className="mt-2 text-sm">
            <strong>Que contrôle votre choix dans notre bandeau cookies ?</strong> L’option « Marketing / Affiliation » active ou désactive le script d’Awin sur les pages de RefurbTrack. <strong>Elle ne modifie pas les liens vers les boutiques</strong>. Si vous préférez que votre achat ne soit pas attribué à RefurbTrack, vous pouvez refuser les cookies dans le bandeau de la boutique ou vous y rendre directement, sans passer par nos liens.
          </p>
          <p className="text-xs mt-2 text-muted-foreground"><strong>Durée :</strong> 1 à 90 jours selon le réseau d’affiliation | <strong>Base légale :</strong> consentement + intérêt légitime</p>
        </div>

        <div className="border-l-4 border-purple-500 pl-4 bg-purple-50 dark:bg-purple-900/10 p-4">
          <h4 className="font-bold text-lg mb-2">⚙️ Cookies de fonctionnalité</h4>
          <p className="mb-2">Ils nous permettent de mémoriser vos préférences et de vous offrir des fonctionnalités avancées.</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li><strong>Favoris :</strong> les produits que vous marquez comme favoris (stockage local)</li>
            <li><strong>Filtres préférés :</strong> mémoriser vos filtres de recherche (marque, état, fourchette de prix)</li>
            <li><strong>Langue :</strong> votre préférence de langue</li>
          </ul>
          <p className="text-xs mt-2 text-muted-foreground"><strong>Durée :</strong> jusqu’à 1 an | <strong>Base légale :</strong> consentement implicite (amélioration de l’expérience)</p>
        </div>
      </div>

      <h3 className="text-xl font-bold mt-8">Cookies tiers</h3>
      <p>
        Certains services externes que nous utilisons peuvent déposer leurs propres cookies lorsque vous interagissez avec eux :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Google Fonts :</strong> typographie optimisée (peut utiliser le cache)</li>
        <li><strong>Awin (awin1.com) :</strong> notre réseau d’affiliation. Lorsque vous cliquez sur un lien d’affiliation, Awin peut déposer des cookies de suivi selon sa propre politique de confidentialité</li>
        <li><strong>Sites des vendeurs :</strong> lorsque vous êtes redirigé vers Back Market, Amazon, etc., ces sites déposent leurs propres cookies selon leurs propres politiques</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">Pourquoi avons-nous besoin des cookies d’affiliation ?</h3>
      <div className="bg-muted p-6 rounded-lg border my-4">
        <p className="mb-2">
          RefurbTrack est un service <strong>100 % gratuit pour l’utilisateur</strong>. Nous ne facturons aucun abonnement, n’affichons pas de publicité tierce intrusive et ne vendons pas vos données.
        </p>
        <p className="mb-2">
          Pour financer l’infrastructure (serveurs, bases de données, suivi des prix, développement) et continuer à offrir un service de qualité, nous comptons sur les commissions d’affiliation lorsque nous mettons en relation les utilisateurs avec des vendeurs vérifiés.
        </p>
        <p className="font-semibold text-emerald-700 dark:text-emerald-300">
          ✅ Sans cookies d’affiliation → pas d’attribution des ventes → pas de commissions → le service ne serait pas viable
        </p>
      </div>

      <h3 className="text-xl font-bold mt-8">Gérer et contrôler les cookies</h3>
      <p>
        Vous gardez le contrôle total sur les cookies. Vous pouvez les gérer de plusieurs façons :
      </p>

      <h4 className="font-bold text-lg mt-6">1. Le panneau de préférences cookies</h4>
      <p className="mb-2">
        Lors de votre première visite sur RefurbTrack, un bandeau vous permet de :
      </p>
      <ul className="list-disc pl-5 space-y-1">
        <li>Accepter tous les cookies (recommandé pour une meilleure expérience)</li>
        <li>Refuser les cookies non essentiels (seuls les cookies techniques seront utilisés)</li>
        <li>Personnaliser votre choix (choisir les types de cookies acceptés)</li>
      </ul>
      <h4 className="font-bold text-lg mt-6">2. Les réglages du navigateur</h4>
      <p className="mb-2">
        Vous pouvez configurer votre navigateur pour bloquer les cookies ou être averti de leur dépôt. Consultez les instructions de votre navigateur :
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Chrome :</strong> Paramètres → Confidentialité et sécurité → Cookies tiers</li>
        <li><strong>Firefox :</strong> Paramètres → Vie privée et sécurité → Cookies et données de sites</li>
        <li><strong>Safari :</strong> Réglages → Confidentialité → Gérer les données de sites web</li>
        <li><strong>Edge :</strong> Paramètres → Confidentialité, recherche et services → Cookies</li>
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">
        ⚠️ <strong>Remarque :</strong> bloquer les cookies essentiels peut affecter le fonctionnement du site (par exemple, votre thème préféré ne sera pas mémorisé).
      </p>

      <h4 className="font-bold text-lg mt-6">3. La navigation privée</h4>
      <p>
        Les modes de navigation privée suppriment automatiquement les cookies à la fermeture de la fenêtre. Pendant la session, en revanche, les cookies fonctionnent normalement.
      </p>

      <h4 className="font-bold text-lg mt-6">4. Les extensions de blocage</h4>
      <p>
        Vous pouvez utiliser des extensions comme <strong>uBlock Origin</strong>, <strong>Privacy Badger</strong> ou <strong>Ghostery</strong> pour un contrôle plus fin. Elles peuvent toutefois empêcher le fonctionnement des liens d’affiliation.
      </p>

      <h3 className="text-xl font-bold mt-8">Que se passe-t-il si vous refusez les cookies ?</h3>
      <div className="grid md:grid-cols-2 gap-4 my-4">
        <div className="border rounded-lg p-4">
          <h5 className="font-bold text-green-600 dark:text-green-400 mb-2">✅ Vous pourrez toujours :</h5>
          <ul className="text-sm space-y-1">
            <li>• Naviguer sur RefurbTrack</li>
            <li>• Voir les produits et les prix</li>
            <li>• Consulter les graphiques d’historique des prix</li>
            <li>• Être redirigé vers les boutiques externes</li>
          </ul>
        </div>
        <div className="border rounded-lg p-4">
          <h5 className="font-bold text-red-600 dark:text-red-400 mb-2">❌ Nous ne pourrons pas :</h5>
          <ul className="text-sm space-y-1">
            <li>• Mémoriser votre thème préféré</li>
            <li>• Conserver vos favoris d’une session à l’autre</li>
            <li>• Savoir quels produits vous intéressent le plus</li>
            <li>• Percevoir de commission sur vos achats</li>
          </ul>
        </div>
      </div>

      <h3 className="text-xl font-bold mt-8">Cookies et appareils mobiles</h3>
      <p>
        Si vous accédez à RefurbTrack depuis un smartphone ou une tablette, les cookies fonctionnent de la même façon. Vous pouvez les gérer depuis :
      </p>
      <ul className="list-disc pl-5 space-y-1 my-4">
        <li><strong>Safari (iOS) :</strong> Réglages → Safari → Bloquer tous les cookies</li>
        <li><strong>Chrome (Android) :</strong> Chrome → Paramètres → Paramètres des sites → Cookies</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">Mises à jour de cette politique</h3>
      <p>
        Nous pouvons mettre à jour cette politique de cookies pour refléter des évolutions techniques, légales ou des améliorations du service. Nous vous informerons des changements importants par :
      </p>
      <ul className="list-disc pl-5 space-y-1 my-4">
        <li>Un bandeau bien visible sur le site</li>
        <li>E-mail (si vous êtes abonné aux alertes)</li>
        <li>La mise à jour de la date sur cette page</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">Plus d’informations</h3>
      <p>
        Pour toute question sur notre politique de cookies, vous pouvez nous contacter :
      </p>
      <ul className="list-none space-y-2 my-4">
        <li><strong>Formulaire de contact :</strong> <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">contactez-nous ici</a></li>
        <li><strong>Voir aussi :</strong> <a href={`/${locale}/privacy`} className="text-emerald-600 hover:underline">Politique de confidentialité</a></li>
      </ul>

      <h3 className="text-xl font-bold mt-8">Ressources externes utiles</h3>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><a href="https://www.cnil.fr/fr/cookies-et-autres-traceurs" target="_blank" rel="noopener" className="text-emerald-600 hover:underline">CNIL - Cookies et autres traceurs</a></li>
        <li><a href="https://www.allaboutcookies.org/" target="_blank" rel="noopener" className="text-emerald-600 hover:underline">All About Cookies - Informations complètes sur les cookies (en anglais)</a></li>
      </ul>

      <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 p-6 rounded-lg mt-8">
        <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">💚 Notre engagement de transparence</h4>
        <p className="text-sm text-emerald-700 dark:text-emerald-300">
          Nous croyons en un web transparent et respectueux de la vie privée. Nous ne vendons jamais les données des utilisateurs, n’utilisons pas de cookies de suivi invasifs et ne partageons pas d’informations personnelles avec des tiers sans votre consentement explicite. Une question ? Écrivez-nous !
        </p>
      </div>
    </div>
  )
}
