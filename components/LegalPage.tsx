import Image from "next/image"
import Link from "next/link"

export default function LegalPage({
  locale,
  title,
  children,
}: {
  locale: string
  title: string
  children: React.ReactNode
}) {
  return (
    <div lang="de" className="relative flex min-h-screen flex-col overflow-hidden">
      <Image
        src="/svg/bubble.svg"
        alt=""
        aria-hidden
        width={2000}
        height={2000}
        priority
        className="pointer-events-none absolute -right-[35vw] -top-[18vw] -z-10 w-[85vw] max-w-none animate-bubble-wave opacity-30 md:-right-[12vw] md:-top-[8vw] md:w-[46vw]"
      />
      <main className="mx-auto w-full max-w-3xl flex-1 px-8 pb-16 pt-12 md:px-16 md:pt-20 md:text-lg">
        <Link href={`/${locale}`} className="font-mono text-base text-[#1f9994] hover:opacity-80">
          ← Zurück zur Startseite
        </Link>
        <h1 className="mt-8 text-4xl font-bold">{title}</h1>
        <div className="legal-text mt-10 flex flex-col gap-4 text-left">{children}</div>
      </main>
      <footer className="flex justify-center bg-[#a3d2c1] px-4 py-6">
        <LegalLinks locale={locale} />
      </footer>
    </div>
  )
}

export function LegalLinks({ locale }: { locale: string }) {
  return (
    <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-sm">
      <span>© {new Date().getFullYear()} Alina Salzer</span>
      <span aria-hidden>·</span>
      <Link href={`/${locale}/impressum`} className="hover:underline">
        Impressum
      </Link>
      <span aria-hidden>·</span>
      <Link href={`/${locale}/datenschutz`} className="hover:underline">
        Datenschutz
      </Link>
    </p>
  )
}
