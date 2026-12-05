// components/content/company/HowItWorksFR.tsx
// Traducción al francés de la página "Cómo Funciona".
import { Search, BarChart3, ShoppingBag, Truck, Zap, TrendingDown, Lock, AlertCircle } from "lucide-react"

export function HowItWorksFR({ locale }: { locale: string }) {
  const steps = [
    {
      icon: Search,
      title: "1. Un suivi continu",
      desc: "Chaque jour, nous relevons les variations de prix et de stock des fiches produits chez les principaux acteurs vérifiés du reconditionné (Back Market, Amazon Seconde Vie, eBay, etc.)."
    },
    {
      icon: BarChart3,
      title: "2. Une analyse intelligente",
      desc: "Nous comparons le prix actuel à son historique sur 30, 60 et 90 jours et au prix de lancement officiel, pour savoir s’il s’agit d’un vrai bon prix ou d’un simple effet marketing."
    },
    {
      icon: TrendingDown,
      title: "3. Des alertes personnalisées",
      desc: "Créez des alertes pour les produits qui vous intéressent. Nous vous prévenons quand le prix passe sous votre seuil ou en cas de variation importante."
    },
    {
      icon: ShoppingBag,
      title: "4. Un achat sécurisé",
      desc: "Quand vous cliquez sur « Voir l’offre », nous vous redirigeons directement vers la plateforme officielle du vendeur pour finaliser votre achat avec toutes ses garanties et sa protection acheteur."
    },
    {
      icon: Truck,
      title: "5. Livraison et garantie",
      desc: "Le vendeur gère la livraison et fournit la garantie (12 mois minimum). Vous profitez de toute la protection acheteur de la plateforme pendant que nous continuons à suivre le marché."
    }
  ]

  const faqs = [
    {
      q: "Pourquoi le prix sur RefurbTrack diffère-t-il de celui de la boutique ?",
      a: "Les prix changent en permanence. Si vous constatez un petit écart, c’est sans doute parce que RefurbTrack met à jour les prix régulièrement, alors que la boutique peut les modifier à tout moment (un suivi en temps réel est impossible et serait trop intrusif pour nos partenaires). Vérifiez toujours le prix final sur la page du vendeur avant d’acheter."
    },
    {
      q: "RefurbTrack vend-il des produits ?",
      a: "Non. Nous sommes un comparateur de prix indépendant, pas une boutique. Nous ne gérons ni stock, ni paiements, ni livraisons, ni service client. Nous vous mettons simplement en relation avec des vendeurs vérifiés."
    },
    {
      q: "Comment gagnez-vous de l’argent ?",
      a: "Grâce aux commissions d’affiliation. Lorsque vous achetez via certains de nos liens, le vendeur peut nous verser une petite commission (généralement entre 0,5 % et 5 %), sans aucun surcoût pour vous. Pas de publicité intrusive, et nous ne vendons jamais vos données."
    },
    {
      q: "Les produits reconditionnés sont-ils fiables ?",
      a: "Oui. Nous travaillons uniquement avec des plateformes reconnues qui offrent au moins 12 mois de garantie et une période d’essai (30 à 60 jours). Les appareils sont contrôlés par des techniciens qualifiés."
    },
    {
      q: "Que faire en cas de problème avec mon achat ?",
      a: "Contactez directement le vendeur (Back Market, Amazon, etc.). RefurbTrack ne gère ni les retours ni les garanties, mais les vendeurs disposent de politiques de protection acheteur très solides."
    },
    {
      q: "À quelle fréquence mettez-vous à jour les prix ?",
      a: "Nous mettons à jour tous les prix au moins une fois par jour, et certains plus souvent. Notre objectif n’est pas d’afficher des prix en temps réel, mais de les comparer dans le temps. Pour le prix exact à l’instant T, rendez-vous sur le site du vendeur."
    }
  ]

  return (
    <div className="space-y-16">
      {/* Hero */}
      <div className="text-center space-y-4 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Comment fonctionne RefurbTrack</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          5 étapes simples pour trouver le meilleur prix sur de la tech reconditionnée, vérifiée et garantie.
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-8">
        {steps.map((step, idx) => (
          <div key={idx} className="flex gap-6 items-start">
            <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center font-bold text-lg md:text-xl shadow-sm">
              {idx + 1}
            </div>
            <div className="space-y-2 flex-1 pt-1">
              <h3 className="text-lg md:text-xl font-bold flex items-center gap-2">
                <step.icon className="w-5 h-5 text-emerald-600" />
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Key features */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold">Fonctionnalités clés</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 border rounded-lg bg-card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <TrendingDown className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-2">Historique des prix</h4>
                <p className="text-sm text-muted-foreground">Des graphiques sur 30 jours pour repérer les tendances et éviter d’acheter au plus haut.</p>
              </div>
            </div>
          </div>
          <div className="p-6 border rounded-lg bg-card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <Zap className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-2">Alertes de prix</h4>
                <p className="text-sm text-muted-foreground">Soyez prévenu quand le prix passe sous votre objectif.</p>
              </div>
            </div>
          </div>
          <div className="p-6 border rounded-lg bg-card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <Lock className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-2">Achats vérifiés</h4>
                <p className="text-sm text-muted-foreground">Nous renvoyons uniquement vers des plateformes reconnues offrant au moins 12 mois de garantie.</p>
              </div>
            </div>
          </div>
          <div className="p-6 border rounded-lg bg-card hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                <AlertCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold mb-2">Impact environnemental</h4>
                <p className="text-sm text-muted-foreground">Un aperçu du CO2, de l’eau et des déchets évités à chaque achat reconditionné.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold">Questions fréquentes</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border rounded-lg p-4 bg-card">
              <h4 className="font-bold mb-2 text-emerald-700 dark:text-emerald-300">{faq.q}</h4>
              <p className="text-muted-foreground text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="text-center space-y-4 py-8 bg-emerald-50 dark:bg-emerald-950/20 rounded-2xl border border-emerald-200 dark:border-emerald-800">
        <h2 className="text-2xl font-bold">Prêt à commencer ?</h2>
        <p className="text-muted-foreground">Parcourez les produits reconditionnés que nous suivons et commencez à économiser dès aujourd’hui.</p>
        <a href={`/${locale}`} className="inline-block px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium transition-colors">
          Commencer
        </a>
      </div>
    </div>
  )
}
