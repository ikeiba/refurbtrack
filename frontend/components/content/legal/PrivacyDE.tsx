// components/content/legal/PrivacyDE.tsx
// Traducción al alemán de la página de Privacidad.
// Autoridad de control: PENDIENTE de decisión del usuario. Texto provisional
// según el art. 77 RGPD (autoridad del Land de residencia, lista en la BfDI).
// Edad mínima 16 años (Alemania, art. 8 RGPD sin rebaja nacional).
import { getIntlLocale } from "@/lib/i18n";

export function PrivacyDE({ locale }: { locale: string }) {
  return (
    <div className="space-y-6 text-sm md:text-base leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Datenschutzerklärung</h1>
      <p className="text-muted-foreground text-sm">Zuletzt aktualisiert: {new Date().toLocaleDateString(getIntlLocale(locale))}</p>

      <div className="bg-blue-50 dark:bg-blue-900/10 border-l-4 border-blue-500 p-4 my-6">
        <p className="font-semibold text-blue-800 dark:text-blue-200">Unser Versprechen zur Transparenz</p>
        <p className="text-sm text-blue-700 dark:text-blue-300">
          Bei RefurbTrack nehmen wir den Schutz deiner personenbezogenen Daten ernst und halten uns vollständig an die Datenschutz-Grundverordnung (DSGVO) der Europäischen Union.
        </p>
      </div>

      <h3 className="text-xl font-bold mt-8">1. Verantwortlicher</h3>
      <p>
        Du kannst uns <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">hier</a> kontaktieren, um deine Rechte auszuüben oder Fragen zur Verarbeitung deiner Daten zu stellen.
      </p>

      <h3 className="text-xl font-bold mt-8">2. Welche Daten wir erheben</h3>
      <p>
        RefurbTrack ist ein Preisvergleich, kein Shop. <strong>Wir wickeln keine Zahlungen ab und kümmern uns nicht um den Versand.</strong> Deshalb speichern wir weder Bankdaten noch Lieferadressen.
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Nutzungsdaten:</strong> IP-Adresse, Browsertyp, Betriebssystem und besuchte Seiten (über Google Analytics), um das Nutzungserlebnis und unsere Dienste zu verbessern.</li>
        <li><strong>E-Mail (freiwillig):</strong> nur wenn du dich ausdrücklich für unsere Preisalarme oder unseren Newsletter anmeldest. Du kannst dich jederzeit abmelden.</li>
        <li><strong>Einstellungen:</strong> Design (dunkler/heller Modus), Lieblingsprodukte und Filter, gespeichert im lokalen Speicher deines Browsers.</li>
        <li><strong>Cookies und Tracker:</strong> Details findest du in unserer <a href={`/${locale}/cookies`} className="text-emerald-600 hover:underline">Cookie-Richtlinie</a>.</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">3. Zwecke der Verarbeitung</h3>
      <p>Wir verwenden deine Daten, um:</p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>unseren Preisvergleich bereitzustellen und zu verbessern</li>
        <li>Nutzungstrends und aggregiertes Verhalten zu analysieren (ohne Nutzer zu identifizieren)</li>
        <li>Preisalarme und Mitteilungen zu senden (nur mit deiner ausdrücklichen Einwilligung)</li>
        <li>gesetzliche Pflichten zu erfüllen und Betrug vorzubeugen</li>
        <li>die Affiliate-Programme mit Partner-Verkaufsplattformen abzuwickeln</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">4. Rechtsgrundlagen der Verarbeitung</h3>
      <p>
        Die Verarbeitung deiner Daten beruht auf:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Einwilligung:</strong> für Newsletter und persönliche Preisalarme</li>
        <li><strong>Berechtigtem Interesse:</strong> für Statistiken und die Verbesserung des Dienstes</li>
        <li><strong>Vertragserfüllung:</strong> um die angefragten Dienste bereitzustellen</li>
        <li><strong>Rechtlicher Verpflichtung:</strong> zur Einhaltung steuer- und handelsrechtlicher Vorschriften</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">5. Affiliate-Links und Websites Dritter</h3>
      <p>
        Unsere Website enthält Links zu Websites Dritter. Wenn du auf ein Angebot klickst und weitergeleitet wirst, kann die Zielseite nach ihrer eigenen Datenschutzerklärung eigene Daten erheben. <strong>RefurbTrack ist nicht für die Datenschutzpraktiken dieser Websites verantwortlich.</strong>
      </p>
      <p className="mt-4">
        Wir nehmen über das Netzwerk <strong>Awin</strong> an Affiliate-Programmen teil. Affiliate-Links laufen über die Tracking-Domain von Awin, die Tracking-Codes und Cookies verwendet, um Verkäufe unserer Website zuzuordnen; so können wir eine Provision erhalten, ohne dass dir Mehrkosten entstehen. Mit dem Klick übermitteln wir eine interne Referenznummer ohne personenbezogene Daten, um unsere Statistiken mit den Provisionen abzugleichen. Gehört ein Shop nicht zu unserem Affiliate-Programm, führt der Link direkt zu seiner Seite, ohne über Awin zu laufen. Mehr dazu in unserer Cookie-Richtlinie.
      </p>

      <h3 className="text-xl font-bold mt-8">6. Weitergabe an Dritte</h3>
      <p>
        Wir verkaufen oder vermieten deine personenbezogenen Daten nicht. Wir geben sie nur weiter an:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Unsere Dienstleister:</strong> Google Analytics (Reichweitenanalyse), Mailjet (E-Mails), im Rahmen von Vertraulichkeitsvereinbarungen</li>
        <li><strong>Affiliate-Netzwerke:</strong> nur anonyme Informationen zu Klicks und Conversions zur Berechnung der Provisionen</li>
        <li><strong>Zuständige Behörden:</strong> wenn das Gesetz es verlangt</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">7. Speicherdauer</h3>
      <p>
        Wir speichern deine personenbezogenen Daten nur, solange du unseren Dienst aktiv nutzt oder solange es zur Erfüllung gesetzlicher Pflichten nötig ist:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Nutzungsdaten:</strong> bis zu 26 Monate (Vorgabe von Google Analytics)</li>
        <li><strong>E-Mail-Abonnements:</strong> bis zu deiner Abmeldung</li>
        <li><strong>Kontaktanfragen:</strong> bis zu 2 Jahre nach dem letzten Austausch</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">8. Deine Rechte nach der DSGVO</h3>
      <p>Du hast das Recht auf:</p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Auskunft:</strong> zu erfahren, welche Daten wir über dich gespeichert haben</li>
        <li><strong>Berichtigung:</strong> unrichtige oder unvollständige Daten korrigieren zu lassen</li>
        <li><strong>Löschung:</strong> die Löschung deiner Daten zu verlangen („Recht auf Vergessenwerden“)</li>
        <li><strong>Widerspruch:</strong> der Verarbeitung deiner Daten für bestimmte Zwecke zu widersprechen</li>
        <li><strong>Datenübertragbarkeit:</strong> deine Daten in einem strukturierten, maschinenlesbaren Format zu erhalten</li>
        <li><strong>Einschränkung:</strong> die Verarbeitung unter bestimmten Umständen einschränken zu lassen</li>
        <li><strong>Widerruf der Einwilligung:</strong> deine Einwilligung jederzeit zu widerrufen</li>
      </ul>
      <p className="mt-4">
        Um diese Rechte auszuüben, kontaktiere uns <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">hier</a>. Wir antworten innerhalb von höchstens 30 Tagen.
      </p>

      <h3 className="text-xl font-bold mt-8">9. Datensicherheit</h3>
      <p>
        Wir setzen angemessene technische und organisatorische Maßnahmen ein, um deine Daten vor unbefugtem Zugriff, Änderung, Offenlegung oder Zerstörung zu schützen, insbesondere:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>SSL/TLS-Verschlüsselung der gesamten Kommunikation</li>
        <li>Zugriff auf personenbezogene Daten nur für befugte Personen</li>
        <li>Regelmäßige Backups und Wiederherstellungsverfahren</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">10. Internationale Datenübermittlungen</h3>
      <p>
        Einige unserer Dienstleister (z. B. Google) können Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten. In diesem Fall sorgen wir für geeignete Garantien, etwa die von der Europäischen Kommission genehmigten Standardvertragsklauseln.
      </p>

      <h3 className="text-xl font-bold mt-8">11. Minderjährige</h3>
      <p>
        RefurbTrack richtet sich nicht an Personen unter 16 Jahren. Wir erheben wissentlich keine Daten von Minderjährigen. Wenn du Elternteil oder Erziehungsberechtigter bist und feststellst, dass dein Kind uns personenbezogene Daten übermittelt hat, kontaktiere uns, damit wir sie löschen.
      </p>

      <h3 className="text-xl font-bold mt-8">12. Änderungen dieser Datenschutzerklärung</h3>
      <p>
        Wir können diese Datenschutzerklärung von Zeit zu Zeit aktualisieren. Über wesentliche Änderungen informieren wir dich durch einen gut sichtbaren Hinweis auf der Website oder per E-Mail (wenn du abonniert hast). Wenn du die Website nach diesen Änderungen weiter nutzt, akzeptierst du die aktualisierte Fassung.
      </p>

      <h3 className="text-xl font-bold mt-8">13. Kontakt und Beschwerden</h3>
      <p>
        Bei Fragen zur Verarbeitung deiner Daten oder für eine Beschwerde:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Kontaktformular:</strong> <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">kontaktiere uns hier</a></li>
        <li><strong>Aufsichtsbehörde:</strong> Du hast das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, insbesondere in dem Mitgliedstaat deines gewöhnlichen Aufenthalts. In Deutschland ist das die Datenschutzbehörde deines Bundeslandes; eine Übersicht mit Anschriften findest du bei der Bundesbeauftragten für den Datenschutz und die Informationsfreiheit (BfDI) auf <a href="https://www.bfdi.bund.de/DE/Service/Anschriften/Laender/Laender-node.html" target="_blank" rel="noopener" className="text-emerald-600 hover:underline">bfdi.bund.de</a></li>
      </ul>

    </div>
  )
}
