// components/content/legal/TermsDE.tsx
// Traducción al alemán de la página de Términos (pendiente de revisión del usuario).
// Ley aplicable: la española (como en TermsES), sin perjuicio de las normas
// imperativas de protección del consumidor de su país de residencia.
import { getIntlLocale } from "@/lib/i18n";

export function TermsDE({ locale }: { locale: string }) {
  return (
    <div className="space-y-6 text-sm md:text-base leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Nutzungsbedingungen</h1>
      <p className="text-muted-foreground text-sm">Zuletzt aktualisiert: {new Date().toLocaleDateString(getIntlLocale(locale))}</p>

      <div className="bg-yellow-50 dark:bg-yellow-900/10 border-l-4 border-yellow-500 p-4 my-6">
        <p className="font-bold text-yellow-800 dark:text-yellow-200">Wichtiger Hinweis</p>
        <p className="text-sm text-yellow-700 dark:text-yellow-300">
            RefurbTrack ist ein Informations- und Vergleichsdienst. <strong>Wir verkaufen</strong> die gezeigten Produkte <strong>nicht</strong>. Jeder Kauf kommt ausschließlich zwischen dem Nutzer und dem Verkäufer auf der Zielplattform zustande.
        </p>
      </div>

      <h3 className="text-xl font-bold mt-8">1. Annahme der Bedingungen</h3>
      <p>
        Mit dem Zugriff auf RefurbTrack und seiner Nutzung (im Folgenden „der Dienst“) erklärst du dich mit diesen Nutzungsbedingungen sowie allen geltenden Gesetzen und Vorschriften einverstanden und bist für die Einhaltung der geltenden lokalen Gesetze verantwortlich. Wenn du mit einer dieser Bedingungen nicht einverstanden bist, darfst du diese Website weder nutzen noch aufrufen.
      </p>

      <h3 className="text-xl font-bold mt-8">2. Art des Dienstes</h3>
      <p>
        RefurbTrack ist eine Informationsplattform, die Folgendes bietet:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>Preisvergleich erneuerter Elektronikprodukte mehrerer Verkäufer</li>
        <li>Preisverlauf und Preisalarme bei sinkenden Preisen</li>
        <li>Informationen zu den Zuständen erneuerter Geräte (Hervorragend, Sehr gut, Gut ...)</li>
        <li>Direkte Links zu geprüften Shops, in denen du deinen Kauf abschließt</li>
      </ul>
      <p className="mt-4">
        Die angezeigten Informationen (Preis, Zustand) werden regelmäßig aktualisiert, können aber wegen technischer Verzögerungen oder plötzlicher Bestandsänderungen von den Echtzeit-Informationen auf der Website des Verkäufers abweichen.
      </p>

      <h3 className="text-xl font-bold mt-8">3. Verhältnis zu externen Verkäufern</h3>
      <p>
        <strong>RefurbTrack ist KEIN Onlineshop.</strong> Wir haben kein Lager, wickeln keine Zahlungen ab, kümmern uns nicht um den Versand und geben keine Garantie auf die Produkte.
      </p>
      <p className="mt-4">
        Wenn du auf „Angebot ansehen“ oder einen ähnlichen Link klickst:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>wirst du auf die Website des externen Verkäufers weitergeleitet (z. B. Back Market, Amazon Renewed usw.)</li>
        <li>liegen Kauf, Rückgabe, Garantie und Kundendienst allein in der Verantwortung des Verkäufers</li>
        <li>kann RefurbTrack eine Affiliate-Provision erhalten, wenn du etwas kaufst, ohne Mehrkosten für dich</li>
        <li>empfehlen wir dir, vor dem Kauf die AGB und die Datenschutzerklärung des Verkäufers zu lesen</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">4. Richtigkeit der Informationen</h3>
      <p>
        Auch wenn wir moderne Technik einsetzen und uns um korrekte Daten bemühen, <strong>übernehmen wir keine Gewähr</strong> dafür, dass alle Beschreibungen, Preise, Verfügbarkeiten, Bilder oder technischen Daten fehlerfrei und vollständig aktuell sind.
      </p>
      <p className="mt-4">
        <strong>Maßgeblich ist immer der Endpreis, der beim Bezahlen auf der Website des Verkäufers angezeigt wird.</strong> Für Preisabweichungen, Bestandsänderungen oder Tippfehler übernehmen wir, soweit gesetzlich zulässig, keine Haftung.
      </p>

      <h3 className="text-xl font-bold mt-8">5. Zulässige Nutzung des Dienstes</h3>
      <p>Wenn du RefurbTrack nutzt, verpflichtest du dich:</p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>nicht zu versuchen,</strong> die Sicherheit oder Integrität unserer Systeme zu beeinträchtigen</li>
        <li>unsere Daten <strong>nicht zu verwenden,</strong> um konkurrierende Dienste oder kommerzielle Datenbanken aufzubauen</li>
        <li>Affiliate-Links <strong>nicht zu manipulieren,</strong> weder zu deinem Vorteil noch zu dem Dritter</li>
        <li>den Dienst <strong>nur privat und nicht kommerziell zu nutzen,</strong> sofern nichts anderes vereinbart ist</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">6. Geistiges Eigentum</h3>
      <p>
        Die eigenen Inhalte von RefurbTrack (Design, Code, Analysen, Preisdiagramme, Datenstruktur) sind urheberrechtlich geschützt und gehören RefurbTrack oder seinen Lizenzgebern.
      </p>
      <p className="mt-4">
        Marken Dritter (Apple®, Samsung®, Back Market® usw.) gehören ihren jeweiligen Inhabern. Sie werden hier nur zur Information und zur Kennzeichnung der Produkte verwendet, im Rahmen einer zulässigen beschreibenden Nutzung oder von Affiliate-Vereinbarungen. Sie bedeuten keine offizielle Unterstützung oder Partnerschaft.
      </p>
      <p className="mt-4">
        Produktbilder können den Herstellern oder Verkäufern gehören und dienen nur der Information.
      </p>

      <h3 className="text-xl font-bold mt-8">7. Affiliate-Programm und Transparenz</h3>
      <p>
        RefurbTrack KANN an Affiliate-Programmen mit Plattformen wie diesen teilnehmen:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>Back Market</li>
        <li>Amazon PartnerNet</li>
        <li>Weitere Affiliate-Netzwerke je nach regionaler Verfügbarkeit</li>
      </ul>
      <p className="mt-4">
        Das heißt, wir können eine kleine Provision erhalten, wenn du über unsere Links kaufst, ohne Mehrkosten für dich. Damit bleibt der Dienst kostenlos und frei von aufdringlicher Werbung.
      </p>
      <p className="mt-4">
        <strong>Neutralitätsversprechen:</strong> Unsere Rankings und Empfehlungen beruhen auf objektiven Daten (Preis, Zustand, Verlauf) und werden nicht von Affiliate-Provisionen beeinflusst.
      </p>

      <h3 className="text-xl font-bold mt-8">8. Haftungsbeschränkung</h3>
      <p>
        Soweit nach geltendem Recht zulässig (die Haftung für Vorsatz und grobe Fahrlässigkeit sowie für Schäden an Leben, Körper oder Gesundheit bleibt unberührt):
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>wird RefurbTrack „wie besehen“ und „nach Verfügbarkeit“ bereitgestellt, ohne Gewähr jeglicher Art</li>
        <li>garantieren wir nicht, dass der Dienst unterbrechungsfrei, sicher oder fehlerfrei ist</li>
        <li>haften wir nicht für direkte, indirekte, Neben- oder Folgeschäden, die aus der Nutzung oder Nichtnutzbarkeit des Dienstes entstehen</li>
        <li>übernehmen wir keine Verantwortung für Qualität, Echtheit, Sicherheit oder Rechtmäßigkeit der bei externen Verkäufern gekauften Produkte</li>
        <li>sind wir nicht verantwortlich für Streitigkeiten zwischen Nutzern und Verkäufern (verlorene Pakete, defekte Produkte, Rücksendungen usw.)</li>
      </ul>
      <p className="mt-4">
        Bei Problemen mit einem gekauften Produkt wende dich bitte direkt an den Verkäufer, bei dem du gekauft hast.
      </p>

      <h3 className="text-xl font-bold mt-8">9. Garantie und Rückgabe</h3>
      <p>
        Da RefurbTrack keine Produkte verkauft, geben wir keine eigene Garantie. Die erneuerten Produkte auf unserer Website stammen aber von Verkäufern, die in der Regel Folgendes bieten:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li><strong>Garantie:</strong> 12 Monate bei Back Market</li>
        <li><strong>Rückgabe:</strong> in der Regel 30 Tage</li>
        <li><strong>Professionelle Prüfung:</strong> Aufbereitung durch qualifizierte Techniker</li>
      </ul>
      <p className="mt-4">
        <strong>Wichtig:</strong> Diese Bedingungen können je nach Verkäufer und Land abweichen. Prüfe vor dem Kauf immer die genauen Bedingungen auf der Seite des Verkäufers.
      </p>

      <h3 className="text-xl font-bold mt-8">10. Links zu Websites Dritter</h3>
      <p>
        Unser Dienst enthält Links zu Websites Dritter, die wir nicht betreiben. Wir haben keinen Einfluss auf deren Inhalte, Datenschutzerklärungen oder Praktiken. Mit dem Klick auf einen externen Link erkennst du an, dass RefurbTrack für diese Websites nicht verantwortlich ist.
      </p>

      <h3 className="text-xl font-bold mt-8">11. Sperrung und Beendigung</h3>
      <p>
        Wir behalten uns das Recht vor:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>deinen Zugang zum Dienst bei Verstößen gegen diese Bedingungen zu sperren oder zu entfernen</li>
        <li>den Dienst ganz oder teilweise ohne Vorankündigung zu ändern oder einzustellen</li>
        <li>Inhalte oder Nutzerdaten zu entfernen, die gegen diese Bedingungen verstoßen</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">12. Änderung der Bedingungen</h3>
      <p>
        Wir können diese Bedingungen jederzeit ändern. Über wesentliche Änderungen informieren wir durch:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>einen gut sichtbaren Hinweis auf der Startseite</li>
        <li>eine E-Mail an registrierte Nutzer (falls zutreffend)</li>
        <li>die Aktualisierung des Datums „Zuletzt aktualisiert“ auf dieser Seite</li>
      </ul>
      <p className="mt-4">
        Wenn du den Dienst nach Veröffentlichung der Änderungen weiter nutzt, akzeptierst du die geänderten Bedingungen.
      </p>

      <h3 className="text-xl font-bold mt-8">13. Freistellung</h3>
      <p>
        Du stellst RefurbTrack, seine verbundenen Unternehmen, Geschäftsführer, Mitarbeiter und Beauftragten von allen Ansprüchen, Schäden, Verpflichtungen, Verlusten, Kosten oder Ausgaben (einschließlich Anwaltskosten) frei, die schuldhaft verursacht werden durch:
      </p>
      <ul className="list-disc pl-5 space-y-2 my-4">
        <li>deine Nutzung des Dienstes</li>
        <li>deinen Verstoß gegen diese Bedingungen</li>
        <li>deine Verletzung von Rechten Dritter</li>
      </ul>

      <h3 className="text-xl font-bold mt-8">14. Anwendbares Recht und Gerichtsstand</h3>
      <p>
        Diese Bedingungen unterliegen spanischem Recht und werden danach ausgelegt, unbeschadet der zwingenden Verbraucherschutzvorschriften des Landes, in dem du deinen gewöhnlichen Aufenthalt hast.
      </p>

      <h3 className="text-xl font-bold mt-8">15. Salvatorische Klausel</h3>
      <p>
        Sollte eine Bestimmung dieser Bedingungen unwirksam oder undurchsetzbar sein, wird sie im erforderlichen Mindestmaß gestrichen oder eingeschränkt; die übrigen Bestimmungen bleiben voll wirksam.
      </p>

      <h3 className="text-xl font-bold mt-8">16. Kontakt</h3>
      <p>
        Bei Fragen zu diesen Nutzungsbedingungen kannst du uns kontaktieren:
      </p>
      <ul className="list-none space-y-2 my-4">
        <li><strong>Kontaktformular:</strong> <a href={`/${locale}/contact`} className="text-emerald-600 hover:underline">kontaktiere uns hier</a></li>
      </ul>
    </div>
  )
}
