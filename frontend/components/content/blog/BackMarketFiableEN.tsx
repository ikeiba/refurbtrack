// components/content/blog/BackMarketFiableEN.tsx
// Article: Is Back Market legit? (EN, UK market). Intent: "is back market legit",
// "back market reviews", "back market warranty".
import Link from "next/link"
import { BlogPostShell, postHref } from "./BlogPostShell"
import { historyLandingPath } from "@/lib/urls"

export function BackMarketFiableEN({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="es-fiable-back-market"
      category="Comparison"
      readTime="9 min"
      title="🔍 Is Back Market Legit? Reviews, Warranty and How to Claim (2026)"
      headline="Is Back Market Legit? Reviews, Warranty and How to Claim (2026)"
      description="An honest look at Back Market UK: how it works, what warranty you really get, the real risks and how to claim if something goes wrong."
      date="2026-11-29"
      intro="Back Market is Europe's largest refurbished tech store, but it doesn't actually sell anything itself: it's a marketplace. That one detail changes how you should judge whether it's trustworthy. Here's how it works behind the scenes, what protection you really have and what to do if you end up with a bad seller."
      related={[
        { slugES: "estados-back-market", title: "Back Market grades explained: Fair vs Good vs Excellent vs Premium" },
        { slugES: "checklist-movil-reacondicionado", title: "Refurbished phone checklist: what to check when it arrives" },
        { slugES: "diferencias-entre-marketplaces", title: "Back Market vs Amazon Renewed vs eBay: full comparison" },
      ]}
    >
      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
        <h2 className="font-bold text-emerald-800 dark:text-emerald-200 text-xl mb-3">✅ The short answer</h2>
        <p className="text-sm">
          Yes, Back Market is a legitimate and generally safe place to buy: most orders arrive without issues, you get 30 days to return and a 12-month warranty in the UK on top of your statutory rights. The real risk isn't Back Market itself but the <strong>individual seller</strong> you buy from, and you can manage that if you know where to look.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-8">How Back Market works (and why it matters)</h2>
      <p>
        Back Market was founded in Paris in 2014 and now operates in more than a dozen countries, including the UK. It's a <strong>marketplace</strong>: hundreds of professional refurbishers list their products, while Back Market provides the website, payments, quality standards and customer service as an intermediary.
      </p>
      <p>That has two practical consequences:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>There are many sellers for the same model</strong>, and Back Market shows you the offer it considers best by default (not always the cheapest). That's why prices move so much from day to day.</li>
        <li><strong>The warranty is provided by the seller</strong>, not Back Market. Back Market mediates and applies pressure, but it's the refurbisher who repairs or refunds.</li>
      </ul>
      <p>
        It's not a peer-to-peer site like eBay or Facebook Marketplace: sellers are businesses that have to pass a vetting process, and Back Market monitors them and can suspend them if problems pile up.
      </p>

      <h2 className="text-2xl font-bold mt-8">The real warranty: what's covered and what isn't</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Item</th>
              <th className="text-left p-3 font-bold">Back Market UK</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b"><td className="p-3 font-medium">Trial period</td><td className="p-3">30 days to return, even if it works fine</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Seller warranty</td><td className="p-3">12 months from delivery, provided by the seller</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Statutory rights</td><td className="p-3">Consumer Rights Act 2015 rights apply on top of the warranty</td></tr>
            <tr className="border-b"><td className="p-3 font-medium">Backstop</td><td className="p-3">If the seller doesn't respond to a claim within a few business days, Back Market steps in</td></tr>
            <tr><td className="p-3 font-medium">Not covered</td><td className="p-3">Drops, cracks, liquid damage, loss and normal wear (including normal battery ageing)</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground">
        Summarised from Back Market UK's seller warranty certificate. Always confirm the current terms on their website before buying.
      </p>
      <p>
        Worth knowing: under the Consumer Rights Act, goods must be of satisfactory quality and last a reasonable time, taking into account that they're refurbished and their price. If a fault appears within the first six months, it's generally presumed to have been there at delivery, which puts the burden on the seller.
      </p>

      <h2 className="text-2xl font-bold mt-8">Back Market reviews: what buyers actually say</h2>
      <p>
        On Trustpilot, Back Market UK sits at around 4 stars from tens of thousands of reviews. Read the negative ones and almost all of them fall into the same patterns:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Cosmetic condition worse than expected</strong>, especially in the "Fair" grade.</li>
        <li><strong>Battery life that disappoints</strong>, even when it's above the required minimum.</li>
        <li><strong>Non-genuine parts</strong> (screen or battery) that iOS flags as an "unknown part".</li>
        <li><strong>Slow claims</strong> with sellers who take a long time to reply.</li>
      </ul>
      <p>
        Positive reviews highlight the price compared with new and devices that arrive working like new. The takeaway: the service is good on average, but <strong>quality varies a lot between sellers</strong>.
      </p>

      <h2 className="text-2xl font-bold mt-8">The 5 real risks (and how to avoid them)</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">1. A poorly rated seller</h3>
          <p className="text-sm mt-1">Before paying, tap the seller's name on the product page to see their rating and recent reviews. If another seller offers the same model with a better score for a few pounds more, it's worth it.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">2. Non-genuine parts</h3>
          <p className="text-sm mt-1">Only the <strong>Premium</strong> grade guarantees 100% original parts. In other grades the screen or battery may be third-party. The "new battery" option on iPhones, for example, usually uses a battery that isn't made by Apple.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">3. A battery that's only just good enough</h3>
          <p className="text-sm mt-1">Back Market sets a minimum battery capacity, but 85% isn't 100%. If you're a heavy user, consider the new-battery option or a higher grade.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">4. Waiting too long to test the phone</h3>
          <p className="text-sm mt-1">The 30-day trial is your strongest protection: within it you can return without arguing with anyone. Check everything on day one using our <Link href={postHref(locale, "checklist-movil-reacondicionado")} className="text-emerald-600 hover:underline">arrival checklist</Link>.</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4 py-2">
          <h3 className="font-bold text-lg">5. Overpaying</h3>
          <p className="text-sm mt-1">The price of the same model can swing by tens of pounds in a week. Check the <Link href={historyLandingPath(locale)} className="text-emerald-600 hover:underline">Back Market price history</Link> before buying to know whether today's price is actually good.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">How to make a claim if something goes wrong</h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li>Log in to Back Market → <strong>My orders</strong> → tap <strong>"Get help"</strong> on the order.</li>
        <li>Describe the issue with photos or a video (screenshots of battery health, the unknown-part warning, etc.).</li>
        <li>Choose a refund, repair or replacement. Within 30 days, a return is your right.</li>
        <li>If the seller doesn't respond within a few business days, ask Back Market to step in from the same thread.</li>
        <li>If it's still not resolved, you can contact Citizens Advice, and if you paid by credit card you may be able to claim under Section 75 (purchases over £100) or request a chargeback.</li>
      </ol>

      <h2 className="text-2xl font-bold mt-8">Back Market vs the alternatives</h2>
      <p>
        Compared with Amazon Renewed, Back Market usually has a bigger catalogue and more sellers competing on price, while Amazon wins on delivery speed and returns handling. Compared with eBay, Back Market is far more consistent in quality. We go into detail in our <Link href={postHref(locale, "diferencias-entre-marketplaces")} className="text-emerald-600 hover:underline">marketplace comparison</Link>.
      </p>

      <h2 className="text-2xl font-bold mt-8">FAQ</h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-bold">Is Back Market a UK company?</h3>
          <p className="text-sm">No, it's French, but it has a dedicated UK site, UK customer service and many UK-based sellers. Purchases on backmarket.co.uk come with UK consumer rights.</p>
        </div>
        <div>
          <h3 className="font-bold">Are Back Market products new?</h3>
          <p className="text-sm">No. They're refurbished: inspected, repaired where needed, cleaned and tested. The grade describes cosmetic condition, not how well it works.</p>
        </div>
        <div>
          <h3 className="font-bold">Who pays for returns?</h3>
          <p className="text-sm">It depends on the reason and current terms. If the item arrives faulty, you shouldn't be paying to send it back. Check the terms of sale before buying.</p>
        </div>
        <div>
          <h3 className="font-bold">Is Back Market cheaper than Amazon?</h3>
          <p className="text-sm">Often, for models with lots of sellers, but not always. That's why it pays to compare and track prices over time.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Our verdict</h2>
      <p>
        Back Market is trustworthy as long as you pick the seller carefully, buy the right grade and test the device as soon as it arrives. At <strong>RefurbTrack</strong> we record Back Market prices every day so you can tell whether the deal in front of you is genuinely good or whether it's worth waiting: set up an alert and we'll let you know when it drops.
      </p>
    </BlogPostShell>
  )
}
