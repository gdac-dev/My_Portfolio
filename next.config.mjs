/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // French at "/", English at "/en". Visitors arriving at "/" with an English browser, or who
  // picked English before (NEXT_LOCALE cookie), are sent to "/en".
  i18n: {
    locales: ["fr", "en"],
    defaultLocale: "fr",
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // gdac.dev is the only public domain: send the old Vercel address there permanently.
  async redirects() {
    const oldHost = [{ type: "host", value: "gdac.vercel.app" }];
    return [
      // English pages keep their /en prefix (raw path match, hence locale: false)...
      { source: "/en/:path*", has: oldHost, locale: false, destination: "https://gdac.dev/en/:path*", permanent: true },
      // ...everything else is French, served at the root of gdac.dev.
      { source: "/:path*", has: oldHost, destination: "https://gdac.dev/:path*", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
