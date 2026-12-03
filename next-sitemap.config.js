const siteUrl = "https://www.alina-salzer.de";
const locales = ["de", "en", "es", "pt"];

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  // "/" only redirects to /de, so the locale URLs are listed instead.
  exclude: ["/", "/*/impressum", "/*/datenschutz"],
  alternateRefs: [
    ...locales.map((locale) => ({ href: `${siteUrl}/${locale}`, hreflang: locale, hrefIsAbsolute: true })),
    { href: `${siteUrl}/de`, hreflang: "x-default", hrefIsAbsolute: true },
  ],
  additionalPaths: async (config) =>
    Promise.all(locales.map((locale) => config.transform(config, `/${locale}`))),
};
