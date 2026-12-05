// components/content/legal/TermsFR.tsx
// Traducción al francés de la página de Términos.
// Ley aplicable: la española (como en TermsES), sin perjuicio de las normas
// imperativas de protección del consumidor de su país de residencia.
import { getIntlLocale } from "@/lib/i18n";

export function TermsFR({ locale }: { locale: string }) {
  return (
    <div className="space-y-6 text-sm md:text-base leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Conditions générales d’utilisation</h1>
      <p className="text-muted-foreground text-sm">Dernière mise à jour : {new Date().toLocaleDateString(getIntlLocale(locale))}</p>

      <div className="bg-yellow-50 dark:bg-yellow-900/10 border-l-4 border-yellow-500 p-4 my-6">
        <p className="font-bold text-yellow-800 dark:text-yellow-200">Avertissement important</p>
        <p className="text-sm text-yellow-700 dark:text-yellow-300">
            RefurbTrack est un service d’information et de comparaison. <strong>Nous ne vendons pas</strong> les produits présentés. Toute transaction a lieu uniquement entre l’Utilisateur et le Vendeur final, sur la plateforme de destination.
        </p>
      </div>

      <h3 className="text-xl font-bold mt-8">1. Acceptation des conditions</h3>
      <p>
        En accédant à RefurbTrack et en l’utilisant (ci-après « le Service »), vous acceptez d’être lié par les présentes Conditions générales et par l’ensemble des lois et règlements applicables, et vous reconnaissez être responsable du respect des lois locales applicables. Si vous n’acceptez pas l’une de ces conditions, vous ne devez ni utiliser ni consulter ce site.
      </p>

      <h3 className="text-xl font-bold mt-8">2. Nature du Service</h3>
      <p>
        RefurbTrack est une plateforme d’information qui propose :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>La comparaison des prix de produits électroniques reconditionnés de plusieurs vendeurs</li>
        <li>Le suivi de l’historique des prix et des alertes de baisse de prix</li>
        <li>Des informations sur les états de reconditionnement (Parfait état, Très bon état, État correct...)</li>
        <li>Des liens directs vers des boutiques vérifiées où finaliser votre achat</li>
      </ul>
      <p className="mt-4">
        Les informations affichées (prix, état) sont mises à jour régulièrement, mais peuvent différer des informations en temps réel du site du vendeur en raison de délais techniques ou de variations soudaines de stock.
      </p>

      <h3 className="text-xl font-bold mt-8">3. Relation avec les vendeurs externes</h3>
      <p>
        <strong>RefurbTrack n’est PAS une boutique en ligne.</strong> Nous ne détenons aucun stock, ne traitons aucun paiement, ne gérons aucune livraison et n’offrons aucune garantie sur les produits.
      </p>
      <p className="mt-4">
        Lorsque vous cliquez sur « Voir l’offre » ou un lien similaire :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>Vous êtes redirigé vers le site du vendeur externe (par ex. Back Market, Amazon Seconde Vie, etc.)</li>
        <li>Tout achat, retour, garantie ou service après-vente relève de la seule responsabilité du vendeur</li>
        <li>RefurbTrack peut percevoir une commission d’affiliation si vous effectuez un achat, sans surcoût pour vous</li>
        <li>Nous vous invitons à lire les conditions générales et la politique de confidentialité du vendeur avant de finaliser votre achat</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">4. Exactitude des informations</h3>
      <p>
        Bien que nous utilisions une technologie avancée et fassions tout notre possible pour garantir l’exactitude des données, <strong>nous ne garantissons pas</strong> que l’ensemble des descriptions, prix, disponibilités, images ou caractéristiques techniques soient exempts d’erreurs ou parfaitement à jour.
      </p>
      <p className="mt-4">
        <strong>Le prix final applicable est toujours celui affiché au moment du paiement sur le site du vendeur.</strong> Nous déclinons toute responsabilité en cas d’écart de prix, de variation de stock ou d’erreur typographique.
      </p>

      <h3 className="text-xl font-bold mt-8">5. Utilisation acceptable du Service</h3>
      <p>En utilisant RefurbTrack, vous vous engagez à :</p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Ne pas tenter de compromettre</strong> la sécurité ou l’intégrité de nos systèmes</li>
        <li><strong>Ne pas utiliser</strong> nos données pour créer des services concurrents ou des bases de données commerciales</li>
        <li><strong>Ne pas manipuler</strong> les liens d’affiliation à votre profit ou à celui de tiers</li>
        <li><strong>Utiliser le Service</strong> uniquement à des fins personnelles et non commerciales, sauf accord contraire</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">6. Propriété intellectuelle</h3>
      <p>
        Le contenu original de RefurbTrack (design, code, analyses, graphiques de prix, structure des données) est protégé par le droit d’auteur et appartient à RefurbTrack ou à ses concédants.
      </p>
      <p className="mt-4">
        Les marques de tiers (Apple®, Samsung®, Back Market®, etc.) appartiennent à leurs propriétaires respectifs. Elles sont utilisées sur ce site uniquement à des fins d’information et d’identification des produits, dans le cadre d’un usage nominatif loyal ou d’accords d’affiliation. Elles n’impliquent aucun soutien ni partenariat officiel.
      </p>
      <p className="mt-4">
        Les images des produits peuvent appartenir aux fabricants ou aux vendeurs et sont présentées à titre informatif.
      </p>

      <h3 className="text-xl font-bold mt-8">7. Programme d’affiliation et transparence</h3>
      <p>
        RefurbTrack PEUT participer à des programmes d’affiliation avec des plateformes telles que :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>Back Market</li>
        <li>Amazon Partenaires</li>
        <li>D’autres réseaux d’affiliation selon la disponibilité régionale</li>
      </ul>
      <p className="mt-4">
        Cela signifie que nous pouvons percevoir une petite commission lorsque vous achetez via nos liens, sans surcoût pour vous. Cette commission nous permet de garder le service gratuit et sans publicité intrusive.
      </p>
      <p className="mt-4">
        <strong>Engagement de neutralité :</strong> nos classements et recommandations reposent sur des données objectives (prix, état, historique) et ne sont pas influencés par les commissions d’affiliation.
      </p>

      <h3 className="text-xl font-bold mt-8">8. Limitation de responsabilité</h3>
      <p>
        Dans toute la mesure permise par la loi applicable :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>RefurbTrack est fourni « EN L’ÉTAT » et « SELON DISPONIBILITÉ », sans garantie d’aucune sorte</li>
        <li>Nous ne garantissons pas que le Service sera ininterrompu, sécurisé ou exempt d’erreurs</li>
        <li>Nous ne sommes pas responsables des dommages directs, indirects, accessoires, spéciaux ou consécutifs résultant de l’utilisation ou de l’impossibilité d’utiliser le Service</li>
        <li>Nous déclinons toute responsabilité quant à la qualité, l’authenticité, la sécurité ou la légalité des produits achetés auprès de vendeurs externes</li>
        <li>Nous ne sommes pas responsables des litiges entre utilisateurs et vendeurs (colis perdus, produits défectueux, retours, etc.)</li>
      </ul>
      <p className="mt-4">
        En cas de problème avec un produit acheté, vous devez contacter directement le vendeur chez qui vous avez effectué l’achat.
      </p>

      <h3 className="text-xl font-bold mt-8">9. Garanties et retours</h3>
      <p>
        RefurbTrack ne vendant pas de produits, nous n’offrons aucune garantie propre. Les produits reconditionnés présentés sur notre site proviennent toutefois de vendeurs qui offrent généralement :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Une garantie minimale :</strong> 12 mois minimum sur Back Market</li>
        <li><strong>Une période d’essai :</strong> généralement 30 jours pour changer d’avis</li>
        <li><strong>Un contrôle professionnel :</strong> reconditionnement réalisé par des techniciens qualifiés</li>
      </ul>
      <p className="mt-4">
        <strong>Important :</strong> ces conditions peuvent varier selon le vendeur et le pays. Vérifiez toujours les conditions précises sur la page du vendeur avant d’acheter.
      </p>

      <h3 className="text-xl font-bold mt-8">10. Liens vers des sites tiers</h3>
      <p>
        Notre Service contient des liens vers des sites tiers que nous n’exploitons pas. Nous n’avons aucun contrôle sur leur contenu, leur politique de confidentialité ou leurs pratiques. En cliquant sur un lien externe, vous reconnaissez que RefurbTrack n’est pas responsable de ces sites.
      </p>

      <h3 className="text-xl font-bold mt-8">11. Suspension et résiliation</h3>
      <p>
        Nous nous réservons le droit de :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>Suspendre ou supprimer votre accès au Service en cas de non-respect des présentes conditions</li>
        <li>Modifier ou interrompre tout ou partie du Service sans préavis</li>
        <li>Supprimer les contenus ou données d’utilisateurs contraires aux présentes conditions</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">12. Modification des conditions</h3>
      <p>
        Nous pouvons modifier ces conditions à tout moment. Les changements importants seront signalés par :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>Un avis bien visible sur la page d’accueil</li>
        <li>Un e-mail aux utilisateurs inscrits (le cas échéant)</li>
        <li>La mise à jour de la date de « Dernière mise à jour » sur cette page</li>
      </ul>
      <p className="mt-4">
        En continuant à utiliser le Service après la publication des modifications, vous acceptez les conditions modifiées.
      </p>

      <h3 className="text-xl font-bold mt-8">13. Indemnisation</h3>
      <p>
        Vous acceptez d’indemniser et de dégager de toute responsabilité RefurbTrack, ses affiliés, dirigeants, employés et agents contre toute réclamation, dommage, obligation, perte, responsabilité, coût, dette ou dépense (y compris, sans s’y limiter, les frais d’avocat) résultant de :
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>Votre utilisation, conforme ou non, du Service</li>
        <li>Votre non-respect des présentes conditions</li>
        <li>Votre violation des droits de tiers</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">14. Droit applicable et juridiction</h3>
      <p>
        Les présentes Conditions sont régies et interprétées conformément au droit espagnol, sans préjudice des dispositions impératives protégeant les consommateurs dans leur pays de résidence.
      </p>

      <h3 className="text-xl font-bold mt-8">15. Divisibilité</h3>
      <p>
        Si une disposition des présentes conditions est jugée invalide ou inapplicable, elle sera supprimée ou limitée au strict nécessaire, et les autres dispositions resteront pleinement en vigueur.
      </p>

      <h3 className="text-xl font-bold mt-8">16. Contact</h3>
      <p>
        Pour toute question sur les présentes Conditions générales, vous pouvez nous contacter :
      </p>
      <ul className="list-none space-y-2 my-4">
        <li><strong>Formulaire de contact :</strong> <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">contactez-nous ici</a></li>
      </ul>
    </div>
  )
}
