// components/content/blog/ChecklistReacondicionadoEN.tsx
// Article: what to check when a refurbished phone arrives (EN, UK market).
// Intent: "refurbished phone checklist", "check refurbished iphone battery",
// "unknown part refurbished iphone".
import Link from "next/link"
import { BlogPostShell, postHref } from "./BlogPostShell"

interface Step {
  title: string
  body: React.ReactNode
}

function Checklist({ steps }: { steps: Step[] }) {
  return (
    <ol className="space-y-4 list-none pl-0">
      {steps.map((s, i) => (
        <li key={s.title} className="rounded-xl border p-5 bg-card">
          <div className="flex items-start gap-3">
            <span className="shrink-0 w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-sm">{i + 1}</span>
            <div>
              <h3 className="font-bold text-lg">{s.title}</h3>
              <div className="text-sm mt-1 space-y-2">{s.body}</div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function ChecklistReacondicionadoEN({ locale }: { locale: string }) {
  const linkCls = "text-emerald-600 hover:underline"

  const before: Step[] = [
    {
      title: "Film the unboxing",
      body: <p>A short video of you opening the parcel is your best evidence if something is missing or it arrives with damage that doesn't match the grade you paid for.</p>,
    },
    {
      title: "Check the cosmetic condition in good light",
      body: <p>Compare it with the grade you bought (Fair, Good, Excellent or Premium). Look at the screen switched off under direct light and check the corners and frame. If it doesn't match the description, that's grounds for a return. See what each grade means in <Link href={postHref(locale, "estados-back-market")} className={linkCls}>Back Market grades explained</Link>.</p>,
    },
  ]

  const iphone: Step[] = [
    {
      title: "Activation Lock (the most important check)",
      body: <p>When you switch it on you should see the welcome screen, without being asked for someone else's Apple Account. If it asks for the previous owner's account, stop there: it's a clear reason for an immediate return.</p>,
    },
    {
      title: "Battery health",
      body: (
        <>
          <p>Go to <strong>Settings → Battery → Battery Health</strong>. Note the maximum capacity: it must meet the minimum the store promised. On iPhone 15 and later you can also see the cycle count and first-use date (in the battery section or in Settings → General → About, depending on your iOS version).</p>
          <p>If it says "Service" or the capacity is below what was promised, take a screenshot and raise a claim.</p>
        </>
      ),
    },
    {
      title: "Parts and service history",
      body: (
        <>
          <p>In <strong>Settings → General → About</strong>, look for "Parts and Service History" (it only appears if a part has been replaced). What you might see:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Genuine:</strong> an Apple part installed using the official process. Perfect.</li>
            <li><strong>Used:</strong> a genuine Apple part that was previously in another iPhone. Works normally.</li>
            <li><strong>Unknown part:</strong> a non-genuine part, or a genuine one that wasn't calibrated. It works, but can lose features (such as True Tone) and lowers resale value.</li>
          </ul>
          <p>If you bought <strong>Premium</strong>, there shouldn't be any unknown parts. Other grades allow them, but if it matters to you, claim within 30 days.</p>
        </>
      ),
    },
    {
      title: "Face ID or Touch ID, and True Tone",
      body: <p>Set up Face ID/Touch ID: an error usually points to a poor repair. Open Control Centre and long-press brightness: if the True Tone option is missing, the screen is probably not original.</p>,
    },
  ]

  const android: Step[] = [
    {
      title: "Google account lock (FRP)",
      body: <p>During setup it shouldn't ask for the previous owner's Google account. If it does, send it back.</p>,
    },
    {
      title: "Diagnostics menu",
      body: <p>On Samsung, the <strong>Samsung Members → Diagnostics</strong> app tests the battery, sensors, screen and more. On many Galaxy phones the dialler code <strong>*#0*#</strong> also works. On recent Pixels you'll find battery health under <strong>Settings → Battery</strong>.</p>,
    },
  ]

  const all: Step[] = [
    {
      title: "IMEI and network lock",
      body: <p>Dial <strong>*#06#</strong> and check the IMEI matches the invoice or box. Insert your SIM, make a call and browse on mobile data. If your network uses eSIM, check it can be activated. In the UK you can also run the IMEI through a check service such as CheckMEND to confirm it isn't reported lost or stolen.</p>,
    },
    {
      title: "Screen and touch",
      body: <p>Display a full white and a full black image at maximum brightness to look for dead pixels or blotches. Drag an app icon across the whole screen to find touch areas that don't respond.</p>,
    },
    {
      title: "Cameras, microphones and speakers",
      body: <p>Take a photo and a video with every lens (wide, ultra-wide, telephoto and front) and test the flash. Record a voice memo and play it back. On a call, check the earpiece and that the screen turns off when you hold it to your face (proximity sensor).</p>,
    },
    {
      title: "Buttons, vibration and charging",
      body: <p>Test volume, power, the silent switch or Action button, and vibration. Charge with a cable and, if the model supports it, wirelessly or with MagSafe.</p>,
    },
    {
      title: "Connectivity",
      body: <p>Wi-Fi, Bluetooth (pair some headphones), GPS (open Maps) and NFC (add a card to Apple Pay or Google Wallet).</p>,
    },
  ]

  return (
    <BlogPostShell
      locale={locale}
      slugES="checklist-movil-reacondicionado"
      cta={{
        title: "Haven't bought it yet?",
        text: "Back Market gives you 30 days to return it: plenty of time to go through this checklist calmly.",
      }}
      category="Tips"
      readTime="8 min"
      title="✅ Refurbished Phone Checklist: What to Check When It Arrives"
      headline="Refurbished Phone Checklist: What to Check When It Arrives"
      description="A step-by-step checklist to test a refurbished iPhone or Android as soon as it arrives: battery, unknown parts, account locks, IMEI and more."
      date="2026-11-29"
      intro="You usually have 30 days to return a refurbished phone with no questions asked, but that only helps if you spot problems in time. This checklist takes about 20 minutes and covers everything that commonly goes wrong: battery, non-genuine parts, account locks and hardware."
      related={[
        { slugES: "es-fiable-back-market", title: "Is Back Market legit? How to claim if something goes wrong" },
        { slugES: "estados-back-market", title: "Back Market grades: what to expect from each one" },
        { slugES: "que-iphone-reacondicionado-comprar", title: "Which refurbished iPhone to buy in 2026" },
      ]}
    >
      <h2 className="text-2xl font-bold mt-8">Before you switch it on</h2>
      <Checklist steps={before} />

      <h2 className="text-2xl font-bold mt-8">If it's an iPhone</h2>
      <Checklist steps={iphone} />

      <h2 className="text-2xl font-bold mt-8">If it's an Android</h2>
      <Checklist steps={android} />

      <h2 className="text-2xl font-bold mt-8">On any phone</h2>
      <Checklist steps={all} />

      <h2 className="text-2xl font-bold mt-8">What to do if something fails</h2>
      <ol className="list-decimal pl-5 space-y-2">
        <li><strong>Don't open it or take it for repair yourself:</strong> you could void the warranty.</li>
        <li><strong>Document it:</strong> screenshots (battery, parts history) and a video of the fault.</li>
        <li><strong>Claim within 30 days</strong> from your account on the store. On Back Market, from the order via "Get help". We walk through it in <Link href={postHref(locale, "es-fiable-back-market")} className={linkCls}>Is Back Market legit?</Link>.</li>
        <li><strong>After 30 days</strong>, you're still covered by the warranty (12 months on Back Market UK) and your statutory rights, although the process tends to be slower.</li>
      </ol>

      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
        <h3 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">💡 Bonus tip</h3>
        <p className="text-sm">
          Keep your day-one screenshots of battery health and parts history. If you need to use the warranty months later, they prove the condition the phone arrived in. Haven't bought yet? On <strong>RefurbTrack</strong> you can see the price history of every model and set an alert to buy at the right moment.
        </p>
      </div>
    </BlogPostShell>
  )
}
