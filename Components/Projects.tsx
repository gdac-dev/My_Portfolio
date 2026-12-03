import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { HiArrowTopRightOnSquare, HiLockClosed, HiCalendar, HiArrowRight, HiPhoto } from "react-icons/hi2";
import { projectMedia } from "@/data/projects";
import CaseStudyModal, { type ProjectItem } from "./CaseStudyModal";
import ProjectCover from "./ProjectCover";

const Projects = () => {
  const { t } = useLanguage();
  const items = t("projects.items") as ProjectItem[];
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  // Look the open project up by slug so switching language updates the modal text live.
  const openProject = Array.isArray(items) ? items.find((p) => p.slug === openSlug) ?? null : null;

  return (
    <div id="projects" className="section-primary pt-[6rem] md:pt-[8rem] pb-[5rem]">
      <h2 className="heading">
        {t("projects.heading")}
        <span className="text-yellow-400">{t("projects.headingHighlight")}</span>
      </h2>

      <div className="w-[90%] lg:w-[80%] mx-auto pt-[3rem] grid grid-cols-1 md:grid-cols-2 gap-[2rem]">
        {Array.isArray(items) &&
          items.map((item, index) => {
            const media = projectMedia[item.slug];
            const shotCount = media?.shots.length ?? 0;

            return (
              <div key={item.slug} data-aos="fade-up" data-aos-delay={Math.min(index, 3) * 60}>
                <article className="glass-card overflow-hidden h-full flex flex-col group">
                  {/* Cover — opens the case study */}
                  <button
                    type="button"
                    onClick={() => setOpenSlug(item.slug)}
                    className="relative block w-full aspect-[16/9] overflow-hidden"
                    aria-label={`${t("projects.readCaseStudy")}: ${item.title}`}
                  >
                    {media && (
                      <ProjectCover
                        media={media}
                        title={item.title}
                        tech={item.tech}
                        sizes="(max-width: 768px) 90vw, 40vw"
                      />
                    )}
                    {/* Hover overlay */}
                    <span className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/50 transition-colors duration-300">
                      <span className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 btn-primary !py-2 !px-5 !text-[14px]">
                        {t("projects.readCaseStudy")}
                        <HiArrowRight className="w-4 h-4" />
                      </span>
                    </span>
                    {shotCount > 1 && (
                      <span className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-[12px] font-semibold bg-black/60 text-white backdrop-blur">
                        <HiPhoto className="w-4 h-4" />
                        {shotCount}
                      </span>
                    )}
                  </button>

                  <div className="p-[2rem] flex flex-col flex-grow">
                    {/* Date range */}
                    <div className="flex items-center gap-2 mb-3">
                      <HiCalendar className="w-4 h-4 flex-shrink-0" style={{ color: "var(--accent-green)" }} />
                      <span className="text-[13px] font-medium" style={{ color: "var(--text-muted)" }}>
                        {item.dateRange}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className="text-[18px] md:text-[20px] font-bold font-heading mb-3 leading-snug"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.title}
                    </h3>

                    {/* Tech stack pills */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.tech.map((tech) => (
                        <span key={tech} className="tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Description */}
                    <p
                      className="text-[14px] md:text-[15px] leading-relaxed mb-6 flex-grow"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.description}
                    </p>

                    {/* Actions */}
                    <div className="mt-auto flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setOpenSlug(item.slug)}
                        className="btn-ghost inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[14px] font-semibold"
                      >
                        <span>{t("projects.readCaseStudy")}</span>
                        <HiArrowRight className="w-4 h-4" />
                      </button>

                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-accent inline-flex items-center gap-1.5 px-2 py-2.5 text-[14px] font-semibold"
                        >
                          <span>{item.linkLabel ?? t("projects.viewProject")}</span>
                          <HiArrowTopRightOnSquare className="w-4 h-4" />
                        </a>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1.5 px-2 py-2.5 text-[13px] font-semibold"
                          style={{ color: "var(--accent-yellow)" }}
                        >
                          <HiLockClosed className="w-4 h-4" />
                          <span>{t("projects.privateProject")}</span>
                        </span>
                      )}
                    </div>
                    {item.note && (
                      <p className="mt-3 text-[12px] italic" style={{ color: "var(--text-muted)" }}>
                        {item.note}
                      </p>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
      </div>

      <CaseStudyModal project={openProject} onClose={() => setOpenSlug(null)} />
    </div>
  );
};

export default Projects;
