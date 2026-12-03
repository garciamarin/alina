import type { Metadata } from "next";
import "../globalStyles.css";
import { bahnSchrift, urbanist } from "@/lib/fonts";
import { I18nProvider } from "../i18n";
import { getSupportedLocale, type SupportedLocale } from "@/lib/i18n";

const metadataBaseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.alina-salzer.de"

export const metadata: Metadata = {
  metadataBase: new URL(metadataBaseUrl),
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  const locale = getSupportedLocale(params.locale) as SupportedLocale
  return (
    <html lang={locale} className="text-justify scroll-smooth">
      <body className={`${urbanist.variable} ${bahnSchrift.variable} font-sans bg-[#edebec]`}>
        <I18nProvider initialLocale={locale}>
          {children}
        </I18nProvider>
      </body>
    </html>
  )
}
