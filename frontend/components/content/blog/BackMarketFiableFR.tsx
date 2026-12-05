// components/content/blog/BackMarketFiableFR.tsx
// Artículo: ¿Es fiable Back Market? (FR). Intención: "back market fiable",
// "back market avis", "back market garantie".
import Link from "next/link"
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell, postHref } from "./BlogPostShell"
import { historyLandingPath } from "@/lib/urls"

export function BackMarketFiableFR({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="es-fiable-back-market"
      cta={{
        title: "Choisissez bien votre vendeur sur Back Market",
        text: "Avant de payer, regardez la note du vendeur et comparez les quatre états : un meilleur état coûte parfois le même prix.",
        button: "Voir les téléphones sur Back Market",
      }}
      category="Comparatifs"
      readTime="9 min"
      title="🔍 Back Market est-il fiable ? Avis, garantie et réclamations (2026)"
      headline="Back Market est-il fiable ? Avis, garantie et réclamations (2026)"
      description="Une analyse honnête de Back Market : son fonctionnement, la garantie dont vous bénéficiez vraiment, les risques réels et comment réclamer en cas de problème."
      date="2026-11-29"
      intro="Back Market est la plus grande plateforme de reconditionné d’Europe, mais elle ne vend rien directement : c’est une place de marché. Cette différence change tout quand on se demande si elle est fiable. Voici comment elle fonctionne, quelle protection vous avez réellement et que faire si vous tombez sur un mauvais vendeur."
      related={[
        { slugES: "estados-back-market", title: "Les états Back Market : État correct, Très bon état, Parfait état ou Premium ?" },
        { slugES: "checklist-movil-reacondicionado", title: "Checklist : que vérifier à la réception d’un téléphone reconditionné" },
        { slugES: "diferencias-entre-marketplaces", title: "Back Market vs Amazon Seconde Vie vs eBay : comparatif complet" },
      ]}
    >
      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
        <h2 className="font-bold text-emerald-800 dark:text-emerald-200 text-xl mb-3">✅ La réponse courte</h2>
        <p className="text-sm">
          Oui, <BackMarketLink locale={locale} post="es-fiable-back-market">Back Market</BackMarketLink> est une plateforme légitime et plutôt sûre : la grande majorité des commandes se passent sans souci, vous avez 30 jours pour changer d’avis et une garantie d’au moins 12 mois. Le vrai risque ne vient pas de Back Market mais du <strong>vendeur</strong> sur lequel vous tombez, et cela se maîtrise si vous savez où regarder.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-8">Comment fonctionne Back Market (et pourquoi c’est important)</h2>
      <p>
        Back Market est née à Paris en 2014 et opère aujourd’hui dans plus d’une dizaine de pays. Son modèle est celui d’une <strong>place de marché</strong> : des centaines de reconditionneurs professionnels y publient leurs produits, et Back Market fournit le site, le paiement, les standards de qualité et le service client en tant qu’intermédiaire.
      </p>
      <p>Cela a deux conséquences concrètes :</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Pour un même modèle, il y a de nombreux vendeurs</strong>, et Back Market affiche par défaut l’offre qu’il juge la meilleure (pas toujours la moins chère). C’est pour cela que les prix bougent autant d’un jour à l’autre.</li>
        <li><strong>La garantie est assurée par le vendeur</strong>, pas par Back Market. Back Market joue les médiateurs et fait pression, mais c’est le reconditionneur qui répare ou rembourse.</li>
      </ul>
      <p>
        Ce n’est pas un modèle entre particuliers comme Leboncoin : les vendeurs sont des entreprises, ils passent une sélection, et Back Market les contrôle et peut les suspendre s’ils accumulent les incidents.
      </p>

      <h2 className="text-2xl font-bold mt-8">La garantie réelle : ce qu’elle couvre et ce qu’elle ne couvre pas</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Point</th>
              <th className="text-left p-3 font-bold">Back Market France</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b"><td className="p-3 font-medium">Période d’essai</td><td className="p-3">30 jours pour changer d’avis, même si l’appareil fonctionne</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Garantie commerciale</td><td className="p-3">Au moins 12 mois à compter de la livraison, assurée par le vendeur</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Garantie légale de conformité</td><td className="p-3">S’ajoute à la garantie commerciale ; elle ne la remplace pas</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Couvre</td><td className="p-3">Les défauts matériels et logiciels dont vous n’êtes pas responsable</td></tr>
            <tr><td className="p-3 font-medium">Ne couvre pas</td><td className="p-3">Chutes, casse, liquides, perte et usure normale (y compris la baisse habituelle de la batterie)</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground">
        Résumé indicatif des conditions de garantie de Back Market. Avant d’acheter, vérifiez toujours les conditions en vigueur et la durée affichée sur la fiche produit.
      </p>

      <h2 className="text-2xl font-bold mt-8">Les 5 vrais risques (et comment les éviter)</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">1. Un vendeur mal noté</h3>
          <p className="text-sm mt-1">Avant de payer, cliquez sur le nom du vendeur sur la fiche : vous verrez sa note et ses avis récents. Si un autre vendeur propose le même modèle avec une meilleure note pour quelques euros de plus, ça vaut le coup.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">2. Des pièces non d’origine</h3>
          <p className="text-sm mt-1">Seul l’état <strong>Premium</strong> garantit des pièces 100 % d’origine. Dans les autres, l’écran ou la batterie peuvent être des pièces compatibles. L’option « batterie neuve » sur iPhone, par exemple, utilise généralement une batterie qui n’est pas signée Apple.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">3. Une batterie un peu juste</h3>
          <p className="text-sm mt-1">Back Market impose une capacité minimale, mais 85 % n’est pas 100 %. Si vous utilisez beaucoup votre téléphone, envisagez l’option batterie neuve ou un état supérieur.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">4. Attendre trop longtemps pour vérifier le téléphone</h3>
          <p className="text-sm mt-1">Les 30 jours d’essai sont votre meilleur atout : dans ce délai, vous pouvez renvoyer l’appareil sans avoir à vous justifier. Vérifiez tout dès le premier jour avec notre <Link href={postHref(locale, "checklist-movil-reacondicionado")} className="text-emerald-600 hover:underline">checklist de réception</Link>.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">5. Payer trop cher</h3>
          <p className="text-sm mt-1">Le prix d’un même modèle peut varier de plusieurs dizaines d’euros en une semaine. Consultez l’<Link href={historyLandingPath(locale)} className="text-emerald-600 hover:underline">historique des prix Back Market</Link> avant d’acheter pour savoir si le prix actuel est bon.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Comment réclamer en cas de problème</h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li>Connectez-vous à votre compte Back Market → <strong>Mes commandes</strong> → cliquez sur <strong>« Obtenir de l’aide »</strong> sur la commande concernée.</li>
        <li>Décrivez le problème avec photos ou vidéo (captures de l’état de la batterie, de l’avertissement de pièce inconnue, etc.).</li>
        <li>Choisissez entre remboursement, réparation ou échange. Dans les 30 jours, le retour est votre droit.</li>
        <li>Si le vendeur ne répond pas sous quelques jours, demandez l’intervention de Back Market depuis la même conversation.</li>
        <li>Si rien ne se règle, vous pouvez saisir le médiateur de la consommation indiqué dans les conditions de vente, faire un signalement sur SignalConso ou, si vous avez payé par carte, demander une rétrofacturation à votre banque.</li>
      </ol>

      <h2 className="text-2xl font-bold mt-8">Back Market face aux alternatives</h2>
      <p>
        Face à Amazon Seconde Vie, Back Market propose un catalogue plus large de téléphones reconditionnés, tandis qu’Amazon l’emporte sur la rapidité de livraison et la gestion des retours. Face à eBay, Back Market est beaucoup plus homogène en qualité. Nous détaillons tout cela dans notre <Link href={postHref(locale, "diferencias-entre-marketplaces")} className="text-emerald-600 hover:underline">comparatif des plateformes</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">Questions fréquentes</h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-bold">Back Market est-il français ?</h3>
          <p className="text-sm">Oui, c’est une entreprise française fondée à Paris. Les achats sur <BackMarketLink locale={locale} post="es-fiable-back-market">backmarket.fr</BackMarketLink> relèvent du droit français de la consommation, même si le vendeur peut être établi dans un autre pays de l’UE.</p>
        </div>
        <div>
          <h3 className="font-bold">Les produits Back Market sont-ils neufs ?</h3>
          <p className="text-sm">Non. Ce sont des appareils reconditionnés : contrôlés, réparés si nécessaire, nettoyés et testés. L’état indique l’aspect esthétique, pas le fonctionnement.</p>
        </div>
        <div>
          <h3 className="font-bold">Qui paie les frais de retour ?</h3>
          <p className="text-sm">Cela dépend du motif et des conditions en vigueur. Si le produit arrive défectueux, le renvoi ne devrait pas être à votre charge. Lisez les conditions de vente avant d’acheter.</p>
        </div>
        <div>
          <h3 className="font-bold">Back Market est-il moins cher qu’Amazon ?</h3>
          <p className="text-sm">Souvent, sur les modèles avec beaucoup de vendeurs, mais pas toujours. C’est pour cela qu’il vaut la peine de comparer les prix et de suivre leur évolution.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Notre conclusion</h2>
      <p>
        Back Market est fiable à condition de bien choisir le vendeur, de prendre l’état adapté et de vérifier l’appareil dès sa réception. Sur <strong>RefurbTrack</strong>, nous relevons chaque jour les prix de Back Market pour que vous sachiez si l’offre affichée est vraiment intéressante ou s’il vaut mieux attendre : créez une alerte et nous vous prévenons quand le prix baisse.
      </p>
    </BlogPostShell>
  )
}
