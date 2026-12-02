"use client";

import Link from "next/link";
import React, { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, ChevronDown, X } from "lucide-react";
import { SOFTWARE_LIST } from "@/data/software";
import { TUTORIAL_LIST } from "@/data/tutorials";
import { APPLE_EASE } from "@/lib/motion";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const logoUrl = (file: string) => `${BASE_PATH}/logos/${file}`;

interface SpaceFlyTile {
  id: string;
  file: string;
  fullBleed?: boolean;
  /** Angle in degrees around center */
  angle: number;
  /** Starting XY offset deep in Z (-1360px) in vw/vh */
  r0X: number;
  r0Y: number;
  /** Ending XY offset near viewer (+440px) in vw/vh */
  r1X: number;
  r1Y: number;
  /** Base tile size in px */
  size: number;
  rot: number;
  dur: number;
  /** Phase offset 0..1 */
  phase: number;
  /** Peak opacity (subtle depth variation) */
  peak: number;
}

/**
 * 22 枚官方真实软件与 AI 工具矢量 Logo：
 * 采用 SpaceDesign 同款 CSS 3D Z 轴纵深飞出（perspective: 1120px, Z: -1360px → +440px），
 * 从中心柔雾深处由远及近、自带透视加速感滑出画面，纯氛围展示（不可点击、无跳转、无文字角标）。
 */
const SPACE_FLY_TILES: SpaceFlyTile[] = [
  { id: "ps", file: "photoshop.svg", fullBleed: true, angle: 204, r0X: 14, r0Y: 12, r1X: 52, r1Y: 44, size: 84, rot: -6, dur: 24, phase: 0.56, peak: 0.96 },
  { id: "doubao", file: "doubao.svg", angle: 236, r0X: 12, r0Y: 14, r1X: 42, r1Y: 48, size: 78, rot: 4, dur: 26, phase: 0.36, peak: 0.92 },
  { id: "cad", file: "autocad.svg", angle: 268, r0X: 8, r0Y: 15, r1X: 28, r1Y: 50, size: 74, rot: -3, dur: 23, phase: 0.72, peak: 0.88 },
  { id: "claude", file: "claude.svg", angle: 296, r0X: 11, r0Y: 14, r1X: 40, r1Y: 48, size: 82, rot: 5, dur: 25, phase: 0.46, peak: 0.95 },
  { id: "pr", file: "premiere.svg", fullBleed: true, angle: 324, r0X: 14, r0Y: 13, r1X: 48, r1Y: 46, size: 76, rot: -5, dur: 27, phase: 0.24, peak: 0.92 },
  { id: "jimeng", file: "jimeng.svg", angle: 348, r0X: 16, r0Y: 10, r1X: 54, r1Y: 36, size: 86, rot: 6, dur: 24, phase: 0.64, peak: 0.96 },
  { id: "dw", file: "dreamweaver.svg", fullBleed: true, angle: 12, r0X: 16, r0Y: 9, r1X: 54, r1Y: 34, size: 76, rot: -6, dur: 28, phase: 0.42, peak: 0.90 },
  { id: "openai", file: "openai.svg", angle: 36, r0X: 15, r0Y: 12, r1X: 50, r1Y: 44, size: 82, rot: 4, dur: 24, phase: 0.78, peak: 0.96 },
  { id: "figma", file: "figma.svg", angle: 60, r0X: 12, r0Y: 14, r1X: 44, r1Y: 48, size: 74, rot: -4, dur: 26, phase: 0.18, peak: 0.90 },
  { id: "midjourney", file: "midjourney.svg", angle: 86, r0X: 8, r0Y: 16, r1X: 30, r1Y: 50, size: 76, rot: 3, dur: 25, phase: 0.58, peak: 0.88 },
  { id: "ae", file: "aftereffects.svg", fullBleed: true, angle: 112, r0X: 12, r0Y: 15, r1X: 42, r1Y: 49, size: 80, rot: -5, dur: 23, phase: 0.34, peak: 0.95 },
  { id: "deepseek", file: "deepseek.svg", angle: 136, r0X: 14, r0Y: 13, r1X: 48, r1Y: 46, size: 74, rot: 5, dur: 27, phase: 0.68, peak: 0.90 },
  { id: "illustrator", file: "illustrator.svg", fullBleed: true, angle: 160, r0X: 16, r0Y: 11, r1X: 52, r1Y: 40, size: 78, rot: -4, dur: 24, phase: 0.22, peak: 0.94 },
  { id: "kimi", file: "kimi.svg", angle: 184, r0X: 16, r0Y: 8, r1X: 54, r1Y: 30, size: 72, rot: 4, dur: 26, phase: 0.50, peak: 0.88 },
  // 错峰第二层（保持 3D 纵深层次绵密且不拥挤）
  { id: "blender", file: "blender.svg", angle: 220, r0X: 13, r0Y: 13, r1X: 48, r1Y: 46, size: 72, rot: 5, dur: 28, phase: 0.08, peak: 0.85 },
  { id: "gemini", file: "gemini.svg", angle: 252, r0X: 10, r0Y: 15, r1X: 36, r1Y: 49, size: 70, rot: -4, dur: 25, phase: 0.88, peak: 0.86 },
  { id: "sora", file: "sora.svg", angle: 310, r0X: 12, r0Y: 14, r1X: 44, r1Y: 48, size: 72, rot: 4, dur: 24, phase: 0.04, peak: 0.86 },
  { id: "cursor", file: "cursor.svg", angle: 358, r0X: 16, r0Y: 8, r1X: 54, r1Y: 28, size: 72, rot: -3, dur: 27, phase: 0.14, peak: 0.86 },
  { id: "comfyui", file: "comfyui.svg", angle: 48, r0X: 14, r0Y: 13, r1X: 48, r1Y: 46, size: 70, rot: 5, dur: 26, phase: 0.52, peak: 0.84 },
  { id: "davinci", file: "davinci.svg", angle: 98, r0X: 10, r0Y: 16, r1X: 34, r1Y: 50, size: 70, rot: -4, dur: 29, phase: 0.84, peak: 0.85 },
  { id: "krita", file: "krita.svg", angle: 148, r0X: 15, r0Y: 12, r1X: 50, r1Y: 42, size: 72, rot: 4, dur: 26, phase: 0.94, peak: 0.86 },
  { id: "inkscape", file: "inkscape.svg", angle: 194, r0X: 16, r0Y: 10, r1X: 54, r1Y: 36, size: 70, rot: -5, dur: 28, phase: 0.80, peak: 0.84 },
];

const SEARCH_PLACEHOLDERS = [
  "搜索 Photopea / Blender / 免费平替...",
  "搜索 展板转 PSD / AI 实战工作流...",
  "搜索 达芬奇 / Krita / Inkscape...",
];

export function CosmosStudioHero() {
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
    const id = window.setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % SEARCH_PLACEHOLDERS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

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
      href: `/software?focus=${encodeURIComponent(s.id)}`,
    }));

    const matchedTutorials = TUTORIAL_LIST.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.softwareUsed.some((x) => x.toLowerCase().includes(q)) ||
        t.aiTools.some((x) => x.toLowerCase().includes(q))
    ).map((t) => ({
      id: `tut-${t.slug}`,
      badge: "实战工作流",
      title: t.title,
      subtitle: t.subtitle,
      href: `/tutorials/${t.slug}`,
    }));

    return [...matchedSoftware, ...matchedTutorials].slice(0, 6);
  }, [query]);

  return (
    <section className="relative -mt-16 grid min-h-[100svh] max-h-[1100px] w-full place-items-center overflow-hidden px-4 pb-24 pt-20 sm:px-6 sm:pb-16 sm:pt-6">
      {/* === 1. True CSS 3D Z-Axis Depth Stage (SpaceDesign Perspective Tunnel) === */}
      <div
        aria-hidden="true"
        className="space-cosmos-stage pointer-events-none absolute inset-0 select-none"
      >
        {SPACE_FLY_TILES.map((tile, idx) => {
          const rad = (tile.angle * Math.PI) / 180;
          const cos = Math.cos(rad);
          const sin = Math.sin(rad);

          const x0 = `${(cos * tile.r0X).toFixed(2)}vw`;
          const y0 = `${(sin * tile.r0Y).toFixed(2)}vh`;
          const x1 = `${(cos * tile.r1X).toFixed(2)}vw`;
          const y1 = `${(sin * tile.r1Y).toFixed(2)}vh`;
          const xRest = `${(cos * tile.r1X * 0.62).toFixed(2)}vw`;
          const yRest = `${(sin * tile.r1Y * 0.62).toFixed(2)}vh`;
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
                  "--x0": x0,
                  "--y0": y0,
                  "--x1": x1,
                  "--y1": y1,
                  "--x-rest": xRest,
                  "--y-rest": yRest,
                  "--rot": `${tile.rot}deg`,
                  "--dur": `${tile.dur}s`,
                  "--delay": delay,
                  "--peak": tile.peak,
                } as React.CSSProperties
              }
              className={`space-fly-tile absolute left-1/2 top-1/2 items-center justify-center rounded-[20px] shadow-[0_18px_40px_-14px_rgba(24,24,24,0.16)] dark:shadow-[0_22px_48px_-14px_rgba(0,0,0,0.65)] ${
                idx >= 12 ? "hidden sm:flex" : "flex"
              } ${
                tile.fullBleed
                  ? "overflow-hidden ring-1 ring-black/[0.06] dark:ring-white/15"
                  : "border border-black/[0.07] bg-white p-4 dark:border-white/15 dark:bg-[#f8f9fb]"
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
      </div>

      {/* === 2. Dual-Layer Atmospheric Fog Veil (Responsive Mobile + Desktop) === */}
      <div
        aria-hidden="true"
        className="space-hero-veil pointer-events-none absolute inset-0 z-10"
      />

      {/* === 3. Architectural Centerpiece (Clean, Massive, Zero AI Gradient Clutter) === */}
      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center text-center sm:pt-6">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: APPLE_EASE }}
          className="text-balance text-[clamp(38px,10.5vw,88px)] font-bold leading-[1.06] tracking-[-0.045em] text-[var(--text-primary)] sm:leading-[1.03]"
        >
          你的 AI 设计
          <br />
          新画室
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: APPLE_EASE }}
          className="mt-4 max-w-[330px] text-balance text-sm leading-[1.65] text-[var(--text-secondary)] sm:mt-5 sm:max-w-[460px] sm:text-base"
        >
          合规免费的设计软件、AI 创作引擎与实测工作流，收在一处，把 3 天作业压缩到 3 小时。
        </motion.p>

        {/* Clean Architectural Search Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease: APPLE_EASE }}
          className="relative mt-6 w-full max-w-[440px] sm:mt-7"
        >
          <div
            className={`flex h-11 items-center gap-2.5 rounded-full border bg-[var(--surface)] px-4 transition-all duration-200 ${
              searchFocused
                ? "border-[var(--line-strong)] shadow-[0_12px_32px_-12px_rgba(24,24,24,0.14)]"
                : "border-[var(--line)] shadow-[0_6px_20px_-12px_rgba(24,24,24,0.1)]"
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
              className="w-full bg-transparent text-base text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="清空搜索"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[var(--text-tertiary)] hover:bg-[var(--surface-soft)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <AnimatePresence>
            {searchFocused && query.trim().length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.18, ease: APPLE_EASE }}
                className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1.5 text-left shadow-[0_18px_48px_-14px_rgba(24,24,24,0.18)]"
              >
                {searchResults.length > 0 ? (
                  <div className="flex flex-col">
                    {searchResults.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[var(--surface-soft)]"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="rounded-md bg-[var(--surface-soft)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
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

        {/* Single Crisp Primary CTA + Fine Print (SpaceDesign Rhythm, no URL hash mutation) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: APPLE_EASE }}
          className="mt-5 flex flex-col items-center"
        >
          <button
            type="button"
            onClick={() =>
              document
                .getElementById("plaza")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--text-primary)] px-7 text-sm font-medium text-[var(--bg-base)] transition-all hover:-translate-y-px hover:opacity-90 active:scale-[0.98]"
          >
            免费探索软件与 AI 广场
          </button>
          <p className="mt-3 max-w-[300px] text-balance text-xs leading-relaxed text-[var(--text-tertiary)] sm:max-w-none">
            官方免费 · 教育版 · 开源 · Win / macOS / Web
          </p>
        </motion.div>
      </div>

      {/* Bottom 40px Circular Scroll-Down Hint (Matches SpaceDesign, no URL hash mutation) */}
      <button
        type="button"
        onClick={() =>
          document
            .getElementById("plaza")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        aria-label="向下浏览素材与工具广场"
        className="space-bob absolute bottom-7 left-1/2 z-20 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text-secondary)] shadow-sm transition-colors hover:border-[var(--line-strong)] hover:text-[var(--text-primary)]"
      >
        <ChevronDown className="h-4 w-4" />
      </button>
    </section>
  );
}
