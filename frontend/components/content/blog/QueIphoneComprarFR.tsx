// components/content/blog/QueIphoneComprarFR.tsx
// Artículo: qué iPhone reacondicionado comprar en 2026 (FR). Intención:
// "quel iphone reconditionné acheter", "meilleur iphone reconditionné 2026".
// Precios "à partir de": foto de Back Market España en RefurbTrack el
// 29/11/2026 (aún no hay histórico FR); se presentan como referencia.
import Link from "next/link"
import { BlogPostShell, postHref } from "./BlogPostShell"
import { hubPath } from "@/lib/urls"

interface Pick {
  slug: string
  name: string
  from: string
  verdict: string
}

const PICKS: Pick[] = [
  { slug: "iphone-12", name: "iPhone 12", from: "224 € (128 Go)", verdict: "Le budget minimum avec 5G et OLED" },
  { slug: "iphone-13", name: "iPhone 13", from: "279 €", verdict: "Le meilleur rapport qualité-prix" },
  { slug: "iphone-13-pro", name: "iPhone 13 Pro", from: "364 €", verdict: "Écran 120 Hz et téléobjectif à petit prix" },
  { slug: "iphone-14", name: "iPhone 14", from: "334 €", verdict: "Un iPhone 13 avec des fonctions de sécurité en plus" },
  { slug: "iphone-14-pro", name: "iPhone 14 Pro", from: "444 €", verdict: "Dynamic Island et appareil photo 48 Mpx" },
  { slug: "iphone-15", name: "iPhone 15", from: "480 €", verdict: "Le plus équilibré pour la plupart des gens" },
  { slug: "iphone-15-pro", name: "iPhone 15 Pro", from: "615 €", verdict: "L’accès le moins cher à Apple Intelligence" },
  { slug: "iphone-16", name: "iPhone 16", from: "649 €", verdict: "Plus d’années de mises à jour devant lui" },
  { slug: "iphone-16-pro", name: "iPhone 16 Pro", from: "690 €", verdict: "Le haut de gamme presque au prix du 16" },
]

export function QueIphoneComprarFR({ locale }: { locale: string }) {
  const hub = (slug: string) => hubPath(locale, "smartphone", "apple", slug)
  const linkCls = "text-emerald-600 hover:underline font-medium"

  return (
    <BlogPostShell
      locale={locale}
      slugES="que-iphone-reacondicionado-comprar"
      cta={{
        title: "Voir les iPhone reconditionnés sur Back Market",
        text: "Filtrez par modèle, capacité et état, et comparez avec les repères de ce guide.",
        button: "Voir les iPhone sur Back Market",
        search: "iPhone",
      }}
      category="Conseils"
      readTime="10 min"
      title="📱 Quel iPhone reconditionné acheter en 2026 ? Le guide par budget"
      headline="Quel iPhone reconditionné acheter en 2026 ? Le guide par budget"
      description="Nous comparons les iPhone reconditionnés, de l’iPhone 12 à l’iPhone 16 Pro : prix relevés, années de mises à jour, batterie et lequel choisir selon votre budget."
      date="2026-11-29"
      intro="Il existe plus de dix iPhone reconditionnés parmi lesquels choisir, et l’écart entre un bon et un mauvais choix peut atteindre 200 €. Dans ce guide, nous comparons l’iPhone 12 à l’iPhone 16 Pro avec les prix que nous relevons sur Back Market, les années de mises à jour qu’il leur reste et le profil auquel chacun convient."
      related={[
        { slugES: "estados-back-market", title: "Les états Back Market : lequel choisir et quand il coûte moins cher" },
        { slugES: "checklist-movil-reacondicionado", title: "Checklist : que vérifier à la réception d’un téléphone reconditionné" },
        { slugES: "estrategia-ahorro-temporal", title: "Quand acheter : tendances de prix et meilleures périodes" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">L’essentiel en un coup d’œil</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Modèle</th>
              <th className="text-left p-3 font-bold">Repère*</th>
              <th className="text-left p-3 font-bold">Pour qui</th>
            </tr>
          </thead>
          <tbody>
            {PICKS.map((p) => (
              <tr key={p.slug} className="border-b">
                <td className="p-3"><Link href={hub(p.slug)} className={linkCls}>{p.name}</Link></td>
                <td className="p-3 whitespace-nowrap">{p.from}</td>
                <td className="p-3">{p.verdict}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground">
        *Prix le plus bas relevé par RefurbTrack le 29 novembre 2026 sur Back Market Espagne (tous états confondus, batterie standard), le marché en euros que nous suivons depuis le plus longtemps. Les prix en France sont du même ordre mais diffèrent et changent chaque jour : cliquez sur chaque modèle pour voir son prix actuel sur Back Market France et son historique.
      </p>

      <h2 className="text-2xl font-bold mt-8">Avant de choisir : 3 critères plus importants que le modèle</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Les années de mises à jour.</strong> iOS 27 est compatible à partir de l’iPhone 11, mais Apple n’annonce pas quand un modèle cesse d’être mis à jour. Historiquement, un iPhone reçoit environ 6 à 7 ans de versions majeures d’iOS : plus il est récent, plus vous avez de marge.</li>
        <li><strong>Apple Intelligence.</strong> Elle ne fonctionne que sur les iPhone 15 Pro, 15 Pro Max et toute la gamme 16 et suivantes. Si les fonctions d’IA d’Apple vous intéressent, cela écarte tout le reste.</li>
        <li><strong>La capacité.</strong> Évitez les 64 Go en 2026 : entre les photos, les messageries et les applis, ils se remplissent vite. 128 Go est le minimum raisonnable. Et comparez les capacités : la version 256 Go coûte parfois presque autant.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Modèle par modèle</h2>

      <h3 className="text-xl font-bold mt-6">iPhone 12 : le minimum recommandable</h3>
      <p>
        Écran OLED, 5G, MagSafe et puce A14. Pour les messages, les réseaux sociaux et les photos, il fait encore très bien l’affaire. Son point faible est la batterie, déjà juste à sa sortie : ici, l’option batterie neuve a du sens. Choisissez la version 128 Go : l’écart avec la 64 Go est faible. <Link href={hub("iphone-12")} className={linkCls}>Voir les prix de l’iPhone 12</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 13 : le meilleur rapport qualité-prix</h3>
      <p>
        Pour à peine plus qu’un 12, vous avez la puce A15, une bien meilleure autonomie et 128 Go de base. C’est l’iPhone que nous recommanderions à presque tout le monde avec un budget autour de 300 €. <Link href={hub("iphone-13")} className={linkCls}>Voir les prix de l’iPhone 13</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 13 Pro : la bonne affaire cachée</h3>
      <p>
        Écran ProMotion 120 Hz, téléobjectif 3x et mode macro, pour un prix proche de celui de l’iPhone 14 standard. Si vous tenez à la fluidité de l’écran ou prenez beaucoup de photos, c’est un meilleur achat que le 14. <Link href={hub("iphone-13-pro")} className={linkCls}>Voir les prix de l’iPhone 13 Pro</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 14 : seulement s’il coûte presque le prix d’un 13</h3>
      <p>
        Il reprend la puce A15 du 13 et un design quasi identique. Il ajoute la détection des accidents, l’appel d’urgence par satellite et un peu plus de RAM. Il ne vaut le coup que si l’écart avec le 13 est faible. <Link href={hub("iphone-14")} className={linkCls}>Voir les prix de l’iPhone 14</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 14 Pro : Dynamic Island et 48 Mpx</h3>
      <p>
        Il inaugure la Dynamic Island, l’appareil photo principal de 48 Mpx et l’écran toujours allumé, à 120 Hz. Il reste en Lightning. Bon achat si vous le trouvez nettement moins cher que l’iPhone 15. <Link href={hub("iphone-14-pro")} className={linkCls}>Voir les prix de l’iPhone 14 Pro</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 15 : le plus équilibré</h3>
      <p>
        USB-C (enfin le même câble que vos autres appareils), Dynamic Island et appareil photo 48 Mpx. C’est le choix le plus raisonnable si vous voulez un iPhone moderne qui dure longtemps sans payer le prix du haut de gamme. Son écran est en 60 Hz et il n’a pas Apple Intelligence. <Link href={hub("iphone-15")} className={linkCls}>Voir les prix de l’iPhone 15</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 15 Pro : la porte d’entrée d’Apple Intelligence</h3>
      <p>
        Puce A17 Pro avec 8 Go de RAM, titane, bouton Action, USB-C rapide et 120 Hz. C’est l’iPhone le moins cher compatible avec Apple Intelligence. <Link href={hub("iphone-15-pro")} className={linkCls}>Voir les prix de l’iPhone 15 Pro</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 16 et 16 Pro : pour qu’il dure le plus longtemps</h3>
      <p>
        Puce A18, Apple Intelligence, bouton Action et Commande de l’appareil photo. Ce sont ceux de cette liste qui ont le plus d’années de mises à jour devant eux. Regardez bien l’écart entre les deux : fin novembre 2026, sur notre relevé espagnol, le 16 Pro reconditionné ne coûtait qu’environ 40 € de plus que le 16, avec en prime un écran 120 Hz et un téléobjectif 5x. <Link href={hub("iphone-16")} className={linkCls}>Voir l’iPhone 16</Link> · <Link href={hub("iphone-16-pro")} className={linkCls}>Voir l’iPhone 16 Pro</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">Et l’iPhone 11 ?</h2>
      <p>
        C’est le moins cher, et il reçoit iOS 27, mais il sera sans doute parmi les prochains à ne plus être mis à jour. Il a un écran LCD et pas de 5G. Comme téléphone secondaire ou pour un enfant, il peut convenir ; comme téléphone principal, l’iPhone 12 est un meilleur investissement pour quelques euros de plus. <Link href={hub("iphone-11")} className={linkCls}>Voir les prix de l’iPhone 11</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">Notre recommandation par budget</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Moins de 300 € → iPhone 13</h3>
          <p className="text-sm mt-1">Si c’est trop, un iPhone 12 de 128 Go avec batterie neuve.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">300 à 500 € → iPhone 15 (ou 13 Pro si vous voulez du 120 Hz)</h3>
          <p className="text-sm mt-1">Le 15 est l’achat à long terme ; le 13 Pro, le meilleur écran pour le prix.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Plus de 500 € → iPhone 15 Pro ou 16 Pro</h3>
          <p className="text-sm mt-1">Comparez les prix entre les deux et avec le 16 standard : le Pro coûte souvent à peine plus.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Conseils pour payer moins cher</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>Comparez les quatre états d’un même modèle : un meilleur état coûte souvent le même prix. Nous l’expliquons dans <Link href={postHref(locale, "estados-back-market")} className={linkCls}>les états Back Market</Link>.</li>
        <li>Ne regardez pas que votre couleur préférée : le prix d’un même modèle peut varier sensiblement selon la couleur.</li>
        <li>Créez une alerte RefurbTrack avec votre prix cible et laissez le prix venir à vous. Les meilleurs moments sont détaillés dans notre <Link href={postHref(locale, "estrategia-ahorro-temporal")} className={linkCls}>guide du bon timing</Link>.</li>
        <li>À la réception, vérifiez la batterie et les pièces dès le premier jour avec notre <Link href={postHref(locale, "checklist-movil-reacondicionado")} className={linkCls}>checklist</Link>.</li>
      </ul>
    </BlogPostShell>
  )
}
