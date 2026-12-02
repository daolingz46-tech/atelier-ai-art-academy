import React from "react";
import { logoUrl } from "@/components/CosmosStudioHero";

const SOFTWARE_LOGOS: Record<
  string,
  { file: string; fullBleed?: boolean }
> = {
  blender: { file: "blender.svg" },
  "figma-edu": { file: "figma.svg" },
  photopea: { file: "photoshop.svg", fullBleed: true },
  "davinci-resolve": { file: "davinci.svg" },
  inkscape: { file: "inkscape.svg" },
  krita: { file: "krita.svg" },
  gimp: { file: "illustrator.svg", fullBleed: true },
  "capcut-jianying": { file: "aftereffects.svg", fullBleed: true },
};

/**
 * Architectural Official Logo Tile matching CosmosStudioHero & StudioPlaza.
 * Automatically honors NEXT_PUBLIC_BASE_PATH for GitHub Pages export.
 */
export function SoftwareBadgeIcon({
  id,
  active = false,
}: {
  id: string;
  active?: boolean;
}) {
  const cfg = SOFTWARE_LOGOS[id] ?? { file: "figma.svg" };

  return (
    <span
      className={`relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-[var(--line)] shadow-xs transition-transform duration-300 ${
        cfg.fullBleed ? "" : "bg-white p-2 dark:bg-[#f8f9fb]"
      } ${active ? "scale-105 border-[var(--accent)]" : "group-hover:scale-105"}`}
    >
      <img
        src={logoUrl(cfg.file)}
        alt=""
        loading="lazy"
        className={
          cfg.fullBleed
            ? "h-full w-full object-cover"
            : "h-full w-full object-contain"
        }
      />
    </span>
  );
}
