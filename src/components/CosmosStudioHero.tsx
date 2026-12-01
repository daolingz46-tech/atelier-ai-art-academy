"use client";

import Link from "next/link";
import React, { useMemo, useRef, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Search, ArrowRight, ChevronDown, X } from "lucide-react";
import { SOFTWARE_LIST } from "@/data/software";
import { TUTORIAL_LIST } from "@/data/tutorials";
import { StudioBrandLogo } from "@/components/StudioBrandLogo";
import { APPLE_EASE, TAP_FEEDBACK_PILL } from "@/lib/motion";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const logoUrl = (file: string) => `${BASE_PATH}/logos/${file}`;

interface RadialLogoTile {
  id: string;
  name: string;
  file: string;
  /** True for full-bleed square icons like Adobe Ps/Pr/Ae/Ai/Dw */
  fullBleed?: boolean;
  /** Ray angle in degrees (0 = right, 90 = down, 180 = left, 270 = up) */
  angle: number;
  /** Outer radial reach in vw / vh */
  reachX: number;
  reachY: number;
  /** Tile size in px */
  size: number;
  /** Subtle tilt from start to end */
  rotStart: number;
  rotEnd: number;
  /** Expansion cycle duration (s) & phase offset (0..1) */
  dur: number;
  phase: number;
}

/**
 * 22 枚真实官方软件与 AI 工具矢量 Logo：
 * 沿 360° 径向射线从画面中心渐变淡入、由小到大平滑向外扩张，并在边缘自然消隐。
 * 纯视觉氛围层（不可点击、无跳转、无文字角标），完整还原 Cosmos 画廊感。
 */
const RADIAL_LOGOS: RadialLogoTile[] = [
  // 核心设计软件：PS / PR / AE / CAD / DW + Ai / Figma / Blender / DaVinci / Krita / Inkscape
  {
    id: "ps",
    name: "Photoshop",
    file: "photoshop.svg",
    fullBleed: true,
    angle: 205,
    reachX: 46,
    reachY: 42,
    size: 74,
    rotStart: -14,
    rotEnd: -6,
    dur: 25,
    phase: 0.62,
  },
  {
    id: "doubao",
    name: "豆包",
    file: "doubao.svg",
    angle: 238,
    reachX: 40,
    reachY: 46,
    size: 70,
    rotStart: 10,
    rotEnd: 4,
    dur: 27,
    phase: 0.44,
  },
  {
    id: "cad",
    name: "AutoCAD",
    file: "autocad.svg",
    angle: 266,
    reachX: 34,
    reachY: 48,
    size: 66,
    rotStart: -8,
    rotEnd: -3,
    dur: 24,
    phase: 0.78,
  },
  {
    id: "claude",
    name: "Claude",
    file: "claude.svg",
    angle: 294,
    reachX: 38,
    reachY: 47,
    size: 72,
    rotStart: 6,
    rotEnd: 12,
    dur: 26,
    phase: 0.52,
  },
  {
    id: "pr",
    name: "Premiere Pro",
    file: "premiere.svg",
    fullBleed: true,
    angle: 322,
    reachX: 44,
    reachY: 44,
    size: 68,
    rotStart: -11,
    rotEnd: -4,
    dur: 28,
    phase: 0.31,
  },
  {
    id: "jimeng",
    name: "即梦",
    file: "jimeng.svg",
    angle: 346,
    reachX: 48,
    reachY: 40,
    size: 76,
    rotStart: 12,
    rotEnd: 5,
    dur: 24,
    phase: 0.68,
  },
  {
    id: "dw",
    name: "Dreamweaver",
    file: "dreamweaver.svg",
    fullBleed: true,
    angle: 12,
    reachX: 48,
    reachY: 36,
    size: 68,
    rotStart: -9,
    rotEnd: -15,
    dur: 29,
    phase: 0.48,
  },
  {
    id: "openai",
    name: "ChatGPT",
    file: "openai.svg",
    angle: 36,
    reachX: 46,
    reachY: 42,
    size: 74,
    rotStart: 8,
    rotEnd: 16,
    dur: 25,
    phase: 0.82,
  },
  {
    id: "figma",
    name: "Figma",
    file: "figma.svg",
    angle: 58,
    reachX: 42,
    reachY: 45,
    size: 66,
    rotStart: -10,
    rotEnd: -4,
    dur: 27,
    phase: 0.24,
  },
  {
    id: "midjourney",
    name: "Midjourney",
    file: "midjourney.svg",
    angle: 82,
    reachX: 34,
    reachY: 48,
    size: 68,
    rotStart: 7,
    rotEnd: 2,
    dur: 26,
    phase: 0.64,
  },
  {
    id: "ae",
    name: "After Effects",
    file: "aftereffects.svg",
    fullBleed: true,
    angle: 108,
    reachX: 38,
    reachY: 48,
    size: 72,
    rotStart: -12,
    rotEnd: -5,
    dur: 24,
    phase: 0.41,
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    file: "deepseek.svg",
    angle: 132,
    reachX: 44,
    reachY: 45,
    size: 66,
    rotStart: 11,
    rotEnd: 5,
    dur: 28,
    phase: 0.74,
  },
  {
    id: "illustrator",
    name: "Illustrator",
    file: "illustrator.svg",
    fullBleed: true,
    angle: 156,
    reachX: 47,
    reachY: 40,
    size: 70,
    rotStart: -8,
    rotEnd: -14,
    dur: 25,
    phase: 0.28,
  },
  {
    id: "kimi",
    name: "Kimi",
    file: "kimi.svg",
    angle: 180,
    reachX: 48,
    reachY: 32,
    size: 64,
    rotStart: 9,
    rotEnd: 3,
    dur: 27,
    phase: 0.56,
  },
  // 第二波错峰径向波次（确保中心到外围始终疏密均衡）
  {
    id: "blender",
    name: "Blender",
    file: "blender.svg",
    angle: 222,
    reachX: 45,
    reachY: 44,
    size: 64,
    rotStart: 6,
    rotEnd: 13,
    dur: 29,
    phase: 0.14,
  },
  {
    id: "gemini",
    name: "Gemini",
    file: "gemini.svg",
    angle: 252,
    reachX: 37,
    reachY: 47,
    size: 62,
    rotStart: -7,
    rotEnd: -1,
    dur: 26,
    phase: 0.91,
  },
  {
    id: "sora",
    name: "Sora",
    file: "sora.svg",
    angle: 308,
    reachX: 42,
    reachY: 46,
    size: 64,
    rotStart: 8,
    rotEnd: 2,
    dur: 25,
    phase: 0.08,
  },
  {
    id: "cursor",
    name: "Cursor",
    file: "cursor.svg",
    angle: 358,
    reachX: 49,
    reachY: 34,
    size: 64,
    rotStart: -6,
    rotEnd: -12,
    dur: 28,
    phase: 0.19,
  },
  {
    id: "comfyui",
    name: "ComfyUI",
    file: "comfyui.svg",
    angle: 48,
    reachX: 44,
    reachY: 44,
    size: 62,
    rotStart: 10,
    rotEnd: 4,
    dur: 26,
    phase: 0.55,
  },
  {
    id: "davinci",
    name: "DaVinci Resolve",
    file: "davinci.svg",
    angle: 95,
    reachX: 35,
    reachY: 48,
    size: 62,
    rotStart: -9,
    rotEnd: -3,
    dur: 30,
    phase: 0.87,
  },
  {
    id: "krita",
    name: "Krita",
    file: "krita.svg",
    angle: 144,
    reachX: 46,
    reachY: 42,
    size: 64,
    rotStart: 7,
    rotEnd: 13,
    dur: 27,
    phase: 0.05,
  },
  {
    id: "inkscape",
    name: "Inkscape",
    file: "inkscape.svg",
    angle: 192,
    reachX: 48,
    reachY: 36,
    size: 62,
    rotStart: -10,
    rotEnd: -4,
    dur: 29,
    phase: 0.86,
  },
];

const INLINE_LOGO_PAIRS = [
  {
    left: { file: "photoshop.svg", alt: "Photoshop", fullBleed: true },
    right: { file: "jimeng.svg", alt: "即梦 AI", fullBleed: false },
  },
  {
    left: { file: "doubao.svg", alt: "豆包", fullBleed: false },
    right: { file: "aftereffects.svg", alt: "After Effects", fullBleed: true },
  },
  {
    left: { file: "claude.svg", alt: "Claude", fullBleed: false },
    right: { file: "autocad.svg", alt: "AutoCAD", fullBleed: false },
  },
  {
    left: { file: "openai.svg", alt: "ChatGPT", fullBleed: false },
    right: { file: "premiere.svg", alt: "Premiere Pro", fullBleed: true },
  },
];

const SEARCH_PLACEHOLDERS = [
  "搜索 PS / Photopea 免费平替...",
  "搜索 豆包 / 即梦 实战工作流...",
  "搜索 PR / AE / CAD / DW 教程...",
  "搜索 Claude / GPT 设计提效...",
];

export function CosmosStudioHero() {
  const heroRef = useRef<HTMLElement>(null);
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [pairIndex, setPairIndex] = useState(0);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPairIndex((prev) => (prev + 1) % INLINE_LOGO_PAIRS.length);
      setPlaceholderIndex((prev) => (prev + 1) % SEARCH_PLACEHOLDERS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  // Gentle, restrained spatial parallax following pointer
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 24, mass: 0.8 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 24, mass: 0.8 });
  const fieldX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const fieldY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Live search across software library + tutorials
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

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

    return [...matchedSoftware, ...matchedTutorials].slice(0, 6);
  }, [query]);

  const currentPair = INLINE_LOGO_PAIRS[pairIndex];

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative -mt-6 flex min-h-[calc(100svh-4.5rem)] w-full flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-6 sm:min-h-[740px] sm:px-6"
    >
      {/* === 1. Pure Atmospheric Radial-Expansion Logo Field (Non-Interactive) === */}
      <motion.div
        aria-hidden="true"
        style={{ x: fieldX, y: fieldY }}
        className="pointer-events-none absolute inset-0 select-none"
      >
        {RADIAL_LOGOS.map((tile) => {
          const rad = (tile.angle * Math.PI) / 180;
          const cos = Math.cos(rad);
          const sin = Math.sin(rad);

          // Emerge softly from inner halo (10% reach) and expand outward to perimeter (100% reach)
          const startX = `${(cos * tile.reachX * 0.14).toFixed(2)}vw`;
          const startY = `${(sin * tile.reachY * 0.14).toFixed(2)}vh`;
          const midX = `${(cos * tile.reachX * 0.65).toFixed(2)}vw`;
          const midY = `${(sin * tile.reachY * 0.65).toFixed(2)}vh`;
          const endX = `${(cos * tile.reachX).toFixed(2)}vw`;
          const endY = `${(sin * tile.reachY).toFixed(2)}vh`;
          const delay = `-${(tile.dur * tile.phase).toFixed(2)}s`;

          return (
            <div
              key={tile.id}
              style={
                {
                  width: `${tile.size}px`,
                  height: `${tile.size}px`,
                  marginLeft: `${-tile.size / 2}px`,
                  marginTop: `${-tile.size / 2}px`,
                  "--start-x": startX,
                  "--start-y": startY,
                  "--mid-x": midX,
                  "--mid-y": midY,
                  "--end-x": endX,
                  "--end-y": endY,
                  "--rot-start": `${tile.rotStart}deg`,
                  "--rot-mid": `${((tile.rotStart + tile.rotEnd) / 2).toFixed(1)}deg`,
                  "--rot-end": `${tile.rotEnd}deg`,
                  "--dur": `${tile.dur}s`,
                  "--delay": delay,
                } as React.CSSProperties
              }
              className={`cosmos-radial-tile absolute left-1/2 top-1/2 flex items-center justify-center rounded-[18px] shadow-[0_14px_34px_-14px_rgba(15,23,42,0.16)] sm:rounded-[20px] ${
                tile.fullBleed
                  ? "overflow-hidden ring-1 ring-black/[0.06] dark:ring-white/15"
                  : "border border-black/[0.06] bg-white/92 p-3.5 backdrop-blur-md dark:border-white/15 dark:bg-white/[0.92]"
              }`}
            >
              <img
                src={logoUrl(tile.file)}
                alt=""
                loading="eager"
                decoding="async"
                draggable={false}
                className={
                  tile.fullBleed
                    ? "h-full w-full object-cover"
                    : "h-full w-full object-contain"
                }
              />
            </div>
          );
        })}
      </motion.div>

      {/* === 2. Center Radial Atmospheric Veil (Blends Center Expansion Seamlessly Into Background) === */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_44%_38%_at_50%_50%,rgba(238,242,249,0.96)_0%,rgba(238,242,249,0.82)_42%,rgba(238,242,249,0.22)_74%,transparent_100%)] dark:bg-[radial-gradient(ellipse_44%_38%_at_50%_50%,rgba(6,9,17,0.96)_0%,rgba(6,9,17,0.82)_42%,rgba(6,9,17,0.22)_74%,transparent_100%)]"
      />

      {/* === 3. Restrained Cosmos Centerpiece === */}
      <div className="relative z-20 mx-auto flex w-full max-w-xl flex-col items-center text-center">
        {/* Clean Display Headline + Inline Rotating Real Logo Mini-Tiles */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: APPLE_EASE }}
          className="text-balance text-[2.4rem] font-bold leading-[1.15] tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl md:text-[3.75rem]"
        >
          找到你的下一个
          <br />
          <span className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2">
            <span>AI × 设计灵感</span>

            <span className="relative inline-flex h-11 w-[72px] items-center justify-center align-middle sm:h-12 sm:w-[78px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={pairIndex}
                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.9 }}
                  transition={{ duration: 0.35, ease: APPLE_EASE }}
                  className="inline-flex items-center"
                >
                  <span
                    className={`flex h-9 w-9 -rotate-6 items-center justify-center overflow-hidden rounded-xl border border-black/10 shadow-md sm:h-10 sm:w-10 ${
                      currentPair.left.fullBleed ? "" : "bg-white p-1.5"
                    }`}
                  >
                    <img
                      src={logoUrl(currentPair.left.file)}
                      alt={currentPair.left.alt}
                      className={
                        currentPair.left.fullBleed
                          ? "h-full w-full object-cover"
                          : "h-full w-full object-contain"
                      }
                    />
                  </span>
                  <span
                    className={`-ml-2.5 flex h-9 w-9 rotate-6 items-center justify-center overflow-hidden rounded-xl border border-black/10 shadow-lg sm:h-10 sm:w-10 ${
                      currentPair.right.fullBleed ? "" : "bg-white p-1.5"
                    }`}
                  >
                    <img
                      src={logoUrl(currentPair.right.file)}
                      alt={currentPair.right.alt}
                      className={
                        currentPair.right.fullBleed
                          ? "h-full w-full object-cover"
                          : "h-full w-full object-contain"
                      }
                    />
                  </span>
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </motion.h1>

        {/* Minimal Cosmos Pill Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: APPLE_EASE }}
          className="relative mt-8 w-full max-w-[460px]"
        >
          <div
            className={`flex items-center gap-2.5 rounded-full border border-black/[0.08] bg-white/92 py-2 pl-4 pr-2 shadow-[0_14px_38px_-16px_rgba(15,28,56,0.16)] backdrop-blur-xl transition-all duration-300 dark:border-white/15 dark:bg-white/[0.08] ${
              searchFocused
                ? "ring-2 ring-[var(--accent)]/35 shadow-[0_18px_44px_-14px_rgba(0,102,204,0.22)]"
                : ""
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
              aria-label="搜索免费设计软件或 AI 实战教程"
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
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black/[0.03] ring-1 ring-black/[0.05] dark:bg-white/10 dark:ring-white/10"
            >
              <StudioBrandLogo className="h-5 w-5" colorful />
            </span>
          </div>

          {/* Search Results Dropdown */}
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
                    未找到「{query}」，试试搜 Photopea、Blender、达芬奇或展板
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Single Restrained Cosmos Pill CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: APPLE_EASE }}
          className="mt-6 flex items-center justify-center"
        >
          <motion.div whileTap={TAP_FEEDBACK_PILL}>
            <Link
              href="/software"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-7 text-sm font-medium text-[var(--bg-base)] shadow-md transition-opacity hover:opacity-90"
            >
              免费进入新画室
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle Bottom Scroll Chevron */}
      <motion.a
        href="#workflow-compare"
        aria-label="向下查看 AI 协同工作流对比"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="absolute bottom-5 left-1/2 z-20 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full text-[var(--text-tertiary)] transition-colors hover:text-[var(--text-primary)]"
      >
        <ChevronDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
