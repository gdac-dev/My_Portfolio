import React from "react";
import type { IconType } from "react-icons";
import {
  SiHtml5, SiCss, SiReact, SiNextdotjs, SiTailwindcss, SiTypescript,
  SiNodedotjs, SiPython, SiDjango, SiPhp, SiLaravel, SiPostgresql, SiMysql,
  SiOdoo, SiWordpress, SiGit, SiGithub, SiJira, SiDocker, SiDigitalocean, SiGooglecloud,
} from "react-icons/si";
import { FaAws, FaChartColumn } from "react-icons/fa6";
import { HiCodeBracket, HiServerStack, HiBuildingStorefront, HiCloud } from "react-icons/hi2";
import { useLanguage } from "@/context/LanguageContext";
import { skills, skillGroups, skillLevels, type SkillGroup, type SkillLevel } from "@/data/skills";

// Brand logo and colour per skill. "currentColor" = logos that are black/white by design.
const LOGOS: Record<string, { Icon: IconType; color: string }> = {
  HTML5: { Icon: SiHtml5, color: "#E34F26" },
  CSS: { Icon: SiCss, color: "#1572B6" },
  React: { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: "currentColor" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  Python: { Icon: SiPython, color: "#3776AB" },
  Django: { Icon: SiDjango, color: "#44B78B" },
  PHP: { Icon: SiPhp, color: "#777BB4" },
  Laravel: { Icon: SiLaravel, color: "#FF2D20" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  MySQL: { Icon: SiMysql, color: "#4479A1" },
  Odoo: { Icon: SiOdoo, color: "#A24689" },
  WordPress: { Icon: SiWordpress, color: "#21759B" },
  "Power BI": { Icon: FaChartColumn, color: "#F2C811" },
  Git: { Icon: SiGit, color: "#F05032" },
  GitHub: { Icon: SiGithub, color: "currentColor" },
  Jira: { Icon: SiJira, color: "#0052CC" },
  Docker: { Icon: SiDocker, color: "#2496ED" },
  DigitalOcean: { Icon: SiDigitalocean, color: "#0080FF" },
  "Google Cloud": { Icon: SiGooglecloud, color: "#4285F4" },
  AWS: { Icon: FaAws, color: "#FF9900" },
};

const GROUP_ICONS: Record<SkillGroup, IconType> = {
  frontend: HiCodeBracket,
  backend: HiServerStack,
  business: HiBuildingStorefront,
  cloud: HiCloud,
};

const DOTS: Record<SkillLevel, number> = { expert: 3, advanced: 2, familiar: 1 };
const levelOrder = (l: SkillLevel) => skillLevels.indexOf(l);

/** Three dots, filled according to the level (●●● expert, ●●○ advanced, ●○○ familiar). */
const LevelDots = ({ level }: { level: SkillLevel }) => (
  <span className="inline-flex gap-1" aria-hidden="true">
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="w-1.5 h-1.5 rounded-full"
        style={
          i < DOTS[level]
            ? { background: "var(--accent-green)" }
            : { background: "transparent", boxShadow: "inset 0 0 0 1px var(--text-muted)" }
        }
      />
    ))}
  </span>
);

const TechnicalSkills = () => {
  const { t } = useLanguage();

  return (
    <div id="skills" className="section-tertiary pt-[6rem] md:pt-[8rem] pb-[5rem]">
      <h2 className="heading">
        {t("skills.heading")} <span className="text-yellow-400">{t("skills.headingHighlight")}</span>
      </h2>

      {/* Legend */}
      <ul className="w-[90%] lg:w-[80%] mx-auto mt-[2rem] flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px]" style={{ color: "var(--text-secondary)" }}>
        {skillLevels.map((level) => (
          <li key={level} className="inline-flex items-center gap-2">
            <LevelDots level={level} />
            {t(`skills.levels.${level}`)}
          </li>
        ))}
      </ul>

      <div className="w-[90%] lg:w-[80%] mx-auto pt-[2rem] grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillGroups.map((group) => {
          const GroupIcon = GROUP_ICONS[group];
          const items = skills
            .filter((s) => s.group === group)
            .sort((a, b) => levelOrder(a.level) - levelOrder(b.level));

          return (
            <section key={group} data-aos="fade-up" className="glass-card p-5 md:p-6">
              <h3 className="flex items-center gap-3 mb-4 text-[17px] md:text-[18px] font-bold font-heading" style={{ color: "var(--text-primary)" }}>
                <span className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "rgba(85, 230, 165, 0.15)", color: "var(--accent-green)" }}>
                  <GroupIcon className="w-5 h-5" />
                </span>
                {t(`skills.groups.${group}`)}
              </h3>

              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {items.map((skill) => {
                  const logo = LOGOS[skill.name];
                  const levelLabel = t(`skills.levels.${skill.level}`) as string;
                  return (
                    <li
                      key={skill.name}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 transition-transform duration-200 hover:-translate-y-0.5"
                      style={{ background: "var(--bg-secondary)", border: "1px solid var(--glass-border)" }}
                      title={`${skill.name}: ${levelLabel}`}
                    >
                      {logo && <logo.Icon className="w-6 h-6 flex-shrink-0" style={{ color: logo.color === "currentColor" ? "var(--text-primary)" : logo.color }} aria-hidden="true" />}
                      <span className="min-w-0">
                        <span className="block text-[13px] md:text-[14px] font-semibold leading-tight break-words" style={{ color: "var(--text-primary)" }}>
                          {skill.name}
                        </span>
                        <span className="flex items-center gap-1.5 mt-1">
                          <LevelDots level={skill.level} />
                          <span className="sr-only">{levelLabel}</span>
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default TechnicalSkills;
