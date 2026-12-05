// components/content/blog/MarketplacesFR.tsx
// Artículo: Back Market vs Amazon Seconde Vie vs eBay (FR). Adaptación del
// original ES al mercado francés (garantía Back Market FR, Amazon Seconde Vie).
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell } from "./BlogPostShell"

export function MarketplacesFR({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="diferencias-entre-marketplaces"
      category="Comparatifs"
      readTime="10 min"
      title="🛍️ Back Market vs Amazon Seconde Vie vs eBay : le comparatif complet"
      headline="Back Market vs Amazon Seconde Vie vs eBay : le comparatif complet"
      description="Une analyse approfondie des principales plateformes de reconditionné : prix, garanties, retours et pourquoi un même produit n’y a pas le même prix."
      date="2026-01-20"
      intro="Le marché du reconditionné est partagé entre plusieurs grands acteurs. Nous comparons ici en détail les trois principales plateformes : ce qui les distingue, où trouver les meilleurs prix et laquelle choisir selon vos besoins."
      related={[
        { slugES: "es-fiable-back-market", title: "Back Market est-il fiable ? Avis, garantie et réclamations" },
        { slugES: "estados-back-market", title: "Les états Back Market : État correct, Très bon état, Parfait état ou Premium ?" },
        { slugES: "que-iphone-reacondicionado-comprar", title: "Quel iPhone reconditionné acheter en 2026" },
        { slugES: "checklist-movil-reacondicionado", title: "Checklist : que vérifier à la réception d’un téléphone reconditionné" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Back Market : le spécialiste</h2>
      <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800 not-prose">
        <h4 className="font-bold text-blue-800 dark:text-blue-200 mb-3">📌 Caractéristiques</h4>
        <ul className="space-y-2 text-sm list-disc pl-5">
          <li>Place de marché 100 % dédiée au reconditionné</li>
          <li>Vendeurs professionnels sélectionnés (pas de vente entre particuliers)</li>
          <li>Garantie : au moins 12 mois</li>
          <li>Retours : 30 jours pour changer d’avis</li>
          <li>Avis : notes laissées par des acheteurs ayant réellement commandé</li>
          <li>Présence : Europe, États-Unis et Japon</li>
        </ul>
      </div>

      <h3 className="text-xl font-bold mt-6">Points forts</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Spécialisation :</strong> des équipes entièrement consacrées à la qualité du reconditionné</li>
        <li><strong>Transparence :</strong> description claire de l’état, informations sur la batterie</li>
        <li><strong>Avis d’acheteurs :</strong> seuls les clients ayant commandé peuvent noter</li>
        <li><strong>Prix compétitifs :</strong> la multitude de vendeurs tire les prix vers le bas</li>
        <li><strong>Garantie :</strong> au moins 12 mois, en plus de la garantie légale de conformité</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Points faibles</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Offre plus réduite :</strong> surtout sur les modèles anciens</li>
        <li><strong>Livraison parfois plus lente :</strong> souvent quelques jours ouvrés, selon le vendeur</li>
        <li><strong>Qualité inégale selon le vendeur :</strong> certains sont bien mieux notés que d’autres</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Idéal pour</h3>
      <p className="italic">Les acheteurs qui privilégient la spécialisation et la transparence et ne veulent pas de surprise. Idéal pour un premier achat reconditionné.</p>

      <h2 className="text-2xl font-bold mt-8">Amazon Seconde Vie : l’alternative rassurante</h2>
      <div className="bg-orange-50 dark:bg-orange-950/20 p-6 rounded-lg border border-orange-200 dark:border-orange-800 not-prose">
        <h4 className="font-bold text-orange-800 dark:text-orange-200 mb-3">📌 Caractéristiques</h4>
        <ul className="space-y-2 text-sm list-disc pl-5">
          <li>Une catégorie au sein de l’écosystème Amazon (produits reconditionnés et d’occasion)</li>
          <li>Vendeurs sélectionnés par Amazon, qui s’en porte garant</li>
          <li>Garantie : variable selon le vendeur et le programme</li>
          <li>Retours : protection Amazon (généralement 30 jours)</li>
          <li>Livraison : de nombreuses offres éligibles à Prime</li>
          <li>Politique de retour : très favorable à l’acheteur</li>
        </ul>
      </div>

      <h3 className="text-xl font-bold mt-6">Points forts</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>La confiance Amazon :</strong> le soutien d’un très grand groupe</li>
        <li><strong>Livraison Prime :</strong> rapide si vous êtes abonné</li>
        <li><strong>Protection de l’acheteur :</strong> Amazon intervient en cas de problème</li>
        <li><strong>Retours simples :</strong> en cas de souci, Amazon règle la situation</li>
        <li><strong>Offre variée :</strong> beaucoup de vendeurs et de modèles</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Points faibles</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Moins spécialisé :</strong> ce n’est pas une plateforme dédiée au reconditionné</li>
        <li><strong>Garanties variables :</strong> elles dépendent beaucoup du vendeur</li>
        <li><strong>Informations moins détaillées :</strong> l’état exact de la batterie n’est pas toujours précisé</li>
        <li><strong>Prix moins lisibles :</strong> moins de transparence sur la formation des prix</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Idéal pour</h3>
      <p className="italic">Les abonnés Amazon Prime qui privilégient la rapidité de livraison et une protection solide.</p>

      <h2 className="text-2xl font-bold mt-8">eBay : le marché de masse</h2>
      <div className="bg-red-50 dark:bg-red-950/20 p-6 rounded-lg border border-red-200 dark:border-red-800 not-prose">
        <h4 className="font-bold text-red-800 dark:text-red-200 mb-3">📌 Caractéristiques</h4>
        <ul className="space-y-2 text-sm list-disc pl-5">
          <li>Plateforme hybride : particuliers et vendeurs professionnels</li>
          <li>Garanties et vendeurs très variés</li>
          <li>Retours : variables (selon le vendeur)</li>
          <li>Offre : énorme, y compris des modèles rares</li>
          <li>Protection : Garantie client eBay</li>
        </ul>
      </div>

      <h3 className="text-xl font-bold mt-6">Points forts</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>La plus grande offre :</strong> y compris des modèles rares qui ne sont plus fabriqués</li>
        <li><strong>Grande variété de prix :</strong> des plus bas aux plus élevés</li>
        <li><strong>Enchères :</strong> des prix très bas possibles si vous êtes patient</li>
        <li><strong>Protection solide :</strong> la Garantie client eBay est rigoureuse</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Points faibles</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Variabilité :</strong> qualité très inégale d’un vendeur à l’autre</li>
        <li><strong>Moins spécialisé :</strong> ce n’est pas une plateforme de reconditionné</li>
        <li><strong>Risque plus élevé :</strong> davantage de vendeurs peu fiables que sur Back Market</li>
        <li><strong>Informations hétérogènes :</strong> les descriptions varient énormément</li>
        <li><strong>Processus plus complexe :</strong> plus d’étapes et moins de standardisation</li>
      </ul>

      <h3 className="text-xl font-bold mt-6">Idéal pour</h3>
      <p className="italic">Les acheteurs expérimentés qui savent repérer les arnaques, les chasseurs de prix très bas et ceux qui cherchent un modèle rare.</p>

      <h2 className="text-2xl font-bold mt-8">Le comparatif côte à côte</h2>
      <div className="overflow-x-auto mt-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Critère</th>
              <th className="text-left p-3 font-bold">Back Market</th>
              <th className="text-left p-3 font-bold">Amazon Seconde Vie</th>
              <th className="text-left p-3 font-bold">eBay</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-3 font-medium">Spécialisation</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐</td>
              <td className="p-3">⭐⭐</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Garantie</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Rapidité de livraison</td>
              <td className="p-3">⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Choix</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Prix</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
            </tr>
            <tr>
              <td className="p-3 font-medium">Protection de l’acheteur</td>
              <td className="p-3">⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐⭐</td>
              <td className="p-3">⭐⭐⭐⭐</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold mt-8">Laquelle choisir ?</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h4 className="font-bold text-lg">🟢 Choisissez Back Market si…</h4>
          <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
            <li>C’est votre premier achat reconditionné (tranquillité maximale)</li>
            <li>Vous tenez à la spécialisation et à la transparence</li>
            <li>Vous voulez lire les avis d’autres acheteurs</li>
            <li>Vous voulez une garantie d’au moins 12 mois quel que soit le vendeur</li>
          </ul>
          <p className="text-sm mt-2"><BackMarketLink locale={locale} post="diferencias-entre-marketplaces">Voir les prix sur Back Market →</BackMarketLink></p>
        </div>

        <div className="border-l-4 border-blue-500 pl-4 py-2">
          <h4 className="font-bold text-lg">🔵 Choisissez Amazon Seconde Vie si…</h4>
          <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
            <li>Vous êtes abonné Amazon Prime (livraison rapide)</li>
            <li>Vous privilégiez la rapidité à la spécialisation</li>
            <li>Vous préférez la protection acheteur d’Amazon</li>
            <li>Vous voulez des retours sans complication</li>
          </ul>
        </div>

        <div className="border-l-4 border-red-500 pl-4 py-2">
          <h4 className="font-bold text-lg">🔴 Choisissez eBay si…</h4>
          <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
            <li>Vous êtes un acheteur expérimenté</li>
            <li>Vous cherchez les prix les plus agressifs (enchères comprises)</li>
            <li>Vous avez besoin d’un modèle rare ou qui n’est plus fabriqué</li>
            <li>Vous avez le temps de vous renseigner sur les vendeurs</li>
          </ul>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Notre recommandation</h2>
      <p>
        Sur une même plateforme, le prix d’un modèle varie selon le vendeur, l’état et le jour. C’est là qu’intervient <strong>RefurbTrack</strong> : nous relevons chaque jour les prix de Back Market pour chaque configuration et chaque état, afin que vous voyiez d’un coup d’œil si le prix du moment est bon ou s’il vaut mieux attendre.
      </p>
    </BlogPostShell>
  )
}
