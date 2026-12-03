import Image from "next/image";
import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { FaGithub, FaXTwitter, FaLinkedin } from "react-icons/fa6";
import ParallaxItem from "./ParallaxItem";

const About = () => {
  const { t } = useLanguage();

  return (
    <div
      id="about"
      className="section-secondary pb-[4rem] pt-[6rem] md:pt-[8rem]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 w-[90%] lg:w-[80%] mx-auto gap-[3rem] lg:gap-[4rem] items-center">
        {/* Text content */}
        <div data-aos="fade-right">
          <h2
            className="text-[14px] font-bold uppercase tracking-[3px] mb-[1rem]"
            style={{ color: "var(--accent-green)" }}
          >
            {t("about.sectionLabel")}
          </h2>

          <h3
            className="text-[28px] md:text-[36px] lg:text-[44px] md:leading-[3rem] leading-[2.2rem] capitalize mb-[2rem] font-bold font-heading"
            style={{ color: "var(--text-primary)" }}
          >
            {t("about.heading")}{" "}
            <span className="text-yellow-400">{t("about.headingHighlight")}</span>
          </h3>

          <div className="mb-[2rem] flex items-start xl:space-x-6">
            <span
              className="w-[60px] hidden xl:block h-[4px] rounded-full mt-3 flex-shrink-0"
              style={{ background: "var(--accent-green)" }}
            />
            <p
              className="text-[16px] leading-[1.8] md:text-[17px]"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("about.bio")}
            </p>
          </div>

          {/* Social Links + CTA */}
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://www.linkedin.com/in/arsene-demenou/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary whitespace-nowrap"
            >
              <span>{t("about.viewProfile")}</span>
            </a>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com/gdac-dev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="icon-btn p-3 rounded-full"
              >
                <FaGithub className="w-6 h-6" />
              </a>

              <a
                href="https://x.com/guekoue"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X Profile"
                className="icon-btn p-3 rounded-full"
              >
                <FaXTwitter className="w-6 h-6" />
              </a>

              <a
                href="https://www.linkedin.com/in/arsene-demenou/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="icon-btn p-3 rounded-full"
              >
                <FaLinkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Image with parallax layers */}
        <div
          data-aos="fade-left"
          className="w-[calc(100%-1.5rem)] max-w-[320px] sm:max-w-[420px] mx-auto lg:mr-0 mt-[2rem] lg:mt-[1.5rem] aspect-[4/5] relative -left-3 lg:-left-6"
        >
          <ParallaxItem speed={8} className="relative z-[11] w-[100%] h-[100%] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/images/Me_Work.png"
              alt="Arsene Demenou at work"
              fill
              sizes="(max-width: 640px) 320px, 450px"
              style={{ objectFit: "cover" }}
              className="w-[100%] h-[100%]"
            />
          </ParallaxItem>
          <ParallaxItem speed={-8} reverse={true} className="absolute w-[100%] h-[100%] z-[10] rounded-2xl top-[-1.5rem] right-[-1.5rem]">
            <div
              className="w-full h-full rounded-2xl"
              style={{ background: "var(--accent-green)", opacity: 0.3 }}
            />
          </ParallaxItem>
        </div>
      </div>
    </div>
  );
};

export default About;
