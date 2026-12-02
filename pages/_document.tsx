import { Html, Head, Main, NextScript } from "next/document";
import { SITE_URL } from "@/data/site";

const description =
  "Arsene Demenou — Fullstack Web Developer & Odoo ERP Specialist based in Cameroon. React, Next.js, Node.js, PostgreSQL, Odoo.";

// Runs before first paint so the saved theme/language is applied without a flash.
const bootScript = `(function(){try{
var t=localStorage.getItem('portfolio-theme');
if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}
var r=document.documentElement;r.classList.remove('dark','light');r.classList.add(t);r.style.colorScheme=t;
var l=localStorage.getItem('portfolio-lang');if(l==='en'||l==='fr'){r.lang=l;}
}catch(e){}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arsene Demenou",
  alternateName: "Guekoue Arsene",
  url: SITE_URL,
  image: `${SITE_URL}/images/Arsene.jpg`,
  jobTitle: "Fullstack Web Developer & Odoo ERP Specialist",
  worksFor: { "@type": "Organization", name: "GDACTECH" },
  address: { "@type": "PostalAddress", addressLocality: "Douala", addressCountry: "CM" },
  knowsAbout: ["React", "Next.js", "Node.js", "PostgreSQL", "Odoo", "Python", "Django", "Laravel", "Power BI"],
  sameAs: [
    "https://github.com/gdac-dev",
    "https://www.linkedin.com/in/arsene-demenou/",
    "https://x.com/guekoue",
  ],
};

export default function Document() {
  return (
    <Html lang="fr" className="dark" suppressHydrationWarning>
      <Head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <meta name="description" content={description} />
        <meta name="author" content="Arsene Demenou" />
        <meta name="theme-color" content="#02050a" />
        <link rel="canonical" href={SITE_URL} />
        <meta property="og:site_name" content="GDACTECH" />
        <meta property="og:title" content="GDACTECH — Arsene Demenou | Portfolio" />
        <meta property="og:description" content="Fullstack Web Developer & Odoo ERP Specialist — Websites, E-commerce, Desktop & Mobile Apps" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:image" content={`${SITE_URL}/images/og-image.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="fr_FR" />
        <meta property="og:locale:alternate" content="en_US" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:creator" content="@guekoue" />
        <meta name="twitter:image" content={`${SITE_URL}/images/og-image.jpg`} />
        <link rel="icon" type="image/png" sizes="32x32" href="/images/Icons/fav_GDAC.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/images/Icons/fav_GDAC.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </Head>
      <body className="font-primary">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
