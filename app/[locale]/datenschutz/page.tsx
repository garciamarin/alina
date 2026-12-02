import type { Metadata } from "next"
import LegalPage from "@/components/LegalPage"
import { getLegalLabels, LOCALES } from "@/lib/legal"

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const { privacy } = getLegalLabels(params.locale)
  return {
    title: `${privacy} – ALINA SALZER`,
    description: "Datenschutzerklärung der Website von Alina Salzer",
    robots: { index: false, follow: true },
  }
}

export default function Datenschutz({ params }: { params: { locale: string } }) {
  const { privacy } = getLegalLabels(params.locale)

  return (
    <LegalPage locale={params.locale} title={privacy}>
      <p>
        Der Schutz deiner Daten ist mir wichtig. Diese Website kommt ohne Cookies, Tracking und
        Analyse-Tools aus. Hier erkläre ich, welche Daten dennoch anfallen und wie ich damit
        umgehe.
      </p>

      <h2>1. Verantwortliche</h2>
      <address>
        Alina Salzer
        <br />
        Braustraße 11, 04107 Leipzig
        <br />
        E-Mail: <a href="mailto:alina.salzer@gmx.net">alina.salzer@gmx.net</a>
        <br />
        Telefon: <a href="tel:+4917660416048">0176 60416048</a>
      </address>

      <h2>2. Hosting und Server-Logfiles</h2>
      <p>
        Die Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA,
        gehostet. Beim Aufruf der Seite verarbeitet der Server automatisch technisch notwendige
        Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer-URL, Browser und
        Betriebssystem sowie den Status der Anfrage. Diese Daten werden nur zur Auslieferung,
        Stabilität und Sicherheit der Website verarbeitet und nicht mit anderen Daten
        zusammengeführt.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren
        und zuverlässigen Betrieb der Website). Mit Vercel besteht ein Vertrag zur
        Auftragsverarbeitung. Die Datenübermittlung in die USA stützt sich auf geeignete
        Garantien nach Art. 44 ff. DSGVO (EU-US Data Privacy Framework bzw.
        Standardvertragsklauseln).
      </p>

      <h2>3. Inhalte und Medien über DatoCMS</h2>
      <p>
        Texte, Bilder, Grafiken und Audio-Sprechproben dieser Website werden über das
        Content-Management-System DatoCMS (Dato srl, Italien) verwaltet und ausgeliefert. Beim
        Laden von Medien, die direkt von den Servern von DatoCMS abgerufen werden, wird deine
        IP-Adresse an DatoCMS übermittelt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
        (berechtigtes Interesse an einer schnellen und einheitlichen Darstellung der Website).
      </p>

      <h2>4. Schriftarten</h2>
      <p>
        Die verwendeten Schriftarten sind lokal in die Website eingebunden. Es wird keine
        Verbindung zu Servern von Google oder anderen Schriftanbietern aufgebaut.
      </p>

      <h2>5. Kontaktaufnahme</h2>
      <p>
        Die Website hat kein Kontaktformular. Wenn du mir per E-Mail oder Telefon schreibst,
        verarbeite ich die von dir mitgeteilten Daten (z. B. Name, Kontaktdaten, Inhalt deiner
        Anfrage) ausschließlich, um deine Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs.
        1 lit. b DSGVO, sofern deine Anfrage mit einem Vertrag zusammenhängt oder zur
        Durchführung vorvertraglicher Maßnahmen erforderlich ist, sonst Art. 6 Abs. 1 lit. f
        DSGVO. Die Daten werden gelöscht, sobald sie nicht mehr erforderlich sind und keine
        gesetzlichen Aufbewahrungspflichten entgegenstehen. Bitte beachte, dass E-Mails
        unverschlüsselt übertragen werden und nicht vor dem Zugriff Dritter geschützt sind.
      </p>

      <h2>6. Cookies und lokale Speicherung</h2>
      <p>
        Diese Website setzt keine Cookies und speichert keine Informationen in deinem Browser.
        Es kommen keine Analyse-, Tracking- oder Werbedienste zum Einsatz, daher ist kein
        Cookie-Banner nötig.
      </p>

      <h2>7. Deine Rechte</h2>
      <p>
        Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art.
        17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und
        Widerspruch gegen die Verarbeitung (Art. 21). Wende dich dafür einfach an die oben
        genannte Adresse.
      </p>
      <p>
        Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel
        bei der für mich zuständigen Behörde: Sächsische Datenschutz- und
        Transparenzbeauftragte, Devrientstraße 5, 01067 Dresden,{" "}
        <a href="https://www.datenschutz.sachsen.de" target="_blank" rel="noopener noreferrer">
          www.datenschutz.sachsen.de
        </a>
        .
      </p>

      <h2>8. Verschlüsselung</h2>
      <p>
        Diese Website nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Du
        erkennst sie an „https://“ und dem Schloss-Symbol in der Adresszeile deines Browsers.
      </p>

      <p className="mt-6 font-mono text-sm opacity-70">Stand: Dezember 2026</p>
    </LegalPage>
  )
}
