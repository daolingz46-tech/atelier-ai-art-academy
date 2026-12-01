import React from "react";
import {
  Box,
  Figma,
  Image as ImageIcon,
  Film,
  PenTool,
  Palette,
  Sliders,
  Sparkles,
} from "lucide-react";

const SOFTWARE_VISUALS: Record<
  string,
  {
    gradient: string;
    ring: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  blender: {
    gradient: "from-[#ff8c38] via-[#f26522] to-[#c93e12]",
    ring: "shadow-[#f26522]/25",
    Icon: Box,
  },
  "figma-edu": {
    gradient: "from-[#7c5cff] via-[#5e5ce6] to-[#30a6ff]",
    ring: "shadow-[#5e5ce6]/25",
    Icon: Figma,
  },
  photopea: {
    gradient: "from-[#18b8a6] via-[#0e9384] to-[#0b6b70]",
    ring: "shadow-[#0e9384]/25",
    Icon: ImageIcon,
  },
  "davinci-resolve": {
    gradient: "from-[#2f7bff] via-[#5e5ce6] to-[#ff5e7e]",
    ring: "shadow-[#2f7bff]/25",
    Icon: Film,
  },
  inkscape: {
    gradient: "from-[#3a4256] via-[#202634] to-[#111520]",
    ring: "shadow-black/25",
    Icon: PenTool,
  },
  krita: {
    gradient: "from-[#e84a9b] via-[#8b5cf6] to-[#3b82f6]",
    ring: "shadow-[#8b5cf6]/25",
    Icon: Palette,
  },
  gimp: {
    gradient: "from-[#6b7280] via-[#4b5563] to-[#374151]",
    ring: "shadow-black/20",
    Icon: Sliders,
  },
  "capcut-jianying": {
    gradient: "from-[#ff6b4a] via-[#e5482e] to-[#b52a4e]",
    ring: "shadow-[#e5482e]/25",
    Icon: Sparkles,
  },
};

/**
 * Sculpted iOS 27 Liquid Glass App Squircle Icon.
 * Gives every software card an immediate editorial visual anchor.
 */
export function SoftwareBadgeIcon({
  id,
  active = false,
}: {
  id: string;
  active?: boolean;
}) {
  const cfg = SOFTWARE_VISUALS[id] ?? {
    gradient: "from-[#0071e3] to-[#5e5ce6]",
    ring: "shadow-[#0071e3]/25",
    Icon: Sparkles,
  };
  const Icon = cfg.Icon;

  return (
    <span
      className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-[15px] bg-gradient-to-br ${cfg.gradient} text-white shadow-lg ${cfg.ring} transition-transform duration-300 ${
        active ? "scale-105" : "group-hover:scale-105"
      }`}
    >
      {/* Top specular glass glint */}
      <span className="pointer-events-none absolute inset-0 rounded-[15px] bg-gradient-to-b from-white/35 via-white/5 to-transparent" />
      <span className="pointer-events-none absolute inset-0 rounded-[15px] ring-1 ring-inset ring-white/35" />
      <Icon className="relative z-10 h-5 w-5 stroke-[2]" />
    </span>
  );
}
