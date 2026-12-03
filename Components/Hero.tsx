import React from "react";
import dynamic from "next/dynamic";
import TextEffect from "./TextEffect";
import Image from "next/image";
import { ArrowDownTrayIcon } from "@heroicons/react/20/solid";
import { HiOutlineArrowDown } from "react-icons/hi";
import { useLanguage } from "@/context/LanguageContext";
import ParallaxItem from "./ParallaxItem";

// Decorative particles load after the page, in their own chunk, so they never delay it.
const Particle = dynamic(() => import("./Particle"), { ssr: false });

// CV served from public/docs, in the visitor's language.
const CV = {
  fr: { href: "/docs/CV_Demenou_Ing_FullStack.pdf", file: "Arsene_Demenou_CV_FR.pdf" },
  en: { href: "/docs/CV_Demenou_FullStack_Ing.pdf", file: "Arsene_Demenou_CV_EN.pdf" },
} as const;

const Hero = () => {
  const { t, locale } = useLanguage();

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      id="hero"
      className="min-h-[100vh] bg-[url('/images/banner.jpg')] bg-cover bg-center lg:bg-fixed relative"
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 z-[1]" />

      {/* Absolute wrapper: while tsParticles starts, its canvas is briefly in the normal flow at a
          default size; inside this box it can never push the hero content down (layout shift). */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none [&>*]:pointer-events-auto" aria-hidden="true">
        <Particle />
      </div>

      <div className="w-[90%] lg:w-[80%] grid-cols-1 mx-auto grid lg:grid-cols-2 gap-[3rem] min-h-[100vh] items-center relative z-[2] pt-[14vh] pb-[4vh]">
        {/* Text content */}
        <div className="animate-fade-in-up">
          <h1 className="text-[32px] md:text-[48px] lg:text-[56px] text-white font-bold font-heading leading-tight">
            {t("hero.greeting")}{" "}
            <span className="text-yellow-400">{t("hero.name")}</span>
          </h1>

          <div className="mt-2">
            <TextEffect />
          </div>

          <p className="mt-[1.5rem] text-[16px] md:text-[18px] text-gray-300 leading-relaxed max-w-[550px]">
            {t("hero.subtitle")}
          </p>

          <div className="mt-[2.5rem] flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href={CV[locale].href}
              download={CV[locale].file}
              className="btn-primary"
            >
              <span>{t("hero.downloadCv")}</span>
              <ArrowDownTrayIcon className="w-5 h-5 text-black" />
            </a>

            <button
              type="button"
              onClick={scrollToProjects}
              className="btn-secondary text-white border-white hover:bg-white hover:text-black"
              style={{ borderColor: "rgba(255,255,255,0.4)", color: "#fff" }}
            >
              <span>{t("hero.viewProjects")}</span>
              <HiOutlineArrowDown className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Profile photo: background removed, no border, standing on a soft green glow.
            Shown on every screen size: under the buttons on phone/tablet, beside the text on desktop. */}
        <div className="flex justify-center items-end lg:items-center">
          <ParallaxItem speed={10} className="relative w-[260px] sm:w-[330px] md:w-[380px] lg:w-[420px] xl:w-[460px]">
            {/* Glow behind the body */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 bottom-[6%] -translate-x-1/2 w-[88%] aspect-square rounded-full animate-pulse-glow blur-2xl"
              style={{ background: "radial-gradient(circle, rgba(85,230,165,0.45) 0%, rgba(85,230,165,0.12) 55%, transparent 72%)" }}
            />
            <Image
              src="/images/Arsene-cutout.webp"
              alt="Arsene Demenou — Fullstack Developer"
              width={900}
              height={1266}
              sizes="(max-width: 640px) 260px, (max-width: 768px) 330px, (max-width: 1024px) 380px, (max-width: 1280px) 420px, 460px"
              className="relative w-full h-auto select-none"
              draggable={false}
              preload
              fetchPriority="high"
            />
          </ParallaxItem>
        </div>
      </div>
    </div>
  );
};

export default Hero;
