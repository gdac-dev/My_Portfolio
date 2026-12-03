import { Html, Head, Main, NextScript } from "next/document";
import { SITE_URL } from "@/data/site";

// Runs before first paint so the saved theme is applied without a flash.
// (The language comes from the URL: / is French, /en is English.)
const bootScript = `(function(){try{
var t=localStorage.getItem('portfolio-theme');
if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}
var r=document.documentElement;r.classList.remove('dark','light');r.classList.add(t);r.style.colorScheme=t;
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
    <Html className="dark" suppressHydrationWarning>
      {/* Title, description, canonical, hreflang and og:locale are per language: see Components/SeoHead.tsx */}
      <Head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <meta name="author" content="Arsene Demenou" />
        <meta name="theme-color" content="#02050a" />
        {/* The hero background is set in CSS, so the browser would only find it after the CSS loads.
            Preloading it lets it download right away (it is often the largest element on screen). */}
        <link rel="preload" as="image" href="/images/banner.jpg" fetchPriority="high" />
        <meta property="og:site_name" content="GDACTECH" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${SITE_URL}/images/og-image.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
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
