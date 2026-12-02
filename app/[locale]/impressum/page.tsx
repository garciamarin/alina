import type { Metadata } from "next"
import LegalPage from "@/components/LegalPage"
import { getLegalLabels, LOCALES } from "@/lib/legal"

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const { impressum } = getLegalLabels(params.locale)
  return {
    title: `${impressum} – ALINA SALZER`,
    description: "Impressum von Alina Salzer, Dolmetscherin und Übersetzerin in Leipzig",
    robots: { index: false, follow: true },
  }
}

export default function Impressum({ params }: { params: { locale: string } }) {
  const { impressum } = getLegalLabels(params.locale)

  return (
    <LegalPage locale={params.locale} title={impressum}>
      <h2>Angaben gemäß § 5 DDG</h2>
      <address>
        Alina Salzer
        <br />
        Freiberufliche Dolmetscherin und Übersetzerin
        <br />
        Braustraße 11
        <br />
        04107 Leipzig
      </address>

      <h2>Kontakt</h2>
      <p>
        Telefon: <a href="tel:+4917660416048">0176 60416048</a>
        <br />
        E-Mail: <a href="mailto:alina.salzer@gmx.net">alina.salzer@gmx.net</a>
      </p>

      <h2>Berufsbezeichnung</h2>
      <p>
        Allgemein beeidigte Dolmetscherin und Übersetzerin für die spanische und englische
        Sprache. Die Berufsbezeichnung wurde in der Bundesrepublik Deutschland verliehen.
      </p>

      <h2>Zuständige Stelle für die Beeidigung</h2>
      <p>
        Präsidentin bzw. Präsident des Oberlandesgerichts Dresden
        <br />
        Schloßplatz 1, 01067 Dresden
        <br />
        <a href="https://www.justiz.sachsen.de/olg/" target="_blank" rel="noopener noreferrer">
          www.justiz.sachsen.de/olg
        </a>
      </p>

      <h2>Berufsrechtliche Regelungen</h2>
      <ul>
        <li>Gerichtsdolmetschergesetz (GDolmG)</li>
        <li>Sächsisches Dolmetschergesetz (SächsDolmG)</li>
        <li>Justizvergütungs- und -entschädigungsgesetz (JVEG)</li>
      </ul>
      <p>
        Die Regelungen sind einsehbar unter{" "}
        <a href="https://www.gesetze-im-internet.de" target="_blank" rel="noopener noreferrer">
          www.gesetze-im-internet.de
        </a>{" "}
        sowie{" "}
        <a href="https://www.revosax.sachsen.de" target="_blank" rel="noopener noreferrer">
          www.revosax.sachsen.de
        </a>
        .
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen
        Einfluss habe. Für diese fremden Inhalte kann ich keine Gewähr übernehmen. Verantwortlich
        ist stets der jeweilige Anbieter oder Betreiber der verlinkten Seiten.
      </p>

      <h2>Urheberrecht</h2>
      <p>
        Texte, Grafiken, Illustrationen und Audioaufnahmen dieser Website unterliegen dem
        deutschen Urheberrecht. Eine Vervielfältigung oder Verwendung bedarf meiner vorherigen
        schriftlichen Zustimmung.
      </p>
    </LegalPage>
  )
}
