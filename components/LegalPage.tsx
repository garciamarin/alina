import Link from "next/link"
import LanguageSwitcher from "./LanguageSwitcher"
import { getLegalLabels } from "@/lib/legal"

export default function LegalPage({
  locale,
  title,
  children,
}: {
  locale: string
  title: string
  children: React.ReactNode
}) {
  const labels = getLegalLabels(locale)

  return (
    <div className="min-h-screen">
      <div className="fixed right-4 top-3 z-40 md:right-10 md:top-8">
        <LanguageSwitcher />
      </div>
      <main className="mx-auto max-w-3xl px-8 pb-16 pt-20 md:px-16 md:pt-28 md:text-lg">
        <Link
          href={`/${labels.locale}`}
          className="font-mono text-base text-[#1f9994] hover:opacity-80"
        >
          ← {labels.back}
        </Link>
        <h1 className="mt-8 text-4xl font-bold">{title}</h1>
        <div lang="de" className="legal-text mt-10 flex flex-col gap-4 text-left">
          {labels.legal_note && (
            <p lang={labels.locale} className="font-mono text-sm opacity-70">
              {labels.legal_note}
            </p>
          )}
          {children}
        </div>
      </main>
      <LegalFooter locale={labels.locale} />
    </div>
  )
}

function LegalFooter({ locale }: { locale: string }) {
  const labels = getLegalLabels(locale)
  return (
    <footer className="mt-8 flex justify-center bg-[#a3d2c1] px-4 py-6">
      <LegalLinks locale={labels.locale} />
    </footer>
  )
}

export function LegalLinks({ locale }: { locale: string }) {
  const labels = getLegalLabels(locale)
  return (
    <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-sm">
      <span>© {new Date().getFullYear()} Alina Salzer</span>
      <span aria-hidden>·</span>
      <Link href={`/${labels.locale}/impressum`} className="hover:underline">
        {labels.impressum}
      </Link>
      <span aria-hidden>·</span>
      <Link href={`/${labels.locale}/datenschutz`} className="hover:underline">
        {labels.privacy}
      </Link>
    </p>
  )
}
