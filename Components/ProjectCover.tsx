import Image from "next/image";
import React from "react";
import { HiShoppingCart, HiDocumentText, HiCreditCard, HiShieldCheck, HiReceiptPercent } from "react-icons/hi2";
import type { ProjectMedia } from "@/data/projects";

const icons = {
  cart: HiShoppingCart,
  invoice: HiDocumentText,
  payment: HiCreditCard,
  shield: HiShieldCheck,
  receipt: HiReceiptPercent,
};

interface Props {
  media: ProjectMedia;
  title: string;
  tech: string[];
  sizes: string;
  priority?: boolean;
}

/** Card / modal cover: the first screenshot, or a branded gradient cover when there are none. */
const ProjectCover = ({ media, title, tech, sizes, priority }: Props) => {
  const first = media.shots[0];

  if (first) {
    return (
      <Image
        src={first.src}
        alt={title}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
      />
    );
  }

  const Icon = icons[media.icon];
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-4 overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${media.accent[0]}, ${media.accent[1]})` }}
      aria-hidden="true"
    >
      {/* subtle grid texture */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <Icon className="relative w-16 h-16 text-white drop-shadow-lg transition-transform duration-700 group-hover:scale-110" />
      <div className="relative flex flex-wrap justify-center gap-2 px-6">
        {tech.slice(0, 3).map((x) => (
          <span
            key={x}
            className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white"
            style={{ background: "rgba(255,255,255,.18)", border: "1px solid rgba(255,255,255,.25)" }}
          >
            {x}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCover;
