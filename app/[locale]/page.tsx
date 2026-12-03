import { getDato } from "@/lib/datocms"
import { FooterDocument, HeaderDocument } from '@/.graphql/datoTypes'
import { Metadata } from 'next'
import Header from "@/components/Header"
import AboutMe from "@/components/AboutMeFetcher"
import Experience from "@/components/ExperienceFetcher"
import Services from "@/components/ServicesFetcher"
import Contact from "@/components/Contact"
import Audios from "@/components/AudioBlockFetcher"
import TranslationSamples from "@/components/TranslationSamplesFetcher"
import ReactMarkdown from "react-markdown"
import { getSupportedLocale } from "@/lib/i18n"
import { LegalLinks } from "@/components/LegalPage"

export default async function Page({ params }: { params: { locale: string } }) {
    const locale = getSupportedLocale(params.locale)
    let { header } = await getDato(HeaderDocument, { locale })

    if (locale !== "de" && !header?.backgroundAnimation?.[0]?.url) {
        const de = await getDato(HeaderDocument, { locale: "de" })
        header = de.header
    }

    return (
        <div className="relative overflow-hidden">
            <div className="h-[calc(86.5vw+3rem+3vh+min(46vw,200px)+5.75rem)] -z-10 md:h-screen" />
            <Header data={header} />
            <main className="mx-auto flex min-h-screen flex-col items-center content-center px-8 md:px-16 max-w-screen-xl md:text-lg">
                <AboutMe locale={locale} />
                <Experience locale={locale} />
                <Services locale={locale} />
                <Audios locale={locale} />
                <TranslationSamples locale={locale} />
                <Contact locale={locale} />
            </main>
            <Footer locale={locale} />
        </div>
    )
}

async function Footer({ locale }: { locale: string }) {
    const { footer } = await getDato(FooterDocument, { locale })

    const footerTitle = footer?.title ?? ""
    const footerContent = footer?.content ?? ""
    const backgroundUrl = footer?.backgroundImage?.image?.url

    return (
        <footer
            className="flex flex-col gap-1 items-center justify-center w-full bg-no-repeat bg-cover pt-16 text-lg font-sans p-4 mt-16 md:mt-32"
            style={{
                backgroundImage: backgroundUrl ? `url(${backgroundUrl})` : undefined,
                backgroundPosition: "center calc(100% + 1rem)",
            }}
        >
            {footerTitle && <p className="text-xl">{footerTitle}</p>}
            {footerContent && <ReactMarkdown className="text-[15px] text-center">{footerContent}</ReactMarkdown>}
            <div className="mt-4">
                <LegalLinks locale={locale} />
            </div>
        </footer>
    )
}

const SITE_URL = "https://www.alina-salzer.de"

const LOCALE_META = {
    de: { description: 'Dolmetscherin und Übersetzerin in Leipzig', ogLocale: 'de_DE' },
    en: { description: 'Interpreter and translator in Leipzig', ogLocale: 'en_US' },
    es: { description: 'Intérprete y traductora en Leipzig', ogLocale: 'es_ES' },
    pt: { description: 'Intérprete e tradutora em Leipzig', ogLocale: 'pt_PT' },
} as const

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
    const locale = getSupportedLocale(params.locale)
    const { description, ogLocale } = LOCALE_META[locale]

    return {
        title: 'ALINA SALZER',
        description,
        keywords: [
            'Alina Salzer',
            'Dolmetscherin',
            'Übersetzerin',
            'Konferenzdolmetschen',
            'Deutsch Spanisch Portugiesisch Englisch',
            'beeidigte Übersetzerin',
            'Translator',
            'Interpreter',
            'Translation',
            'Simultaneous Interpreting',
            'Remote Interpreting'
        ],
        authors: [{ name: 'Alina Salzer' }],
        alternates: {
            canonical: `/${locale}`,
            languages: {
                de: '/de',
                en: '/en',
                es: '/es',
                pt: '/pt',
                'x-default': '/de',
            },
        },
        openGraph: {
            title: 'ALINA SALZER',
            description,
            url: `${SITE_URL}/${locale}`,
            siteName: 'ALINA SALZER',
            locale: ogLocale,
            type: 'website',
            images: [
                {
                    url: '/images/logo.png',
                    width: 983,
                    height: 1013,
                    alt: 'Portrait of Alina Salzer with translation languages listed',
                },
            ],
        },
        icons: {
            icon: '/images/favicon.ico',
        },
    }
}
