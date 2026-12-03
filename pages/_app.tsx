import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Inter, Poppins } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Self-hosted via next/font: no render-blocking request to Google Fonts, no layout shift.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], display: "swap" });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <style jsx global>{`
        :root {
          --font-poppins: ${poppins.style.fontFamily};
          --font-inter: ${inter.style.fontFamily};
        }
      `}</style>
      <ThemeProvider>
        <LanguageProvider>
          <Component {...pageProps} />
        </LanguageProvider>
      </ThemeProvider>
      {/* Vercel Web Analytics: privacy-friendly page views (no cookies). Only sends data on Vercel. */}
      <Analytics />
      {/* Vercel Speed Insights: real visitors' loading speed (Core Web Vitals). Only sends data on Vercel. */}
      <SpeedInsights />
    </>
  );
}
