// components/content/blog/EstadosBackMarketEN.tsx
// Article: Back Market grades explained (EN, UK market). Intent: "back market
// fair vs good", "back market grades", "back market premium worth it".
// Percentages come from a snapshot of RefurbTrack UK offers on 29/11/2026.
import Link from "next/link"
import { BackMarketLink } from "./BackMarketLink"
import { BlogPostShell, postHref } from "./BlogPostShell"
import { historyLandingPath } from "@/lib/urls"

export function EstadosBackMarketEN({ locale }: { locale: string }) {
  return (
    <BlogPostShell
      locale={locale}
      slugES="estados-back-market"
      cta={{
        title: "Compare all four grades on Back Market",
        text: "Open any model and switch grades: an Excellent or Premium often costs the same as a Good.",
      }}
      category="Education"
      readTime="7 min"
      title="🏷️ Back Market Grades Explained: Fair vs Good vs Excellent vs Premium"
      headline="Back Market Grades Explained: Fair vs Good vs Excellent vs Premium"
      description="What each Back Market grade means, how they really differ and which one is worth buying, backed by real price data from RefurbTrack."
      date="2026-11-29"
      intro="When you buy on Back Market you have to choose between four grades: Fair, Good, Excellent and Premium. The price gap can be tens of pounds… or nothing at all. Here's what each grade means and, using the prices we record every day, which one tends to be the best value."
      related={[
        { slugES: "es-fiable-back-market", title: "Is Back Market legit? Reviews, warranty and how to claim" },
        { slugES: "que-iphone-reacondicionado-comprar", title: "Which refurbished iPhone to buy in 2026" },
        { slugES: "checklist-movil-reacondicionado", title: "Refurbished phone checklist: what to check when it arrives" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">First things first: the grade is cosmetic</h2>
      <p>
        Every Back Market grade has to be 100% functional: screen, cameras, battery above the minimum, connectivity and buttons. <strong>A "Fair" phone doesn't perform worse than an "Excellent" one</strong>; it just shows more signs of use. The one important exception is Premium, which adds requirements on parts and battery.
      </p>

      <h2 className="text-2xl font-bold mt-8">The four grades, one by one</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2">
              <th className="text-left p-3 font-bold">Grade</th>
              <th className="text-left p-3 font-bold">Screen</th>
              <th className="text-left p-3 font-bold">Body</th>
              <th className="text-left p-3 font-bold">Parts and battery</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-3 font-medium">Fair</td>
              <td className="p-3">May have light scratches, hard to see with the screen on</td>
              <td className="p-3">Visible scratches and signs of use, possibly small dents</td>
              <td className="p-3">Battery above the minimum; parts may not be original</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Good</td>
              <td className="p-3">Barely noticeable micro-scratches</td>
              <td className="p-3">Light marks, hardly visible at arm's length</td>
              <td className="p-3">Same as Fair</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium">Excellent</td>
              <td className="p-3">No visible scratches</td>
              <td className="p-3">At most, minimal marks that are hard to spot</td>
              <td className="p-3">Same as Fair</td>
            </tr>
            <tr>
              <td className="p-3 font-medium">Premium</td>
              <td className="p-3">Flawless</td>
              <td className="p-3">Flawless, no signs of use</td>
              <td className="p-3">100% original manufacturer parts and a battery with at least 90% capacity</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground">
        An indicative summary of <BackMarketLink locale={locale} post="estados-back-market" path="/quality">Back Market's published criteria</BackMarketLink>. The exact details can change, so check the product page before buying.
      </p>

      <h2 className="text-2xl font-bold mt-8">What real prices tell us</h2>
      <p>
        This is where most guides fall short. You'd expect a better grade to always cost more. The data says otherwise. We analysed the offers RefurbTrack tracked on 29 November 2026: around 190 iPhone configurations (model, storage and colour) priced in several grades on Back Market UK.
      </p>
      <div className="grid md:grid-cols-3 gap-4 not-prose">
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">55%</p>
          <p className="text-sm text-muted-foreground mt-1">of configurations had Premium <strong>cheaper</strong> than Excellent</p>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">1 in 3</p>
          <p className="text-sm text-muted-foreground mt-1">had less than a 5% gap between Fair and Good</p>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <p className="text-3xl font-bold text-emerald-600">~14%</p>
          <p className="text-sm text-muted-foreground mt-1">is the median saving of Fair compared with Excellent</p>
        </div>
      </div>
      <p>
        Why does this happen? Each grade is sold by different sellers with different stock, and Back Market shows the featured offer for each one. When a seller has lots of Premium stock, or Excellent units are scarce, prices cross over. It's a snapshot of one day (Black Friday weekend), but we see the pattern regularly.
      </p>

      <div className="bg-amber-50 dark:bg-amber-950/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
        <h3 className="font-bold text-amber-800 dark:text-amber-200 mb-2">💡 The rule of thumb</h3>
        <p className="text-sm">
          Don't pick the grade first and then look at the price. <strong>Compare the price of all four grades at once</strong> and choose the best grade that fits your budget. Moving up from Fair to Good, or from Excellent to Premium, often costs little or nothing.
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-8">What about the "new battery" option?</h2>
      <p>
        On many phones <BackMarketLink locale={locale} post="estados-back-market">Back Market</BackMarketLink> lets you pay extra for a new battery. In our UK data that add-on works out at roughly <strong>8% of the price</strong>. Two things to bear in mind:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>On iPhones, the new battery is usually <strong>not made by Apple</strong>, so iOS may show an "unknown part" notice in Settings. It doesn't affect how the phone works, but it can affect resale value.</li>
        <li>If you want a healthy, original battery, a <strong>Premium</strong> phone (minimum 90% and original parts) can be better value than Excellent with a new battery.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8">Which grade should you choose?</h2>
      <div className="space-y-4">
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">You always use a case and screen protector → Fair or Good</h3>
          <p className="text-sm mt-1">Body marks will be hidden anyway. Go for Good if the gap with Fair is small: the screen is usually cleaner.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">It's a gift → Excellent or Premium</h3>
          <p className="text-sm mt-1">Looks matter here. Compare the two: Premium often costs the same or less.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">You plan to resell in 2-3 years → Premium</h3>
          <p className="text-sm mt-1">Original parts and a healthier battery hold resale value, especially on iPhones.</p>
        </div>
        <div className="border-l-4 border-emerald-500 pl-4 py-2">
          <h3 className="font-bold text-lg">Tightest possible budget → Fair</h3>
          <p className="text-sm mt-1">It works just the same. Just make sure the saving over Good is worth it and check the seller's rating.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">FAQ</h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-bold">Does Fair condition mean a worse battery?</h3>
          <p className="text-sm">Not necessarily. The battery minimum is the same for Fair, Good and Excellent; only Premium requires a higher level.</p>
        </div>
        <div>
          <h3 className="font-bold">Is a Premium phone brand new?</h3>
          <p className="text-sm">No, it is still a refurbished device. Back Market says some Premium devices are barely used returns or open-box units, while others are refurbished with original parts.</p>
        </div>
        <div>
          <h3 className="font-bold">Does the warranty change by grade?</h3>
          <p className="text-sm">No. In the UK every grade comes with the same 12-month warranty and 30-day returns.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8">Compare grades before you buy</h2>
      <p>
        On <strong>RefurbTrack</strong> you can see the price of every grade and the new-battery option for each configuration, together with its <Link href={historyLandingPath(locale)} className="text-emerald-600 hover:underline">Back Market price history</Link>. You can set an alert for several grades at once and we'll tell you when any of them drops below your target price. And if it's your first purchase, read whether <Link href={postHref(locale, "es-fiable-back-market")} className="text-emerald-600 hover:underline">Back Market is legit</Link> first.
      </p>
    </BlogPostShell>
  )
}
