import { getSupportedLocale, type SupportedLocale } from "@/lib/i18n"
import de from "@/app/locales/de.json"
import en from "@/app/locales/en.json"
import es from "@/app/locales/es.json"
import pt from "@/app/locales/pt.json"

const messages = { de, en, es, pt }

export const LEGAL_PAGES = ["impressum", "datenschutz"] as const
export type LegalPage = (typeof LEGAL_PAGES)[number]

export function getLegalLabels(input?: string | null) {
  const locale: SupportedLocale = getSupportedLocale(input)
  return { locale, ...messages[locale].legal }
}

export const LOCALES: SupportedLocale[] = ["de", "en", "es", "pt"]
