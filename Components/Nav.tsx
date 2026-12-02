import { Bars3Icon } from "@heroicons/react/20/solid";
import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { FiSun, FiMoon } from "react-icons/fi";
import Image from "next/image";

interface Props {
  openNav: () => void;
}

export const NAV_SECTIONS = ["hero", "about", "services", "experience", "projects", "contact"] as const;
export const NAV_LABEL_KEYS: Record<(typeof NAV_SECTIONS)[number], string> = {
  hero: "nav.home",
  about: "nav.about",
  services: "nav.services",
  experience: "nav.experience",
  projects: "nav.projects",
  contact: "nav.contact",
};

export const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

const Nav = ({ openNav }: Props) => {
  const { locale, setLocale, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const nextLocale = locale === "en" ? "fr" : "en";
  const langLabel = `Switch to ${locale === "en" ? "French" : "English"}`;
  const themeLabel = `Switch to ${theme === "dark" ? "light" : "dark"} mode`;

  return (
    <header
      className="w-[100%] fixed z-[10000] top-0 h-[12vh] min-h-[64px] max-h-[110px] shadow-lg transition-all duration-300"
      style={{
        background: "var(--bg-nav)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid var(--glass-border)",
      }}
    >
      <nav
        aria-label="Main"
        className="flex items-center justify-between w-[90%] lg:w-[80%] mx-auto h-[100%]"
      >
        {/* Logo */}
        <a
          href="#hero"
          aria-label="GDACTECH — back to top"
          className="flex-[0.6] flex items-center"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("hero");
          }}
        >
          <Image
            src="/images/logo.png"
            alt="GDAC Tech Logo"
            width={185}
            height={60}
            priority
            style={{ height: "auto" }}
            className="brand-logo object-contain"
          />
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(id);
              }}
            >
              {t(NAV_LABEL_KEYS[id])}
            </a>
          ))}

          {/* Language Toggle */}
          <button
            type="button"
            onClick={() => setLocale(nextLocale)}
            className="btn-ghost px-3 py-1.5 rounded-lg text-[13px] font-bold uppercase tracking-wider"
            style={{ background: "transparent", borderColor: "var(--accent-green)" }}
            aria-label={langLabel}
          >
            {nextLocale.toUpperCase()}
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg transition-all duration-300 hover:scale-110"
            style={{
              color: "var(--accent-yellow)",
              background: "rgba(250, 204, 21, 0.1)",
            }}
            aria-label={themeLabel}
          >
            {theme === "dark" ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-3">
          <button
            type="button"
            onClick={() => setLocale(nextLocale)}
            className="px-2 py-1 rounded text-[12px] font-bold uppercase border"
            style={{
              borderColor: "var(--accent-green)",
              color: "var(--accent-green)",
            }}
            aria-label={langLabel}
          >
            {nextLocale.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="p-1.5 rounded"
            style={{ color: "var(--accent-yellow)" }}
            aria-label={themeLabel}
          >
            {theme === "dark" ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={openNav}
            aria-label="Open menu"
            aria-controls="mobile-nav"
          >
            <Bars3Icon
              className="w-[2rem] h-[2rem]"
              style={{ color: "var(--accent-yellow)" }}
            />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Nav;
