import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  HiXMark,
  HiChevronLeft,
  HiChevronRight,
  HiCheckCircle,
  HiArrowTopRightOnSquare,
  HiChatBubbleLeftRight,
  HiLockClosed,
  HiWrenchScrewdriver,
} from "react-icons/hi2";
import { useLanguage } from "@/context/LanguageContext";
import { projectMedia } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import ProjectCover from "./ProjectCover";

export interface ProjectItem {
  slug: string;
  title: string;
  dateRange: string;
  tech: string[];
  description: string;
  link: string | null;
  /** Overrides the default live-link label (e.g. "View on Odoo Apps"). */
  linkLabel?: string;
  /** Status shown instead of the NDA note, e.g. a site under maintenance. */
  note?: string;
  role: string;
  challenge: string;
  solution: string;
  features: string[];
  /** Measured outcomes, shown as big figures, e.g. { value: "-90%", label: "duplicate receipts" }. Real numbers only. */
  results?: { value: string; label: string }[];
}

interface Props {
  project: ProjectItem | null;
  onClose: () => void;
}

const CaseStudyModal = ({ project, onClose }: Props) => {
  const { t, locale } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);

  const media = project ? projectMedia[project.slug] : undefined;
  const shots = media?.shots ?? [];
  const quote = media?.testimonial
    ? testimonials.find((x) => x.name === media.testimonial)
    : undefined;

  // Open/close the native dialog in sync with the selected project; lock page scroll while open.
  // Keyed on the slug so a language switch updates the text without resetting the gallery.
  const slug = project?.slug;

  // A different project starts its gallery at the first screenshot.
  const [gallerySlug, setGallerySlug] = useState(slug);
  if (slug !== gallerySlug) {
    setGallerySlug(slug);
    setIndex(0);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (slug) {
      if (!dialog.open) dialog.showModal();
      closeRef.current?.focus();
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    } else if (dialog.open) {
      dialog.close();
    }
  }, [slug]);

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (shots.length ? (i + dir + shots.length) % shots.length : 0)),
    [shots.length]
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (shots.length < 2) return;
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  const discuss = () => {
    onClose();
    setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 150);
  };

  const shot = shots[index];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-study-title"
      onClose={onClose}
      onKeyDown={onKeyDown}
      // Clicking the backdrop (the dialog element itself, outside the panel) closes it.
      onClick={(e) => e.target === dialogRef.current && onClose()}
      className="case-study-dialog p-0 m-auto w-[min(1100px,94vw)] max-h-[92vh] rounded-2xl overflow-hidden"
      style={{ background: "var(--bg-card)", color: "var(--text-primary)", border: "1px solid var(--glass-border)" }}
    >
      {project && media && (
        <div className="max-h-[92vh] overflow-y-auto">
          {/* Close */}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={String(t("projects.close"))}
            className="sticky top-3 float-right mr-3 z-20 p-2 rounded-full bg-black/60 text-white backdrop-blur hover:bg-black/80 transition-colors"
          >
            <HiXMark className="w-6 h-6" />
          </button>

          {/* Gallery */}
          <div className="relative w-full aspect-[16/9] bg-black/40 group">
            {shot ? (
              <Image
                key={shot.src}
                src={shot.src}
                alt={shot.caption[locale]}
                fill
                sizes="(max-width: 1100px) 94vw, 1100px"
                className="object-contain animate-fade-in"
                fetchPriority="high"
              />
            ) : (
              <ProjectCover media={media} title={project.title} tech={project.tech} sizes="1100px" />
            )}

            {shots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={String(t("projects.prevImage"))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
                >
                  <HiChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={String(t("projects.nextImage"))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
                >
                  <HiChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {shot && (
            <p className="px-6 md:px-10 pt-3 text-[13px] italic" style={{ color: "var(--text-muted)" }} aria-live="polite">
              {index + 1} / {shots.length} · {shot.caption[locale]}
            </p>
          )}

          {/* Thumbnails */}
          {shots.length > 1 && (
            <div className="flex gap-3 px-6 md:px-10 pt-3 overflow-x-auto">
              {shots.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={String(t("projects.showImage")).replace("{n}", String(i + 1))}
                  aria-current={i === index}
                  className="relative flex-shrink-0 w-[96px] h-[60px] rounded-lg overflow-hidden transition-all duration-300"
                  style={{
                    outline: i === index ? "2px solid var(--accent-green)" : "1px solid var(--border-color)",
                    opacity: i === index ? 1 : 0.6,
                  }}
                >
                  <Image src={s.src} alt="" fill sizes="96px" className="object-cover object-top" />
                </button>
              ))}
            </div>
          )}

          {/* Content */}
          <div className="p-6 md:p-10">
            <p className="text-[13px] font-bold uppercase tracking-[3px] mb-2" style={{ color: "var(--accent-green)" }}>
              {t("projects.caseStudy")}
            </p>
            <h2 id="case-study-title" className="text-[24px] md:text-[32px] font-bold font-heading leading-tight mb-6">
              {project.title}
            </h2>

            {/* Meta */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                [t("projects.role"), project.role],
                [t("projects.period"), project.dateRange],
                [t("projects.stack"), project.tech.join(" · ")],
              ].map(([label, value]) => (
                <div key={String(label)} className="glass-card !transform-none p-4">
                  <dt className="text-[12px] font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>
                    {label}
                  </dt>
                  <dd className="text-[14px] font-medium" style={{ color: "var(--text-primary)" }}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            {project.results && project.results.length > 0 && (
              <section className="mb-8" aria-label={t("projects.results") as string}>
                <h3 className="text-[18px] font-bold font-heading mb-4">{t("projects.results")}</h3>
                <ul
                  className={`grid gap-3 ${
                    project.results.length === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2 md:grid-cols-4"
                  }`}
                >
                  {project.results.map((r) => (
                    <li key={r.label} className="glass-card px-4 py-4 text-center">
                      <span className="block text-[26px] md:text-[30px] font-extrabold font-heading leading-none" style={{ color: "var(--accent-green)" }}>
                        {r.value}
                      </span>
                      <span className="block mt-2 text-[13px] leading-snug" style={{ color: "var(--text-secondary)" }}>
                        {r.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <section>
                <h3 className="text-[18px] font-bold font-heading mb-3" style={{ color: "var(--accent-yellow)" }}>
                  {t("projects.challenge")}
                </h3>
                <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {project.challenge}
                </p>
              </section>
              <section>
                <h3 className="text-[18px] font-bold font-heading mb-3" style={{ color: "var(--accent-green)" }}>
                  {t("projects.solution")}
                </h3>
                <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {project.solution}
                </p>
              </section>
            </div>

            <section className="mb-8">
              <h3 className="text-[18px] font-bold font-heading mb-4">{t("projects.features")}</h3>
              <ul className="grid sm:grid-cols-2 gap-3">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px]" style={{ color: "var(--text-secondary)" }}>
                    <HiCheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "var(--accent-green)" }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </section>

            {quote && (
              <figure
                className="mb-8 p-6 rounded-xl border-l-4"
                style={{ background: "rgba(85, 230, 165, 0.06)", borderColor: "var(--accent-green)" }}
              >
                <p className="text-[12px] font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-muted)" }}>
                  {t("projects.clientSays")}
                </p>
                <blockquote className="text-[15px] italic leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  &ldquo;{quote.quote[locale]}&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-[14px] font-bold">
                  {quote.name} <span className="font-medium" style={{ color: "var(--accent-green)" }}>· {quote.role}</span>
                </figcaption>
              </figure>
            )}

            {project.note ? (
              <p className="mb-8 flex items-start gap-2 text-[14px]" style={{ color: "var(--accent-yellow)" }}>
                <HiWrenchScrewdriver className="w-4 h-4 flex-shrink-0 mt-0.5" />
                {project.note}
              </p>
            ) : (
              !shots.length &&
              !project.link && (
                <p className="mb-8 flex items-start gap-2 text-[14px]" style={{ color: "var(--text-muted)" }}>
                  <HiLockClosed className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  {t("projects.confidential")}
                </p>
              )
            )}

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button type="button" onClick={discuss} className="btn-primary justify-center">
                <HiChatBubbleLeftRight className="w-5 h-5" />
                <span>{t("projects.similarProject")}</span>
              </button>
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-secondary justify-center">
                  <span>{project.linkLabel ?? t("projects.liveSite")}</span>
                  <HiArrowTopRightOnSquare className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};

export default CaseStudyModal;
