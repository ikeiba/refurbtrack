// components/content/blog/TendenciasFR.tsx
// Artículo: tendencias del mercado refurbished 2026 (FR). Traducción del
// original ES (mismas cifras de mercado global).
import { TrendingUp } from "lucide-react"
import { BlogPostShell } from "./BlogPostShell"

export function TendenciasFR({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="tendencias-mercado-refurbished-2026"
      category="Marché"
      readTime="9 min"
      title="📊 Tendances 2026 du marché du reconditionné : croissance et opportunités"
      headline="Tendances 2026 du marché du reconditionné : croissance et opportunités"
      description="La croissance du marché du reconditionné, les appareils les plus demandés, l’évolution des prix et ce qui attend les acheteurs dans les prochains mois."
      date="2026-01-26"
      intro="Le marché des appareils reconditionnés croît à une vitesse inédite. Nous analysons ici les grandes tendances, ce qu’elles signifient pour les acheteurs et ce que l’on peut attendre des prochains mois."
      related={[
        { slugES: "estrategia-ahorro-temporal", title: "5 stratégies pour payer moins cher : le bon timing" },
        { slugES: "diferencias-entre-marketplaces", title: "Back Market vs Amazon Seconde Vie vs eBay" },
        { slugES: "impacto-ambiental-reacondicionado", title: "L’impact environnemental réel du reconditionné" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">📈 Les chiffres de la croissance</h2>
      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800 not-prose">
        <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Données du marché mondial
        </h4>
        <ul className="space-y-2 text-sm">
          <li className="flex justify-between"><span>Taille du marché du reconditionné en 2023</span><span className="font-bold">36 Md$</span></li>
          <li className="flex justify-between"><span>Croissance annuelle projetée</span><span className="font-bold">13 % (TCAC)</span></li>
          <li className="flex justify-between"><span>Projection 2027</span><span className="font-bold">61 Md$</span></li>
          <li className="flex justify-between"><span>Part du reconditionné en Europe en 2024</span><span className="font-bold">22 % de l’électronique</span></li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mt-8">1️⃣ Les appareils les plus demandés</h2>
      <p>D’après les données du marché et les recherches que nous observons :</p>
      <div className="grid md:grid-cols-3 gap-4 my-6 not-prose">
        <div className="border rounded-lg p-4">
          <h4 className="font-bold mb-2 text-lg">🥇 N°1 : les iPhone</h4>
          <p className="text-sm text-muted-foreground mb-3">45 % des recherches. Modèles les plus populaires :</p>
          <ul className="text-xs space-y-1">
            <li>• iPhone 14 Pro Max</li>
            <li>• iPhone 15 Pro</li>
            <li>• iPhone 13 (rapport qualité-prix)</li>
          </ul>
        </div>
        <div className="border rounded-lg p-4">
          <h4 className="font-bold mb-2 text-lg">🥈 N°2 : les MacBook</h4>
          <p className="text-sm text-muted-foreground mb-3">30 % des recherches, +28 % sur un an :</p>
          <ul className="text-xs space-y-1">
            <li>• M1/M2 Pro</li>
            <li>• M3 (récents)</li>
            <li>• Modèles Intel (petit budget)</li>
          </ul>
        </div>
        <div className="border rounded-lg p-4">
          <h4 className="font-bold mb-2 text-lg">🥉 N°3 : les iPad</h4>
          <p className="text-sm text-muted-foreground mb-3">15 % des recherches, portés par l’éducation :</p>
          <ul className="text-xs space-y-1">
            <li>• iPad Pro (M1/M2)</li>
            <li>• iPad Air (rapport qualité-prix)</li>
            <li>• iPad standard (entrée de gamme)</li>
          </ul>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">2️⃣ Les innovations des plateformes</h2>
      <h3 className="text-xl font-bold mt-6">✅ Les tendances positives</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Des garanties plus longues :</strong> certains vendeurs proposent déjà 18 à 24 mois (contre 12 mois auparavant)</li>
        <li><strong>Des périodes d’essai plus longues :</strong> 60 jours devient plus courant</li>
        <li><strong>Une batterie mieux documentée :</strong> capacité minimale annoncée, option batterie neuve (un vrai progrès en transparence)</li>
        <li><strong>L’IA pour mieux conseiller :</strong> des recommandations personnalisées selon vos recherches</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">3️⃣ Les défis actuels du marché</h2>
      <div className="bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 space-y-3 not-prose">
        <div>
          <h4 className="font-bold text-yellow-800 dark:text-yellow-200">⚠️ Une fragmentation persistante</h4>
          <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
            Pour un même produit, les prix varient de 15 à 30 % selon la plateforme, le vendeur et le jour. C’est précisément pour cela que RefurbTrack existe.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-yellow-800 dark:text-yellow-200">⚠️ Des standards hétérogènes</h4>
          <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
            Il n’existe pas de grille commune. Un « Parfait état » sur Back Market ne correspond pas exactement à un « Excellent » sur eBay.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-yellow-800 dark:text-yellow-200">⚠️ Quelques fraudes à la marge</h4>
          <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
            C’est rare (1 à 2 %), mais certains vendeurs présentent comme « reconditionnés » des produits simplement retournés et revendus sans contrôle.
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">4️⃣ Les opportunités pour l’acheteur</h2>
      <h3 className="text-xl font-bold mt-6">🎯 Profitez de ces tendances</h3>
      <ol className="list-decimal pl-5 space-y-3">
        <li><strong>Regardez la durée de garantie :</strong> à prix égal, privilégiez le vendeur qui propose la garantie la plus longue</li>
        <li><strong>Renseignez-vous sur les programmes des plateformes :</strong> Back Market et d’autres lancent régulièrement des programmes de fidélité ou de reprise</li>
        <li><strong>Méfiez-vous des semaines avant les keynotes Apple :</strong> les prix ont tendance à se maintenir avant le lancement et à baisser ensuite</li>
        <li><strong>Utilisez des outils de suivi :</strong> la dispersion des prix augmente, et un outil comme RefurbTrack devient indispensable</li>
      </ol>

      <h2 className="text-2xl font-bold mt-8">Conclusion</h2>
      <p>Le marché du reconditionné est à un tournant :</p>
      <ul className="list-disc pl-5 space-y-2 mt-3">
        <li>✅ Il croît de 13 % par an (contre 2 à 3 % pour le neuf)</li>
        <li>✅ Les standards s’améliorent sans cesse</li>
        <li>✅ La conscience écologique stimule la demande</li>
        <li>✅ Les prix sont de plus en plus compétitifs</li>
        <li>✅ Les garanties et protections progressent</li>
      </ul>
      <p className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-lg">
        <strong>Dernier conseil :</strong> 2026 est une excellente année pour passer au reconditionné. La concurrence entre vendeurs est forte et la qualité comme les protections n’ont jamais été aussi bonnes. Suivez les prix avec RefurbTrack pour acheter au bon moment.
      </p>
    </BlogPostShell>
  )
}
