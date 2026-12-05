// components/content/company/AboutFR.tsx
// Traducción al francés de la página "Sobre Nosotros".
// Términos de marca de Back Market: nada de "certifié", "comme neuf" ni
// lenguaje de descuentos.
import { Leaf, Search, ShieldCheck, Target, Zap, Globe, BarChart3 } from "lucide-react"

export function AboutFR({ locale }: { locale: string }) {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <div className="inline-flex items-center justify-center p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mb-4">
            <Leaf className="w-8 h-8 text-emerald-600" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          La tech avec un objectif
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          RefurbTrack est né avec une mission claire : accélérer la transition vers l’économie circulaire en apportant une transparence totale au marché de la tech reconditionnée.
        </p>
      </section>

      {/* Core Values */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold mb-8">Nos valeurs</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-card p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
              <Search className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="font-bold text-xl mb-2">Analyse du marché</h3>
              <p className="text-muted-foreground">Nous ne sommes pas une boutique, nous sommes un analyste. Nous suivons les prix chaque jour pour repérer les vraies opportunités et éviter les prix trompeurs.</p>
          </div>
          <div className="bg-card p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
              <Target className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="font-bold text-xl mb-2">Un impact mesurable</h3>
              <p className="text-muted-foreground">Chaque appareil a une empreinte. Nous vous aidons à mesurer non seulement l’argent économisé, mais aussi les kilos de CO2 et de déchets électroniques évités.</p>
          </div>
          <div className="bg-card p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
              <ShieldCheck className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="font-bold text-xl mb-2">Une qualité garantie</h3>
              <p className="text-muted-foreground">Nous référençons uniquement des produits de plateformes reconnues (comme Back Market) qui offrent au moins 12 mois de garantie et une période d’essai.</p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold mb-8">Notre histoire</h2>
        <div className="prose prose-stone dark:prose-invert max-w-none space-y-4">
          <p className="text-lg text-muted-foreground leading-relaxed">
            RefurbTrack est né en 2025 pour répondre à une question que se posent des milliers de consommateurs : comment savoir si le prix d’un téléphone reconditionné est vraiment intéressant ? Ou s’il est moins cher qu’il y a un mois ?
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Le marché de la tech reconditionnée est en plein essor, mais il est fragmenté. Chaque vendeur fixe ses propres prix, sans logique apparente. Les acheteurs devaient visiter plusieurs sites, tenir des tableurs ou simplement accepter le premier prix trouvé.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            D’où l’idée : créer un comparateur de prix indépendant qui rassemble les données des grands acteurs du reconditionné (Back Market, Amazon Seconde Vie, eBay, etc.) et met cette information à la disposition de tous, gratuitement.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Mais nous ne voulions pas d’un comparateur de plus. Nous voulions nous inscrire dans l’économie circulaire, montrer l’impact environnemental réel et rester totalement transparents sur la façon dont nous pouvons gagner de l’argent (commissions d’affiliation, sans publicité intrusive).
          </p>
        </div>
      </section>

      {/* Why refurbished */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold mb-8">Pourquoi la tech reconditionnée ?</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <Zap className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Économie circulaire</h4>
                <p className="text-muted-foreground text-sm">Chaque appareil reconditionné évite 77 kg de CO2 par rapport à la fabrication d’un neuf. Amplifions cet impact.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <Globe className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Un accès pour tous</h4>
                <p className="text-muted-foreground text-sm">Une tech haut de gamme à un prix juste. Avoir un appareil de qualité ne devrait pas être un luxe.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <BarChart3 className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Transparence des prix</h4>
                <p className="text-muted-foreground text-sm">Chacun mérite de savoir s’il achète au bon prix. Des données publiques pour des décisions éclairées.</p>
              </div>
            </div>
          </div>
          <div className="bg-muted/50 p-6 rounded-lg border">
            <h4 className="font-bold mb-4 text-emerald-700 dark:text-emerald-300">Impact environnemental par appareil</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between">
                <span>Émissions de CO2 évitées</span>
                <span className="font-bold">77 kg</span>
              </li>
              <li className="flex justify-between">
                <span>Eau économisée</span>
                <span className="font-bold">240 L</span>
              </li>
              <li className="flex justify-between">
                <span>Déchets évités</span>
                <span className="font-bold">50 kg</span>
              </li>
              <li className="flex justify-between">
                <span>Énergie économisée</span>
                <span className="font-bold">240 kWh</span>
              </li>
            </ul>
            <p className="text-xs text-muted-foreground mt-4">*Comparaison : appareil reconditionné face à un neuf de la même catégorie</p>
          </div>
        </div>
      </section>

      {/* Affiliate Disclaimer */}
      <section className="bg-muted/50 p-8 rounded-2xl border border-border">
        <h3 className="font-bold text-foreground mb-4 text-lg">✅ Transparence et modèle économique</h3>
        <p className="text-muted-foreground mb-4">
          RefurbTrack est un <strong>comparateur de prix indépendant et gratuit</strong> pour ses utilisateurs. Nous ne vendons aucun produit et ne gérons ni stock, ni livraisons, ni service client.
        </p>
        <div className="bg-background p-4 rounded border border-border mb-4">
          <p className="text-muted-foreground text-sm">
            <strong>Comment gagnons-nous de l’argent ?</strong> Notre plateforme repose sur des accords d’affiliation avec des plateformes vérifiées. Lorsque vous achetez un produit via certains de nos liens, nous pouvons percevoir une petite commission, sans aucun surcoût pour vous. Cela nous permet de garder le service sans publicité intrusive et entièrement tourné vers l’utilisateur.
          </p>
        </div>
        <p className="text-muted-foreground text-sm">
          <strong>Notre engagement :</strong> nos classements, recommandations et prix affichés reposent uniquement sur des données objectives (prix, état, garantie, avis vérifiés) et ne sont PAS influencés par les commissions d’affiliation.
        </p>
      </section>

      {/* CTA */}
      <section className="text-center space-y-4">
        <h2 className="text-3xl font-bold">Prêt à économiser ?</h2>
        <p className="text-lg text-muted-foreground">Parcourez notre sélection d’appareils reconditionnés et comparez les prix intelligemment.</p>
        <div className="flex gap-3 justify-center mt-6">
          <a href={`/${locale}`} className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium transition-colors">
            Commencer
          </a>
          <a href={`/${locale}/how-it-works`} className="px-6 py-3 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950/20 font-medium transition-colors">
            Comment ça marche
          </a>
        </div>
      </section>
    </div>
  )
}
