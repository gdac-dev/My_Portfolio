import { XMarkIcon } from "@heroicons/react/20/solid";
import React, { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_LABEL_KEYS, NAV_SECTIONS, scrollToSection } from "./Nav";

interface Props {
  nav: boolean;
  closeNav: () => void;
}

const MobileNav = ({ nav, closeNav }: Props) => {
  const { t } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock page scroll, focus the close button, and close on Escape while open.
  useEffect(() => {
    if (!nav) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Defer until the panel has become visible, otherwise focus() is ignored.
    const focusTimer = setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeNav();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [nav, closeNav]);

  const go = (id: string) => {
    closeNav();
    setTimeout(() => scrollToSection(id), 300);
  };

  return (
    <div
      id="mobile-nav"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!nav}
      className={`fixed inset-0 z-[1000000] transform transition-all duration-300 ${
        nav ? "translate-x-0 visible" : "translate-x-[-100%] invisible"
      }`}
      style={{ background: "var(--bg-primary)" }}
    >
      <nav aria-label="Mobile" className="w-full h-full flex flex-col items-center justify-center gap-2">
        {NAV_SECTIONS.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            className="nav-link-mobile"
            onClick={(e) => {
              e.preventDefault();
              go(id);
            }}
          >
            {t(NAV_LABEL_KEYS[id])}
          </a>
        ))}
      </nav>

      <button
        ref={closeRef}
        type="button"
        onClick={closeNav}
        aria-label="Close menu"
        className="absolute top-[2rem] right-[2rem] w-[2rem] h-[2rem]"
        style={{ color: "var(--accent-yellow)" }}
      >
        <XMarkIcon />
      </button>
    </div>
  );
};

export default MobileNav;
