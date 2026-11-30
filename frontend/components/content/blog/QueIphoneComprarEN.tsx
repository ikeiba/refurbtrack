// components/content/blog/QueIphoneComprarEN.tsx
// Article: which refurbished iPhone to buy in 2026 (EN, UK market). Intent:
// "best refurbished iphone to buy", "which refurbished iphone 2026".
// "From" prices: snapshot of Back Market UK on RefurbTrack, 29/11/2026.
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
  { slug: "iphone-12", name: "iPhone 12", from: "£179 (128GB)", verdict: "Cheapest sensible option with 5G and OLED" },
  { slug: "iphone-13", name: "iPhone 13", from: "£225", verdict: "Best value for money" },
  { slug: "iphone-13-pro", name: "iPhone 13 Pro", from: "£291", verdict: "Cheap 120Hz screen and telephoto" },
  { slug: "iphone-14", name: "iPhone 14", from: "£248", verdict: "An iPhone 13 with safety extras" },
  { slug: "iphone-14-pro", name: "iPhone 14 Pro", from: "£350", verdict: "Dynamic Island and 48MP camera" },
  { slug: "iphone-15", name: "iPhone 15", from: "£350 (256GB)", verdict: "The best all-rounder for most people" },
  { slug: "iphone-15-pro", name: "iPhone 15 Pro", from: "£430", verdict: "Cheapest way into Apple Intelligence" },
  { slug: "iphone-16", name: "iPhone 16", from: "£438", verdict: "More years of updates ahead" },
  { slug: "iphone-16-pro", name: "iPhone 16 Pro", from: "£494", verdict: "Flagship for a modest premium" },
]

export function QueIphoneComprarEN({ locale }: { locale: string }) {
  const hub = (slug: string) => hubPath(locale, "smartphone", "apple", slug)
  const linkCls = "text-emerald-600 hover:underline font-medium"

  return (
    <BlogPostShell
      locale={locale}
      slugES="que-iphone-reacondicionado-comprar"
      cta={{
        title: "See refurbished iPhones on Back Market",
        text: "Filter by model, storage and grade, and compare with the prices in this guide.",
        button: "See iPhones on Back Market",
        search: "iPhone",
      }}
      category="Tips"
      readTime="10 min"
      title="📱 Which Refurbished iPhone Should You Buy in 2026? A Budget Guide"
      headline="Which Refurbished iPhone Should You Buy in 2026? A Budget Guide"
      description="We compare refurbished iPhones from the iPhone 12 to the iPhone 16 Pro: real UK prices, years of updates left, battery and which to buy for your budget."
      date="2026-11-29"
      intro="There are more than ten refurbished iPhones to choose from, and the difference between a good and a bad pick can be £150 or more. In this guide we compare the iPhone 12 to the iPhone 16 Pro using the prices we record on Back Market UK, how many years of updates each has left and who each one makes sense for."
      related={[
        { slugES: "estados-back-market", title: "Back Market grades: which to pick and when it's cheaper" },
        { slugES: "checklist-movil-reacondicionado", title: "Refurbished phone checklist: what to check when it arrives" },
        { slugES: "estrategia-ahorro-temporal", title: "When to buy: price patterns and the best dates" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Quick summary</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Model</th>
              <th className="text-left p-3 font-bold">From*</th>
              <th className="text-left p-3 font-bold">Best for</th>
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
        *Lowest price on Back Market UK recorded by RefurbTrack on 29 November 2026, in any grade with a standard battery. Prices change daily: tap each model to see today's price and its history.
      </p>

      <h2 className="text-2xl font-bold mt-8">Before you choose: 3 things that matter more than the model</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Years of updates.</strong> iOS 27 supports the iPhone 11 and later, but Apple doesn't announce when it will stop updating a model. Historically an iPhone gets around 6-7 years of major iOS versions, so the newer it is, the more headroom you have.</li>
        <li><strong>Apple Intelligence.</strong> It only runs on the iPhone 15 Pro, 15 Pro Max and the whole iPhone 16 range onwards. If you want Apple's AI features, that rules out everything older.</li>
        <li><strong>Storage.</strong> Avoid 64GB in 2026: photos, messaging and apps fill it fast. 128GB is the sensible minimum. And compare capacities: on the day we checked, a 256GB iPhone 15 was actually cheaper than the 128GB one.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Model by model</h2>

      <h3 className="text-xl font-bold mt-6">iPhone 12: the minimum we'd recommend</h3>
      <p>
        OLED screen, 5G, MagSafe and the A14 chip. Still fine for messaging, social media and photos. Its weak spot is the battery, which was modest even when new, so the new-battery option makes sense here. Go for 128GB: the price gap over 64GB is small. <Link href={hub("iphone-12")} className={linkCls}>See iPhone 12 prices</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 13: the best value for money</h3>
      <p>
        For a little more than a 12 you get the A15 chip, noticeably better battery life and 128GB as standard. It's the iPhone we'd recommend to almost anyone with a budget of around £250. <Link href={hub("iphone-13")} className={linkCls}>See iPhone 13 prices</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 13 Pro: the hidden bargain</h3>
      <p>
        A 120Hz ProMotion display, 3x telephoto and macro mode, for not much more than a standard iPhone 14. If you value a smooth screen or take lots of photos, it's a better buy than the 14. <Link href={hub("iphone-13-pro")} className={linkCls}>See iPhone 13 Pro prices</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 14: only if it costs about the same as a 13</h3>
      <p>
        It keeps the 13's A15 chip and an almost identical design, adding Crash Detection, Emergency SOS via satellite and a bit more RAM. Worth it only when the gap over the 13 is small, which in the UK it often is. <Link href={hub("iphone-14")} className={linkCls}>See iPhone 14 prices</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 14 Pro: Dynamic Island and 48MP</h3>
      <p>
        It introduced the Dynamic Island, the 48MP main camera and the always-on display, with 120Hz. It still uses Lightning. A good buy only if it's clearly cheaper than an iPhone 15; on the day we checked, they started at the same price. <Link href={hub("iphone-14-pro")} className={linkCls}>See iPhone 14 Pro prices</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 15: the best all-rounder</h3>
      <p>
        USB-C (finally, the same cable as your other devices), Dynamic Island and a 48MP camera. It's the most sensible choice if you want a modern iPhone that will last for years without paying flagship money. The screen is 60Hz and it doesn't support Apple Intelligence. <Link href={hub("iphone-15")} className={linkCls}>See iPhone 15 prices</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 15 Pro: the gateway to Apple Intelligence</h3>
      <p>
        A17 Pro chip with 8GB of RAM, titanium, the Action button, fast USB-C and 120Hz. It's the cheapest iPhone that supports Apple Intelligence, although in the UK the iPhone 16 often sells for almost the same price, so compare both. <Link href={hub("iphone-15-pro")} className={linkCls}>See iPhone 15 Pro prices</Link>.
      </p>

      <h3 className="text-xl font-bold mt-6">iPhone 16 and 16 Pro: for maximum lifespan</h3>
      <p>
        A18 chip, Apple Intelligence, the Action button and Camera Control. They have the most years of updates ahead of anything on this list. At the end of November 2026 the refurbished 16 Pro cost only around £55 more than the 16, in exchange for a 120Hz screen and 5x telephoto. <Link href={hub("iphone-16")} className={linkCls}>See iPhone 16</Link> · <Link href={hub("iphone-16-pro")} className={linkCls}>See iPhone 16 Pro</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">What about the iPhone 11?</h2>
      <p>
        It's the cheapest and it does get iOS 27, but it's likely to be among the next models to lose updates. It has an LCD screen and no 5G. Fine as a spare phone or a child's first phone; as your main phone, the iPhone 12 is a better investment for a few pounds more. <Link href={hub("iphone-11")} className={linkCls}>See iPhone 11 prices</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">Our pick by budget</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Under £250 → iPhone 13 (or iPhone 14 if the gap is small)</h3>
          <p className="text-sm mt-1">If that's a stretch, a 128GB iPhone 12 with a new battery.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">£250-£400 → iPhone 15 (or 13 Pro for 120Hz)</h3>
          <p className="text-sm mt-1">The 15 is the long-term buy; the 13 Pro gives you the best screen for the money.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Over £400 → iPhone 16 or 16 Pro</h3>
          <p className="text-sm mt-1">With the 16 priced so close to the 15 Pro, it's usually the smarter choice for longevity.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Tips to pay less</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>Compare all four grades of the same model: a better grade often costs the same. We explain why in <Link href={postHref(locale, "estados-back-market")} className={linkCls}>Back Market grades explained</Link>.</li>
        <li>Don't just look at your favourite colour or storage: the same model can vary a lot in price by colour and capacity.</li>
        <li>Set a RefurbTrack alert with your target price and let the price come to you. We cover the best times to buy in our <Link href={postHref(locale, "estrategia-ahorro-temporal")} className={linkCls}>timing guide</Link>.</li>
        <li>When it arrives, check the battery and parts on day one with our <Link href={postHref(locale, "checklist-movil-reacondicionado")} className={linkCls}>checklist</Link>.</li>
      </ul>
    </BlogPostShell>
  )
}
