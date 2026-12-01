"use client";

import Link from "next/link";
import React, { useMemo, useRef, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import {
  Search,
  ArrowRight,
  ChevronDown,
  Sparkles,
  Layers,
  X,
} from "lucide-react";
import { SOFTWARE_LIST } from "@/data/software";
import { TUTORIAL_LIST } from "@/data/tutorials";
import { StudioBrandLogo } from "@/components/StudioBrandLogo";
import { APPLE_EASE, TAP_FEEDBACK_PILL } from "@/lib/motion";

type ToolKind = "design" | "ai";

interface FloatingToolCard {
  id: string;
  code: string;
  name: string;
  tagline: string;
  kind: ToolKind;
  href: string;
  /** Position in % of hero viewport */
  x: number;
  y: number;
  /** Visual size & rotation */
  w: number;
  h: number;
  rotate: number;
  /** 1 = far (subtle), 2 = mid, 3 = near (sharp & strong parallax) */
  depth: 1 | 2 | 3;
  floatAmp: number;
  floatDur: number;
  floatDelay: number;
  mobileVisible?: boolean;
  /** Visual styling */
  bg: string;
  accent: string;
  textColor: string;
  borderColor: string;
  motif:
    | "ps"
    | "pr"
    | "ae"
    | "cad"
    | "dw"
    | "ai-illus"
    | "blender"
    | "figma"
    | "photopea"
    | "krita"
    | "davinci"
    | "inkscape"
    | "aigpt"
    | "doubao"
    | "jimeng"
    | "claude"
    | "gpt"
    | "midjourney"
    | "comfyui"
    | "cursor"
    | "kimi"
    | "sora";
}

/**
 * 22 张环绕式 3D 景深悬浮卡片：
 * 围绕中心安全区 (x: 24%–76%, y: 24%–76%) 呈 Cosmos 径向星云排布，
 * 涵盖 PS / PR / AE / CAD / DW 等美术设计软件，以及 AI GPT / 豆包 / 即梦 / Claude / GPT 等 AI 工具。
 */
const FLOATING_CARDS: FloatingToolCard[] = [
  // === 顶弧 (Top Arc) ===
  {
    id: "ps",
    code: "Ps",
    name: "Photoshop",
    tagline: "视觉合成 · 展板精修",
    kind: "design",
    href: "/software",
    x: 6,
    y: 8,
    w: 94,
    h: 94,
    rotate: -12,
    depth: 3,
    floatAmp: -11,
    floatDur: 6.4,
    floatDelay: 0,
    mobileVisible: true,
    bg: "linear-gradient(145deg, #001E36 0%, #001122 100%)",
    accent: "#31A8FF",
    textColor: "#31A8FF",
    borderColor: "rgba(49, 168, 255, 0.55)",
    motif: "ps",
  },
  {
    id: "doubao",
    code: "豆包",
    name: "豆包 AI",
    tagline: "灵感问答 · 提示词润色",
    kind: "ai",
    href: "/tutorials",
    x: 20,
    y: 13,
    w: 88,
    h: 88,
    rotate: 9,
    depth: 2,
    floatAmp: -9,
    floatDur: 7.2,
    floatDelay: -1.4,
    mobileVisible: true,
    bg: "linear-gradient(145deg, #EFF7FF 0%, #C7E2FF 100%)",
    accent: "#2563EB",
    textColor: "#0F295C",
    borderColor: "rgba(37, 99, 235, 0.35)",
    motif: "doubao",
  },
  {
    id: "cad",
    code: "CAD",
    name: "AutoCAD",
    tagline: "建筑制图 · 精准尺寸",
    kind: "design",
    href: "/software",
    x: 34,
    y: 6,
    w: 84,
    h: 82,
    rotate: -7,
    depth: 2,
    floatAmp: -8,
    floatDur: 6.8,
    floatDelay: -2.1,
    bg: "linear-gradient(145deg, #24151B 0%, #141822 100%)",
    accent: "#E53935",
    textColor: "#FF6B6B",
    borderColor: "rgba(229, 57, 53, 0.5)",
    motif: "cad",
  },
  {
    id: "claude",
    code: "Claude",
    name: "Claude",
    tagline: "深度策划 · 前端与脚本",
    kind: "ai",
    href: "/tutorials",
    x: 49,
    y: 5,
    w: 92,
    h: 84,
    rotate: 5,
    depth: 3,
    floatAmp: -10,
    floatDur: 6.2,
    floatDelay: -0.7,
    mobileVisible: true,
    bg: "linear-gradient(145deg, #FBF4EC 0%, #EFE0CE 100%)",
    accent: "#D97757",
    textColor: "#3D2419",
    borderColor: "rgba(217, 119, 87, 0.45)",
    motif: "claude",
  },
  {
    id: "pr",
    code: "Pr",
    name: "Premiere Pro",
    tagline: "短片剪辑 · 节奏把控",
    kind: "design",
    href: "/software",
    x: 64,
    y: 7,
    w: 82,
    h: 82,
    rotate: -9,
    depth: 2,
    floatAmp: -9,
    floatDur: 7.6,
    floatDelay: -3.2,
    bg: "linear-gradient(145deg, #08004A 0%, #140538 100%)",
    accent: "#9999FF",
    textColor: "#A5A6FF",
    borderColor: "rgba(153, 153, 255, 0.55)",
    motif: "pr",
  },
  {
    id: "jimeng",
    code: "即梦",
    name: "即梦 AI",
    tagline: "AI 绘画 · 概念视频生成",
    kind: "ai",
    href: "/tutorials",
    x: 78,
    y: 12,
    w: 96,
    h: 90,
    rotate: 11,
    depth: 3,
    floatAmp: -12,
    floatDur: 6.6,
    floatDelay: -1.8,
    mobileVisible: true,
    bg: "linear-gradient(135deg, #161032 0%, #2A1654 55%, #0F2B46 100%)",
    accent: "#38BDF8",
    textColor: "#F8FAFC",
    borderColor: "rgba(129, 140, 248, 0.55)",
    motif: "jimeng",
  },
  {
    id: "dw",
    code: "Dw",
    name: "Dreamweaver",
    tagline: "网页原型 · 代码视觉",
    kind: "design",
    href: "/software",
    x: 91,
    y: 8,
    w: 86,
    h: 86,
    rotate: -14,
    depth: 2,
    floatAmp: -8,
    floatDur: 7.4,
    floatDelay: -2.6,
    mobileVisible: true,
    bg: "linear-gradient(145deg, #06260E 0%, #0A1B0E 100%)",
    accent: "#47D16C",
    textColor: "#5CE880",
    borderColor: "rgba(71, 209, 108, 0.5)",
    motif: "dw",
  },

  // === 左翼 (Left Wing) ===
  {
    id: "ae",
    code: "Ae",
    name: "After Effects",
    tagline: "动态图形 · 视觉特效",
    kind: "design",
    href: "/software",
    x: 4,
    y: 32,
    w: 90,
    h: 90,
    rotate: 10,
    depth: 3,
    floatAmp: -11,
    floatDur: 6.9,
    floatDelay: -0.9,
    bg: "linear-gradient(145deg, #090042 0%, #1F0747 100%)",
    accent: "#D291FF",
    textColor: "#D8A4FF",
    borderColor: "rgba(210, 145, 255, 0.55)",
    motif: "ae",
  },
  {
    id: "aigpt",
    code: "AI GPT",
    name: "AI GPT",
    tagline: "多模态推理 · 创意发散",
    kind: "ai",
    href: "/tutorials",
    x: 15,
    y: 41,
    w: 88,
    h: 82,
    rotate: -8,
    depth: 2,
    floatAmp: -9,
    floatDur: 7.8,
    floatDelay: -2.9,
    bg: "linear-gradient(145deg, #0C1B18 0%, #091311 100%)",
    accent: "#10A37F",
    textColor: "#34D399",
    borderColor: "rgba(16, 163, 127, 0.5)",
    motif: "aigpt",
  },
  {
    id: "ai-illus",
    code: "Ai",
    name: "Illustrator",
    tagline: "矢量标志 · 字体与插画",
    kind: "design",
    href: "/software",
    x: 6,
    y: 57,
    w: 84,
    h: 84,
    rotate: -11,
    depth: 2,
    floatAmp: -9,
    floatDur: 7.1,
    floatDelay: -1.2,
    bg: "linear-gradient(145deg, #330A00 0%, #1C0600 100%)",
    accent: "#FF9A00",
    textColor: "#FFAD33",
    borderColor: "rgba(255, 154, 0, 0.55)",
    motif: "ai-illus",
  },
  {
    id: "blender",
    code: "3D",
    name: "Blender",
    tagline: "开源三维 · 白模与渲染",
    kind: "design",
    href: "/software",
    x: 17,
    y: 66,
    w: 78,
    h: 76,
    rotate: 12,
    depth: 1,
    floatAmp: -7,
    floatDur: 8.2,
    floatDelay: -3.5,
    bg: "linear-gradient(145deg, #241A14 0%, #151821 100%)",
    accent: "#EA7600",
    textColor: "#FFA24C",
    borderColor: "rgba(234, 118, 0, 0.45)",
    motif: "blender",
  },

  // === 右翼 (Right Wing) ===
  {
    id: "gpt",
    code: "GPT",
    name: "GPT",
    tagline: "脚本大纲 · 视觉提示词",
    kind: "ai",
    href: "/tutorials",
    x: 92,
    y: 30,
    w: 92,
    h: 88,
    rotate: -10,
    depth: 3,
    floatAmp: -11,
    floatDur: 6.5,
    floatDelay: -0.4,
    bg: "linear-gradient(145deg, #12141A 0%, #090B0E 100%)",
    accent: "#FFFFFF",
    textColor: "#FFFFFF",
    borderColor: "rgba(255, 255, 255, 0.3)",
    motif: "gpt",
  },
  {
    id: "figma",
    code: "Fg",
    name: "Figma",
    tagline: "展板网格 · 作品集协作",
    kind: "design",
    href: "/software",
    x: 82,
    y: 42,
    w: 82,
    h: 82,
    rotate: 8,
    depth: 2,
    floatAmp: -8,
    floatDur: 7.5,
    floatDelay: -2.3,
    bg: "linear-gradient(145deg, #1E1E24 0%, #121216 100%)",
    accent: "#A259FF",
    textColor: "#F4F4F5",
    borderColor: "rgba(162, 89, 255, 0.45)",
    motif: "figma",
  },
  {
    id: "midjourney",
    code: "MJ",
    name: "Midjourney",
    tagline: "氛围概念 · 风格探索",
    kind: "ai",
    href: "/tutorials",
    x: 93,
    y: 56,
    w: 86,
    h: 84,
    rotate: 13,
    depth: 2,
    floatAmp: -9,
    floatDur: 7.3,
    floatDelay: -1.7,
    bg: "linear-gradient(145deg, #0D1633 0%, #172554 100%)",
    accent: "#60A5FA",
    textColor: "#E0F2FE",
    borderColor: "rgba(96, 165, 250, 0.48)",
    motif: "midjourney",
  },
  {
    id: "photopea",
    code: "Pea",
    name: "Photopea",
    tagline: "网页免费 PS · 直出 PSD",
    kind: "design",
    href: "/software",
    x: 81,
    y: 66,
    w: 78,
    h: 76,
    rotate: -11,
    depth: 1,
    floatAmp: -7,
    floatDur: 8.1,
    floatDelay: -3.1,
    bg: "linear-gradient(145deg, #0F5257 0%, #0A2E36 100%)",
    accent: "#2DD4BF",
    textColor: "#99F6E4",
    borderColor: "rgba(45, 212, 191, 0.45)",
    motif: "photopea",
  },

  // === 底弧 (Bottom Arc) ===
  {
    id: "krita",
    code: "Kr",
    name: "Krita",
    tagline: "开源插画 · 服装手绘",
    kind: "design",
    href: "/software",
    x: 9,
    y: 83,
    w: 84,
    h: 82,
    rotate: 8,
    depth: 2,
    floatAmp: -9,
    floatDur: 7.0,
    floatDelay: -2.0,
    mobileVisible: true,
    bg: "linear-gradient(135deg, #2D1242 0%, #1B1E4B 100%)",
    accent: "#F472B6",
    textColor: "#FBCFE8",
    borderColor: "rgba(244, 114, 182, 0.45)",
    motif: "krita",
  },
  {
    id: "comfyui",
    code: "Node",
    name: "ComfyUI",
    tagline: "节点工作流 · 精准控图",
    kind: "ai",
    href: "/tutorials",
    x: 24,
    y: 86,
    w: 88,
    h: 78,
    rotate: -6,
    depth: 3,
    floatAmp: -10,
    floatDur: 6.7,
    floatDelay: -0.6,
    mobileVisible: true,
    bg: "linear-gradient(145deg, #141923 0%, #0C1017 100%)",
    accent: "#38BDF8",
    textColor: "#BAE6FD",
    borderColor: "rgba(56, 189, 248, 0.45)",
    motif: "comfyui",
  },
  {
    id: "davinci",
    code: "Dr",
    name: "DaVinci",
    tagline: "电影调色 · 免费剪辑",
    kind: "design",
    href: "/software",
    x: 40,
    y: 89,
    w: 76,
    h: 74,
    rotate: 7,
    depth: 1,
    floatAmp: -7,
    floatDur: 8.4,
    floatDelay: -2.8,
    bg: "linear-gradient(145deg, #171A24 0%, #0E1017 100%)",
    accent: "#FB7185",
    textColor: "#F8FAFC",
    borderColor: "rgba(251, 113, 133, 0.4)",
    motif: "davinci",
  },
  {
    id: "sora",
    code: "Sora",
    name: "Sora",
    tagline: "文生视频 · 镜头推演",
    kind: "ai",
    href: "/tutorials",
    x: 59,
    y: 89,
    w: 80,
    h: 74,
    rotate: -8,
    depth: 1,
    floatAmp: -8,
    floatDur: 7.9,
    floatDelay: -1.5,
    bg: "linear-gradient(135deg, #E0F2FE 0%, #DDD6FE 100%)",
    accent: "#4F46E5",
    textColor: "#1E1B4B",
    borderColor: "rgba(79, 70, 229, 0.35)",
    motif: "sora",
  },
  {
    id: "cursor",
    code: "Cur",
    name: "Cursor",
    tagline: "AI 交互原型 · 作品集网站",
    kind: "ai",
    href: "/tools",
    x: 74,
    y: 85,
    w: 86,
    h: 80,
    rotate: 9,
    depth: 3,
    floatAmp: -10,
    floatDur: 6.3,
    floatDelay: -1.1,
    mobileVisible: true,
    bg: "linear-gradient(145deg, #18181B 0%, #09090B 100%)",
    accent: "#E4E4E7",
    textColor: "#FAFAFA",
    borderColor: "rgba(228, 228, 231, 0.35)",
    motif: "cursor",
  },
  {
    id: "inkscape",
    code: "Ink",
    name: "Inkscape",
    tagline: "无损矢量 · SVG 临摹",
    kind: "design",
    href: "/software",
    x: 90,
    y: 82,
    w: 84,
    h: 82,
    rotate: -9,
    depth: 2,
    floatAmp: -9,
    floatDur: 7.2,
    floatDelay: -2.5,
    mobileVisible: true,
    bg: "linear-gradient(145deg, #272B36 0%, #12151C 100%)",
    accent: "#E2E8F0",
    textColor: "#F8FAFC",
    borderColor: "rgba(226, 232, 240, 0.35)",
    motif: "inkscape",
  },
];

const INLINE_SHOWCASE_PAIRS = [
  {
    label: "设计工具",
    left: { code: "Ps", bg: "#001E36", color: "#31A8FF" },
    right: { code: "CAD", bg: "#24151B", color: "#FF6B6B" },
  },
  {
    label: "AI 引擎",
    left: { code: "豆包", bg: "#DCEEFF", color: "#1D4ED8" },
    right: { code: "即梦", bg: "#1F1347", color: "#38BDF8" },
  },
  {
    label: "大模型",
    left: { code: "Claude", bg: "#F5E6D6", color: "#C25E3A" },
    right: { code: "GPT", bg: "#111318", color: "#34D399" },
  },
  {
    label: "动效剪辑",
    left: { code: "Ae", bg: "#14043D", color: "#D291FF" },
    right: { code: "Pr", bg: "#0B0245", color: "#9999FF" },
  },
];

const SEARCH_PLACEHOLDERS = [
  "搜索 PS / Photopea 免费平替...",
  "搜索 豆包 / 即梦 AI 实战工作流...",
  "搜索 PR / AE / CAD / DW 效率技巧...",
  "搜索 Claude / GPT 设计提示词...",
];

/** 卡片内部专属微图形纹理（让每张软件/AI卡片都有辨识度） */
function CardMotifArt({ card }: { card: FloatingToolCard }) {
  switch (card.motif) {
    case "cad":
      return (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M0 25H100M0 50H100M0 75H100M25 0V100M50 0V100M75 0V100"
            stroke="#FF6B6B"
            strokeWidth="0.6"
          />
          <circle cx="76" cy="24" r="14" stroke="#FF6B6B" strokeWidth="1" />
          <path d="M76 6V42M58 24H94" stroke="#FF6B6B" strokeWidth="0.8" />
        </svg>
      );
    case "pr":
      return (
        <svg
          className="pointer-events-none absolute inset-x-2 bottom-2.5 h-3.5 opacity-60"
          viewBox="0 0 80 14"
          fill="none"
        >
          <rect x="0" y="2" width="24" height="4" rx="2" fill="#9999FF" />
          <rect x="28" y="2" width="38" height="4" rx="2" fill="#6366F1" />
          <rect x="10" y="8" width="44" height="4" rx="2" fill="#A5B4FC" />
          <rect x="58" y="8" width="20" height="4" rx="2" fill="#9999FF" />
        </svg>
      );
    case "ae":
      return (
        <svg
          className="pointer-events-none absolute right-2 top-2 h-5 w-5 opacity-65"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M12 3L21 12L12 21L3 12L12 3Z"
            stroke="#D291FF"
            strokeWidth="1.8"
          />
          <circle cx="12" cy="12" r="2.2" fill="#D291FF" />
        </svg>
      );
    case "dw":
      return (
        <span className="pointer-events-none absolute right-2.5 top-2 font-mono text-[10px] font-semibold tracking-tight text-[#47D16C]/70">
          {"</>"}
        </span>
      );
    case "doubao":
      return (
        <svg
          className="pointer-events-none absolute right-2 top-2 h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle cx="10" cy="12" r="5" fill="#3B82F6" fillOpacity="0.28" />
          <circle cx="15" cy="10" r="3.5" fill="#2563EB" fillOpacity="0.7" />
        </svg>
      );
    case "jimeng":
      return (
        <svg
          className="pointer-events-none absolute right-2 top-2 h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M12 2C12.7 7.3 16.7 11.3 22 12C16.7 12.7 12.7 16.7 12 22C11.3 16.7 7.3 12.7 2 12C7.3 11.3 11.3 7.3 12 2Z"
            fill="url(#jm-star)"
          />
          <defs>
            <linearGradient id="jm-star" x1="2" y1="2" x2="22" y2="22">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#F472B6" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "claude":
      return (
        <svg
          className="pointer-events-none absolute right-2 top-2 h-5 w-5 text-[#D97757]"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M12 2.5V21.5M2.5 12H21.5M5.3 5.3L18.7 18.7M18.7 5.3L5.3 18.7"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "gpt":
    case "aigpt":
      return (
        <svg
          className="pointer-events-none absolute right-2 top-2 h-5 w-5 opacity-75"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            cx="12"
            cy="12"
            r="7.5"
            stroke={card.accent}
            strokeWidth="1.4"
            strokeDasharray="3.5 2.5"
          />
          <circle cx="12" cy="12" r="2.6" fill={card.accent} />
        </svg>
      );
    case "comfyui":
      return (
        <svg
          className="pointer-events-none absolute inset-x-2 bottom-2 h-4 opacity-60"
          viewBox="0 0 70 16"
          fill="none"
        >
          <circle cx="8" cy="8" r="3" fill="#38BDF8" />
          <path
            d="M11 8C24 8 28 3 40 8C48 11 54 8 62 8"
            stroke="#38BDF8"
            strokeWidth="1.3"
          />
          <circle cx="62" cy="8" r="3" fill="#818CF8" />
        </svg>
      );
    case "figma":
      return (
        <div className="pointer-events-none absolute right-2.5 top-2.5 flex gap-0.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F24E1E]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#A259FF]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#0ACF83]" />
        </div>
      );
    default:
      return (
        <span
          className="pointer-events-none absolute right-2.5 top-2.5 h-2 w-2 rounded-full opacity-75"
          style={{ backgroundColor: card.accent }}
        />
      );
  }
}

export function CosmosStudioHero() {
  const heroRef = useRef<HTMLElement>(null);
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeFilter, setActiveFilter] = useState<"all" | ToolKind>("all");
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [pairIndex, setPairIndex] = useState(0);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  // Rotate inline title mini-cards & search placeholder like Cosmos
  useEffect(() => {
    const id = window.setInterval(() => {
      setPairIndex((prev) => (prev + 1) % INLINE_SHOWCASE_PAIRS.length);
      setPlaceholderIndex((prev) => (prev + 1) % SEARCH_PLACEHOLDERS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  // Smooth 60fps pointer parallax values (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.6 });

  // Three parallax depth layers
  const layer1X = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const layer1Y = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const layer2X = useTransform(smoothX, [-0.5, 0.5], [26, -26]);
  const layer2Y = useTransform(smoothY, [-0.5, 0.5], [20, -20]);
  const layer3X = useTransform(smoothX, [-0.5, 0.5], [42, -42]);
  const layer3Y = useTransform(smoothY, [-0.5, 0.5], [30, -30]);

  // Subtle radial expansion on scroll (Cosmos scroll feel)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const ringScale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const ringOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Live search across floating tools + software library + tutorials
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matchedTools = FLOATING_CARDS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q)
    ).map((c) => ({
      id: `tool-${c.id}`,
      badge: c.kind === "design" ? "设计工具" : "AI 工具",
      title: `${c.name}（${c.code}）`,
      subtitle: c.tagline,
      href: c.href,
    }));

    const matchedSoftware = SOFTWARE_LIST.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.replaces.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q)
    ).map((s) => ({
      id: `sw-${s.id}`,
      badge: s.license,
      title: s.name,
      subtitle: `${s.replaces} · ${s.subtitle}`,
      href: "/software",
    }));

    const matchedTutorials = TUTORIAL_LIST.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.softwareUsed.some((x) => x.toLowerCase().includes(q)) ||
        t.aiTools.some((x) => x.toLowerCase().includes(q))
    ).map((t) => ({
      id: `tut-${t.slug}`,
      badge: "实战干货",
      title: t.title,
      subtitle: t.subtitle,
      href: `/tutorials/${t.slug}`,
    }));

    return [...matchedTools, ...matchedSoftware, ...matchedTutorials].slice(0, 6);
  }, [query]);

  const currentPair = INLINE_SHOWCASE_PAIRS[pairIndex];

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative -mt-6 flex min-h-[calc(100svh-4.5rem)] w-full flex-col items-center justify-center overflow-hidden px-4 pb-14 pt-6 sm:min-h-[720px] sm:px-6"
    >
      {/* Subtle Cosmos Gallery Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(56%_50%_at_50%_48%,rgba(255,255,255,0.82)_0%,rgba(255,255,255,0.22)_58%,transparent_100%)] dark:bg-[radial-gradient(56%_50%_at_50%_48%,rgba(16,24,46,0.58)_0%,transparent_75%)]"
      />

      {/* === 3-Layer Floating Cosmos Card Field === */}
      <motion.div
        style={{ scale: ringScale, opacity: ringOpacity }}
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
      >
        {([1, 2, 3] as const).map((depth) => {
          const x = depth === 1 ? layer1X : depth === 2 ? layer2X : layer3X;
          const y = depth === 1 ? layer1Y : depth === 2 ? layer2Y : layer3Y;
          const cardsInLayer = FLOATING_CARDS.filter((c) => c.depth === depth);

          return (
            <motion.div
              key={depth}
              style={{ x, y }}
              className="absolute inset-0"
            >
              {cardsInLayer.map((card) => {
                const isHovered = hoveredCardId === card.id;
                const isDimmed =
                  activeFilter !== "all" && card.kind !== activeFilter;

                return (
                  <div
                    key={card.id}
                    style={{
                      left: `${card.x}%`,
                      top: `${card.y}%`,
                      zIndex: isHovered ? 40 : depth * 5,
                    }}
                    className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
                      card.mobileVisible ? "block" : "hidden lg:block"
                    }`}
                  >
                    <Link
                      href={card.href}
                      onMouseEnter={() => setHoveredCardId(card.id)}
                      onMouseLeave={() => setHoveredCardId(null)}
                      onClick={(e) => {
                        if (query.trim().length > 0) return;
                        // Allow direct jump; keep smooth
                        void e;
                      }}
                      style={
                        {
                          width: `${card.w}px`,
                          height: `${card.h}px`,
                          background: card.bg,
                          borderColor: card.borderColor,
                          "--card-rot": `${card.rotate}deg`,
                          "--float-amp": `${card.floatAmp}px`,
                          "--float-dur": `${card.floatDur}s`,
                          "--float-delay": `${card.floatDelay}s`,
                          "--rot-amp": `${card.depth === 3 ? 2.2 : 1.4}deg`,
                        } as React.CSSProperties
                      }
                      className={`cosmos-float-card group relative flex flex-col justify-between overflow-hidden rounded-[20px] border p-2.5 shadow-[0_14px_34px_-12px_rgba(12,20,38,0.28)] transition-[transform,opacity,filter,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:!scale-[1.16] hover:!opacity-100 hover:!blur-0 hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.42)] sm:rounded-[22px] sm:p-3 ${
                        isDimmed
                          ? "opacity-20 grayscale-[60%]"
                          : depth === 1
                            ? "opacity-75 blur-[0.4px]"
                            : depth === 2
                              ? "opacity-92"
                              : "opacity-100"
                      }`}
                    >
                      {/* Top glass specular highlight */}
                      <span className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/22 via-transparent to-black/15" />

                      {/* Custom per-tool artwork motif */}
                      <CardMotifArt card={card} />

                      {/* Category micro-dot */}
                      <div className="relative z-10 flex items-center justify-between">
                        <span
                          className="rounded-full px-1.5 py-0.5 text-[9px] font-semibold tracking-wide"
                          style={{
                            backgroundColor: "rgba(255,255,255,0.12)",
                            color: card.textColor,
                          }}
                        >
                          {card.kind === "design" ? "设计" : "AI"}
                        </span>
                      </div>

                      {/* Tool Code & Name */}
                      <div className="relative z-10">
                        <div
                          className="font-bold leading-none tracking-tight"
                          style={{
                            color: card.textColor,
                            fontSize:
                              card.code.length > 3 ? "0.95rem" : "1.35rem",
                          }}
                        >
                          {card.code}
                        </div>
                        <div
                          className="mt-1 truncate text-[10px] font-medium opacity-80"
                          style={{ color: card.textColor }}
                        >
                          {card.name}
                        </div>
                      </div>
                    </Link>

                    {/* Hover Popover Caption */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.94 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.94 }}
                          transition={{ duration: 0.18, ease: APPLE_EASE }}
                          className="pointer-events-none absolute left-1/2 top-full z-50 mt-2.5 w-max -translate-x-1/2 rounded-full bg-[var(--text-primary)] px-3 py-1 text-[11px] font-medium text-[var(--bg-base)] shadow-xl"
                        >
                          {card.name} · {card.tagline}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          );
        })}
      </motion.div>

      {/* === Central Cosmos Focus Area === */}
      <div className="relative z-30 mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        {/* Brand Rosette Pill (Replaces Cosmos / Muse Logo) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: APPLE_EASE }}
          className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
        >
          <StudioBrandLogo className="h-4 w-4" colorful />
          <span className="font-semibold tracking-tight text-[var(--text-primary)]">
            新画室 ATELIER.AI
          </span>
          <span className="h-3 w-px bg-black/15 dark:bg-white/15" />
          <span>PS · PR · AE · CAD · 豆包 · 即梦 · Claude · GPT</span>
        </motion.div>

        {/* Cosmos-Style Centered Display Headline with Rotating Mini-Cards */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: APPLE_EASE }}
          className="mt-6 text-balance text-[2.35rem] font-bold leading-[1.14] tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl md:text-[3.75rem]"
        >
          找到你的下一个
          <br />
          <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <span className="text-liquid-highlight">AI × 设计</span>
            <span>新画室</span>

            {/* Inline Rotating Dual Mini-Cards (Signature Cosmos Detail) */}
            <span className="relative inline-flex h-11 w-[74px] items-center justify-center align-middle sm:h-12 sm:w-[82px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={pairIndex}
                  initial={{ opacity: 0, y: 8, scale: 0.88 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.88 }}
                  transition={{ duration: 0.35, ease: APPLE_EASE }}
                  className="inline-flex items-center"
                >
                  <span
                    style={{
                      backgroundColor: currentPair.left.bg,
                      color: currentPair.left.color,
                    }}
                    className="flex h-9 w-9 -rotate-6 items-center justify-center rounded-xl border border-black/10 text-[11px] font-bold shadow-md sm:h-10 sm:w-10 sm:text-xs"
                  >
                    {currentPair.left.code}
                  </span>
                  <span
                    style={{
                      backgroundColor: currentPair.right.bg,
                      color: currentPair.right.color,
                    }}
                    className="-ml-2.5 flex h-9 w-9 rotate-6 items-center justify-center rounded-xl border border-black/10 text-[11px] font-bold shadow-lg sm:h-10 sm:w-10 sm:text-xs"
                  >
                    {currentPair.right.code}
                  </span>
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </motion.h1>

        {/* Concise Manifesto Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: APPLE_EASE }}
          className="mt-4 max-w-lg text-balance text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
        >
          软件只是画笔，
          <strong className="font-semibold text-[var(--text-primary)]">
            AI 才是新画室
          </strong>
          。打通传统设计软件与前沿 AI 工具，把 3 天作业压缩到 3 小时。
        </motion.p>

        {/* === Cosmos Signature Center Pill Search Bar === */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: APPLE_EASE }}
          className="relative mt-7 w-full max-w-[490px]"
        >
          <div
            className={`glass-surface flex items-center gap-2.5 rounded-full py-2 pl-4 pr-2 transition-all duration-300 ${
              searchFocused
                ? "ring-2 ring-[var(--accent)]/40 shadow-[0_18px_44px_-14px_rgba(0,102,204,0.28)]"
                : "shadow-[0_14px_38px_-16px_rgba(15,28,56,0.18)]"
            }`}
          >
            <Search className="h-4 w-4 shrink-0 text-[var(--text-tertiary)]" />
            <input
              type="text"
              value={query}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={SEARCH_PLACEHOLDERS[placeholderIndex]}
              aria-label="搜索设计软件、AI 工具或实战教程"
              className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="清空搜索"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--text-tertiary)] hover:bg-black/5 hover:text-[var(--text-primary)] dark:hover:bg-white/10"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            {/* Right Spectrum Emblem Button (Replaces Cosmos's 8-Dot Rainbow Circle) */}
            <button
              type="button"
              onClick={() =>
                setActiveFilter((prev) =>
                  prev === "all"
                    ? "design"
                    : prev === "design"
                      ? "ai"
                      : "all"
                )
              }
              title="点击切换高亮：全部 / 设计软件 / AI 工具"
              aria-label="切换高亮分类"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/85 shadow-sm ring-1 ring-black/5 transition-transform hover:scale-105 active:scale-95 dark:bg-white/10 dark:ring-white/15"
            >
              <StudioBrandLogo className="h-5 w-5" colorful />
            </button>
          </div>

          {/* Instant Search Dropdown */}
          <AnimatePresence>
            {searchFocused && query.trim().length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.18, ease: APPLE_EASE }}
                className="glass-active absolute inset-x-0 top-full z-50 mt-2.5 overflow-hidden rounded-3xl p-2 text-left"
              >
                {searchResults.length > 0 ? (
                  <div className="flex flex-col gap-1">
                    {searchResults.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        className="flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 transition-colors hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
                              {item.badge}
                            </span>
                            <span className="truncate text-sm font-medium text-[var(--text-primary)]">
                              {item.title}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                            {item.subtitle}
                          </p>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-tertiary)]" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-5 text-center text-xs text-[var(--text-secondary)]">
                    未找到「{query}」，试试搜 PS、CAD、豆包、即梦、Claude 或
                    Blender
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Highlight Filter Pills for the Floating Universe */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: APPLE_EASE }}
          className="mt-4 flex flex-wrap items-center justify-center gap-1.5"
        >
          {(
            [
              { key: "all", label: "全部星图", icon: null },
              { key: "design", label: "设计软件 · PS/PR/AE/CAD/DW", icon: Layers },
              { key: "ai", label: "AI 工具 · 豆包/即梦/Claude/GPT", icon: Sparkles },
            ] as const
          ).map((chip) => {
            const active = activeFilter === chip.key;
            const Icon = chip.icon;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => setActiveFilter(chip.key)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition-all ${
                  active
                    ? "bg-[var(--text-primary)] text-[var(--bg-base)] shadow-sm"
                    : "glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {Icon && <Icon className="h-3 w-3" />}
                {chip.label}
              </button>
            );
          })}
        </motion.div>

        {/* Primary Cosmos-Style Dark Pill CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: APPLE_EASE }}
          className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:flex-row"
        >
          <motion.div whileTap={TAP_FEEDBACK_PILL}>
            <Link
              href="/software"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-7 text-sm font-medium text-[var(--bg-base)] shadow-lg transition-opacity hover:opacity-90"
            >
              进入免费设计软件库
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
          <motion.div whileTap={TAP_FEEDBACK_PILL}>
            <Link
              href="/tutorials"
              className="glass-surface glass-surface-interactive inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-6 text-sm font-medium text-[var(--text-primary)]"
            >
              看 AI×设计 实战干货
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Cosmos Down-Chevron Cue */}
      <motion.a
        href="#workflow-compare"
        aria-label="向下查看 AI 协同工作流对比"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="glass-pill absolute bottom-4 left-1/2 z-30 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full text-[var(--text-secondary)] transition-transform hover:translate-y-0.5 hover:text-[var(--text-primary)]"
      >
        <ChevronDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
