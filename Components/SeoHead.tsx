import Head from "next/head";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_URL } from "@/data/site";

// French lives at "/", English at "/en". Each version is its own canonical URL, and hreflang
// links tell search engines they are translations of each other.
const URLS = { fr: `${SITE_URL}/`, en: `${SITE_URL}/en` } as const;

const META = {
  fr: {
    title: "GDACTECH — Arsene Demenou | Développeur Fullstack & Spécialiste Odoo",
    description:
      "Arsene Demenou, développeur web Fullstack et spécialiste Odoo ERP basé à Douala, Cameroun. Sites web, e-commerce, applications web, desktop et mobile, modules Odoo sur mesure.",
    ogLocale: "fr_FR",
    ogLocaleAlt: "en_US",
  },
  en: {
    title: "GDACTECH — Arsene Demenou | Fullstack Developer & Odoo Specialist",
    description:
      "Arsene Demenou, Fullstack web developer and Odoo ERP specialist based in Douala, Cameroon. Websites, e-commerce, web, desktop and mobile apps, custom Odoo modules.",
    ogLocale: "en_US",
    ogLocaleAlt: "fr_FR",
  },
} as const;

const SeoHead = () => {
  const { locale } = useLanguage();
  const m = META[locale];

  return (
    <Head>
      <title>{m.title}</title>
      <meta name="description" content={m.description} />
      <link rel="canonical" href={URLS[locale]} />
      <link rel="alternate" hrefLang="fr" href={URLS.fr} />
      <link rel="alternate" hrefLang="en" href={URLS.en} />
      <link rel="alternate" hrefLang="x-default" href={URLS.fr} />
      <meta property="og:title" content={m.title} />
      <meta property="og:description" content={m.description} />
      <meta property="og:url" content={URLS[locale]} />
      <meta property="og:locale" content={m.ogLocale} />
      <meta property="og:locale:alternate" content={m.ogLocaleAlt} />
    </Head>
  );
};

export default SeoHead;
