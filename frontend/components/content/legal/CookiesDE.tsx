// components/content/legal/CookiesDE.tsx
// Traducción al alemán de la página de Cookies.
// La sección de afiliación está redactada para que siga siendo cierta tanto
// sin programa de Awin en DE (enlaces directos) como cuando se apruebe.
import { getIntlLocale } from "@/lib/i18n";

export function CookiesDE({ locale }: { locale: string }) {
  return (
    <div className="space-y-6 text-sm md:text-base leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Cookie-Richtlinie</h1>
      <p className="text-muted-foreground text-sm">Zuletzt aktualisiert: {new Date().toLocaleDateString(getIntlLocale(locale))}</p>

      <p className="text-lg">
        Bei RefurbTrack verwenden wir Cookies und ähnliche Technologien, um dein Surferlebnis zu verbessern, den Traffic der Website zu analysieren und Inhalte anzupassen. Diese Richtlinie erklärt, was Cookies sind, wie wir sie verwenden und wie du sie steuern kannst.
      </p>

      <h3 className="text-xl font-bold mt-8">Was ist ein Cookie?</h3>
      <p>
        Cookies sind kleine Textdateien, die beim Besuch einer Website auf deinem Gerät (Computer, Tablet, Smartphone) gespeichert werden. Damit kann sich die Website deine Aktionen und Einstellungen eine Zeit lang merken, sodass du sie nicht bei jedem Besuch neu festlegen musst.
      </p>

      <h3 className="text-xl font-bold mt-8">Welche Arten von Cookies wir verwenden</h3>

      <div className="space-y-6 mt-4">
        <div className="border-l-4 border-blue-500 pl-4 bg-blue-50 dark:bg-blue-900/10 p-4">
          <h4 className="font-bold text-lg mb-2">🔧 Technische Cookies (unbedingt erforderlich)</h4>
          <p className="mb-2">Diese Cookies sind für die Grundfunktionen der Website unverzichtbar und können nicht deaktiviert werden.</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li><strong>Bevorzugtes Design:</strong> merkt sich, ob du den dunklen oder hellen Modus bevorzugst</li>
            <li><strong>Cookie-Einwilligung:</strong> speichert deine Auswahl im Cookie-Banner</li>
            <li><strong>Sitzung:</strong> hält deine Sitzung beim Surfen aktiv</li>
          </ul>
          <p className="text-xs mt-2 text-muted-foreground"><strong>Dauer:</strong> Sitzung oder bis zu 1 Jahr | <strong>Rechtsgrundlage:</strong> berechtigtes Interesse (Betrieb der Website)</p>
        </div>

        <div className="border-l-4 border-green-500 pl-4 bg-green-50 dark:bg-green-900/10 p-4">
          <h4 className="font-bold text-lg mb-2">📊 Analyse-Cookies</h4>
          <p className="mb-2">Sie helfen uns zu verstehen, wie Besucher die Website nutzen, indem sie Informationen anonym erfassen.</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li><strong>Google Analytics (_ga, _gid, _gat):</strong> Traffic-Analyse, meistbesuchte Seiten, Verweildauer, Absprungrate</li>
            <li><strong>Erfasste Daten:</strong> aufgerufene Seiten, Traffic-Quelle, Gerätetyp, Browser, aggregierte demografische Daten</li>
            <li><strong>Anonymisierte IP:</strong> Wir aktivieren die IP-Anonymisierung gemäß DSGVO</li>
          </ul>
          <p className="text-xs mt-2 text-muted-foreground"><strong>Dauer:</strong> bis zu 26 Monate | <strong>Rechtsgrundlage:</strong> Einwilligung des Nutzers</p>
        </div>

        <div className="border-l-4 border-emerald-500 pl-4 bg-emerald-50 dark:bg-emerald-900/10 p-4">
          <h4 className="font-bold text-lg mb-2">💰 Marketing- / Affiliate-Links und -Cookies</h4>
          <p className="mb-2"><strong>Affiliate-Links sind für unser Geschäftsmodell wichtig.</strong> Buttons, die zu einem Partnershop führen (z. B. „Bei Back Market ansehen“), können Affiliate-Links sein: Dann wirst du kurz über die Tracking-Domain unseres Affiliate-Netzwerks <strong>Awin</strong> (awin1.com) geleitet, bevor du im Shop ankommst. Gehört ein Shop noch nicht zu unserem Affiliate-Programm, führt der Link direkt zu seiner Produktseite.</p>
          <p className="mt-2 text-sm">
            <strong>Wer setzt die Cookies?</strong> RefurbTrack setzt auf seiner eigenen Domain keine Affiliate-Cookies. Wenn du auf einen Affiliate-Link klickst, kann Awin ein Cookie auf seiner Domain setzen und fügt der Shop-Adresse eine Klick-ID hinzu. Der Shop entscheidet dann je nach deiner Einwilligung in seinem eigenen Cookie-Banner, ob er diese ID speichert.
          </p>
          <p className="mt-2 text-sm">
            <strong>Welche Informationen enthalten sie?</strong> Nur eine Kennung, die zeigt, dass der Besucher von RefurbTrack kommt. <strong>Sie enthalten KEINE personenbezogenen Daten</strong> wie deinen Namen, deine E-Mail oder deine Adresse.
          </p>
          <p className="mt-2 text-sm">
            <strong>Wie funktionieren sie?</strong> Wenn du innerhalb der Gültigkeitsdauer (meist 30 Tage) etwas kaufst, zahlt uns der Verkäufer eine kleine Provision – ohne Mehrkosten für dich.
          </p>
          <p className="mt-2 text-sm">
            <strong>Was steuert deine Auswahl in unserem Cookie-Banner?</strong> Die Option „Marketing / Affiliate“ aktiviert oder deaktiviert das Awin-Skript auf den Seiten von RefurbTrack. <strong>Sie ändert die Links zu den Shops nicht</strong>. Wenn du nicht möchtest, dass dein Kauf RefurbTrack zugeordnet wird, kannst du die Cookies im Banner des Shops ablehnen oder den Shop direkt aufrufen, ohne unsere Links zu nutzen.
          </p>
          <p className="text-xs mt-2 text-muted-foreground"><strong>Dauer:</strong> 1 bis 90 Tage je nach Affiliate-Netzwerk | <strong>Rechtsgrundlage:</strong> Einwilligung + berechtigtes Interesse</p>
        </div>

        <div className="border-l-4 border-purple-500 pl-4 bg-purple-50 dark:bg-purple-900/10 p-4">
          <h4 className="font-bold text-lg mb-2">⚙️ Funktionale Cookies</h4>
          <p className="mb-2">Damit können wir uns deine Einstellungen merken und dir erweiterte Funktionen bieten.</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li><strong>Favoriten:</strong> die Produkte, die du als Favoriten markierst (lokaler Speicher)</li>
            <li><strong>Bevorzugte Filter:</strong> merkt sich deine Suchfilter (Marke, Zustand, Preisspanne)</li>
            <li><strong>Sprache:</strong> deine bevorzugte Sprache</li>
          </ul>
          <p className="text-xs mt-2 text-muted-foreground"><strong>Dauer:</strong> bis zu 1 Jahr | <strong>Rechtsgrundlage:</strong> Einwilligung (besseres Nutzungserlebnis)</p>
        </div>
      </div>

      <h3 className="text-xl font-bold mt-8">Cookies von Drittanbietern</h3>
      <p>
        Einige externe Dienste, die wir nutzen, können eigene Cookies setzen, wenn du mit ihnen interagierst:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Google Fonts:</strong> optimierte Schriftarten (kann den Cache nutzen)</li>
        <li><strong>Awin (awin1.com):</strong> unser Affiliate-Netzwerk. Wenn du auf einen Affiliate-Link klickst, kann Awin nach seiner eigenen Datenschutzerklärung Tracking-Cookies setzen</li>
        <li><strong>Websites der Verkäufer:</strong> Wenn du zu Back Market, Amazon usw. weitergeleitet wirst, setzen diese Websites nach ihren eigenen Richtlinien eigene Cookies</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">Warum brauchen wir Affiliate-Cookies?</h3>
      <div className="bg-muted p-6 rounded-lg border my-4">
        <p className="mb-2">
          RefurbTrack ist für Nutzer <strong>100 % kostenlos</strong>. Wir verlangen kein Abo, zeigen keine aufdringliche Fremdwerbung und verkaufen deine Daten nicht.
        </p>
        <p className="mb-2">
          Um die Infrastruktur (Server, Datenbanken, Preisverfolgung, Entwicklung) zu finanzieren und weiterhin einen guten Dienst zu bieten, sind wir auf Affiliate-Provisionen angewiesen, wenn wir Nutzer mit geprüften Verkäufern zusammenbringen.
        </p>
        <p className="font-semibold text-emerald-700 dark:text-emerald-300">
          ✅ Ohne Affiliate-Cookies → keine Zuordnung der Verkäufe → keine Provisionen → der Dienst wäre nicht tragfähig
        </p>
      </div>

      <h3 className="text-xl font-bold mt-8">Cookies verwalten und steuern</h3>
      <p>
        Du behältst die volle Kontrolle über Cookies. Du kannst sie auf verschiedene Weise verwalten:
      </p>

      <h4 className="font-bold text-lg mt-6">1. Das Cookie-Einstellungsfenster</h4>
      <p className="mb-2">
        Bei deinem ersten Besuch auf RefurbTrack kannst du in einem Banner:
      </p>
      <ul className="list-disc pl-5 space-y-1">
        <li>alle Cookies akzeptieren (empfohlen für das beste Erlebnis)</li>
        <li>nicht notwendige Cookies ablehnen (dann werden nur technische Cookies verwendet)</li>
        <li>deine Auswahl anpassen (wählen, welche Arten von Cookies du erlaubst)</li>
      </ul>
      <h4 className="font-bold text-lg mt-6">2. Browser-Einstellungen</h4>
      <p className="mb-2">
        Du kannst deinen Browser so einstellen, dass er Cookies blockiert oder dich vor dem Setzen warnt. Sieh in der Anleitung deines Browsers nach:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Chrome:</strong> Einstellungen → Datenschutz und Sicherheit → Drittanbieter-Cookies</li>
        <li><strong>Firefox:</strong> Einstellungen → Datenschutz &amp; Sicherheit → Cookies und Website-Daten</li>
        <li><strong>Safari:</strong> Einstellungen → Datenschutz → Websitedaten verwalten</li>
        <li><strong>Edge:</strong> Einstellungen → Datenschutz, Suche und Dienste → Cookies</li>
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">
        ⚠️ <strong>Hinweis:</strong> Wenn du notwendige Cookies blockierst, kann die Website eingeschränkt funktionieren (z. B. wird dein bevorzugtes Design nicht gespeichert).
      </p>

      <h4 className="font-bold text-lg mt-6">3. Privates Surfen</h4>
      <p>
        Im privaten Modus werden Cookies beim Schließen des Fensters automatisch gelöscht. Während der Sitzung funktionieren Cookies aber normal.
      </p>

      <h4 className="font-bold text-lg mt-6">4. Blocker-Erweiterungen</h4>
      <p>
        Du kannst Erweiterungen wie <strong>uBlock Origin</strong>, <strong>Privacy Badger</strong> oder <strong>Ghostery</strong> für eine feinere Kontrolle nutzen. Sie können aber verhindern, dass Affiliate-Links funktionieren.
      </p>

      <h3 className="text-xl font-bold mt-8">Was passiert, wenn du Cookies ablehnst?</h3>
      <div className="grid md:grid-cols-2 gap-4 my-4">
        <div className="border rounded-lg p-4">
          <h5 className="font-bold text-green-600 dark:text-green-400 mb-2">✅ Du kannst weiterhin:</h5>
          <ul className="text-sm space-y-1">
            <li>• RefurbTrack nutzen</li>
            <li>• Produkte und Preise sehen</li>
            <li>• Diagramme zum Preisverlauf ansehen</li>
            <li>• zu externen Shops weitergeleitet werden</li>
          </ul>
        </div>
        <div className="border rounded-lg p-4">
          <h5 className="font-bold text-red-600 dark:text-red-400 mb-2">❌ Wir können dann nicht:</h5>
          <ul className="text-sm space-y-1">
            <li>• dein bevorzugtes Design speichern</li>
            <li>• deine Favoriten über Sitzungen hinweg behalten</li>
            <li>• erkennen, welche Produkte dich am meisten interessieren</li>
            <li>• eine Provision für deine Käufe erhalten</li>
          </ul>
        </div>
      </div>

      <h3 className="text-xl font-bold mt-8">Cookies auf Mobilgeräten</h3>
      <p>
        Wenn du RefurbTrack auf einem Smartphone oder Tablet nutzt, funktionieren Cookies genauso. Du kannst sie hier verwalten:
      </p>
      <ul className="list-disc pl-5 space-y-1 my-4">
        <li><strong>Safari (iOS):</strong> Einstellungen → Safari → Alle Cookies blockieren</li>
        <li><strong>Chrome (Android):</strong> Chrome → Einstellungen → Website-Einstellungen → Cookies</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">Aktualisierungen dieser Richtlinie</h3>
      <p>
        Wir können diese Cookie-Richtlinie aktualisieren, um technische oder rechtliche Änderungen oder Verbesserungen des Dienstes abzubilden. Über wesentliche Änderungen informieren wir dich durch:
      </p>
      <ul className="list-disc pl-5 space-y-1 my-4">
        <li>einen gut sichtbaren Hinweis auf der Website</li>
        <li>eine E-Mail (wenn du Preisalarme abonniert hast)</li>
        <li>die Aktualisierung des Datums auf dieser Seite</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">Weitere Informationen</h3>
      <p>
        Bei Fragen zu unserer Cookie-Richtlinie kannst du uns kontaktieren:
      </p>
      <ul className="list-none space-y-2 my-4">
        <li><strong>Kontaktformular:</strong> <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">kontaktiere uns hier</a></li>
        <li><strong>Siehe auch:</strong> <a href={`/${locale}/privacy`} className="text-emerald-600 hover:underline">Datenschutzerklärung</a></li>
      </ul>

      <h3 className="text-xl font-bold mt-8">Nützliche externe Quellen</h3>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><a href="https://www.bfdi.bund.de" target="_blank" rel="noopener" className="text-emerald-600 hover:underline">BfDI - Die Bundesbeauftragte für den Datenschutz und die Informationsfreiheit</a></li>
        <li><a href="https://www.allaboutcookies.org/" target="_blank" rel="noopener" className="text-emerald-600 hover:underline">All About Cookies - Ausführliche Informationen zu Cookies (auf Englisch)</a></li>
      </ul>

      <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 p-6 rounded-lg mt-8">
        <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">💚 Unser Versprechen zur Transparenz</h4>
        <p className="text-sm text-emerald-700 dark:text-emerald-300">
          Wir glauben an ein transparentes Web, das die Privatsphäre respektiert. Wir verkaufen niemals Nutzerdaten, verwenden keine invasiven Tracking-Cookies und geben ohne deine ausdrückliche Einwilligung keine personenbezogenen Daten an Dritte weiter. Fragen? Schreib uns!
        </p>
      </div>
    </div>
  )
}
