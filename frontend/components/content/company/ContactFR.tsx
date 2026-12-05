// components/content/company/ContactFR.tsx
// Traducción al francés de la página de Contacto.
import { AlertCircle } from "lucide-react"
import { ContactForm } from "@/components/ContactForm"

export function ContactFR({ locale }: { locale: string }) {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">Contact</h1>
        <p className="text-muted-foreground text-lg">
          Une question sur le fonctionnement du comparateur, une erreur dans les données à signaler ou une idée d’amélioration ? Nous sommes à votre écoute.
        </p>
      </div>

      {/* Important Note about Orders */}
      <div className="bg-yellow-50 dark:bg-yellow-900/10 border-l-4 border-yellow-500 p-6 rounded-lg">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h4 className="font-bold text-yellow-800 dark:text-yellow-200 mb-2">⚠️ Important : commandes et produits</h4>
            <p className="text-sm text-yellow-700 dark:text-yellow-300">
              <strong>RefurbTrack ne vend AUCUN produit.</strong> Pour tout problème de commande, de retour, de garantie, de retard de livraison ou de produit défectueux, contactez le service client du vendeur chez qui vous avez acheté (par ex. Back Market, Amazon, etc.).
            </p>
            <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-2">
              ℹ️ Contactez-nous uniquement pour des questions sur la plateforme, des erreurs dans les prix ou les données affichés, ou des suggestions d’amélioration.
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mt-8">
        {/* Contact Information */}
        <div className="space-y-6">
          <div className="bg-emerald-50 dark:bg-emerald-950/30 p-6 rounded-xl border border-emerald-100 dark:border-emerald-900">
            <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">💡 Questions fréquentes</h4>
            <div className="text-sm text-emerald-700 dark:text-emerald-300 space-y-3">
              <div>
                <p className="font-semibold">Pourquoi le prix est-il différent sur le site du vendeur ?</p>
                <p className="text-xs">Les prix sont mis à jour régulièrement, au moins une fois par jour. Vérifiez la date de dernière mise à jour sur la page du produit.</p>
              </div>
              <div>
                <p className="font-semibold">Comment signaler un lien cassé ?</p>
                <p className="text-xs">Envoyez-nous un message avec l’URL du produit concerné et nous le corrigerons.</p>
              </div>
              <div>
                <p className="font-semibold">Puis-je suggérer une boutique à ajouter ?</p>
                <p className="text-xs">Oui ! Dites-nous quelle boutique vous aimeriez voir et nous étudierons son intégration.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <h3 className="font-bold text-xl mb-4">Envoyez-nous un message</h3>
          <ContactForm />
        </div>
      </div>

      {/* Additional help section */}
      <div className="mt-12 pt-8 border-t">
        <h3 className="font-bold text-xl mb-4 text-center">Autres moyens d’obtenir de l’aide</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-muted/30 rounded-lg border">
            <div className="text-3xl mb-2">📚</div>
            <h4 className="font-bold mb-1">Guide d’utilisation</h4>
            <p className="text-sm text-muted-foreground">
              Découvrez{" "}
              <a href={`/${locale}/how-it-works`} className="text-emerald-600 hover:underline">
                comment fonctionne
              </a>
              {" "}le comparateur
            </p>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg border">
            <div className="text-3xl mb-2">🌱</div>
            <h4 className="font-bold mb-1">Qui sommes-nous</h4>
            <p className="text-sm text-muted-foreground">
              <a href={`/${locale}/about`} className="text-emerald-600 hover:underline">
                En savoir plus sur RefurbTrack
              </a>
            </p>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg border">
            <div className="text-3xl mb-2">⚖️</div>
            <h4 className="font-bold mb-1">Mentions légales</h4>
            <p className="text-sm text-muted-foreground">
              <a href={`/${locale}/terms`} className="text-emerald-600 hover:underline">
                Conditions d’utilisation
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
