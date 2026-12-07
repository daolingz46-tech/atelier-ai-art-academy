"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Coins, Layers, Film, Box, Palette } from "lucide-react";
import { TUTORIAL_LIST } from "@/data/tutorials";
import { logoUrl } from "@/components/CosmosStudioHero";
import { useLiquidSheen } from "@/components/useLiquidSheen";
import { APPLE_SPRING, APPLE_EASE } from "@/lib/motion";

const CATEGORIES = ["全部", "平面与展板", "数媒与视频", "产品与3D", "服装与插画"];

function TutorialVisualCover({
  slug,
  featured = false,
}: {
  slug: string;
  featured?: boolean;
}) {
  if (slug === "poster-to-editable-psd-svg") {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0e172a] via-[#172f66] to-[#0a1020] text-white ${
          featured ? "h-60 sm:h-full sm:min-h-[260px]" : "h-44"
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(147,197,253,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(147,197,253,0.4) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[#3b82f6]/45 blur-2xl transition-transform duration-500 group-hover:scale-110" />

        {/* Mini Floating Editable Bounding Box */}
        <div className="relative flex h-full flex-col justify-between p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-1 font-mono text-[10px] text-[#93c5fd] backdrop-blur-md">
              <Layers className="h-3 w-3" /> PSD + SVG 分层流
            </span>
            <div className="flex items-center gap-1">
              <img
                src={logoUrl("photoshop.svg")}
                alt="Photopea"
                className="h-6 w-6 rounded-md shadow-sm"
              />
              <img
                src={logoUrl("inkscape.svg")}
                alt="Inkscape"
                className="h-6 w-6 rounded-md bg-white p-0.5 shadow-sm"
              />
            </div>
          </div>

          <div className="my-auto max-w-[240px] rounded-xl border border-dashed border-[#60a5fa] bg-[#0b152a]/70 p-3.5 backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
            <span className="font-mono text-[9px] text-[#93c5fd]">
              TEXT_EDITABLE · 30秒改字
            </span>
            <p className="mt-1 text-lg font-bold leading-tight">
              2026 美院毕业展
            </p>
            <p className="mt-1 text-[11px] text-white/70">
              AI 底图 × 矢量图形 × 可改文字
            </p>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="text-white/55 line-through">6–10 小时</span>
            <span className="rounded-full bg-[#0055ff] px-2.5 py-0.5 font-semibold text-white">
              → 25 分钟交稿
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "muse-ai-video-davinci-workflow") {
    return (
      <div className="relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#121622] via-[#261c3d] to-[#3a1f24] p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[10px] text-white/90">
            <Film className="h-3 w-3 text-[#ff7a61]" /> 6 镜电影短片
          </span>
          <img
            src={logoUrl("davinci.svg")}
            alt="DaVinci"
            className="h-6 w-6 rounded-md bg-white p-0.5"
          />
        </div>
        {/* Mini Filmstrip Bars */}
        <div className="my-auto grid grid-cols-3 gap-1.5 transition-transform duration-500 group-hover:scale-[1.03]">
          {["01 远景", "02 特写", "03 收尾"].map((clip) => (
            <div
              key={clip}
              className="rounded-lg border border-white/20 bg-white/10 px-2 py-2.5 text-center font-mono text-[10px] backdrop-blur-sm"
            >
              {clip}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-white/75">
          <span>REC.709 FILM LUT</span>
          <span className="text-[#93c5fd]">3天 → 1小时</span>
        </div>
      </div>
    );
  }

  if (slug === "blender-ai-product-render") {
    return (
      <div className="relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#1a1816] via-[#2d241c] to-[#121620] p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[10px] text-white/90">
            <Box className="h-3 w-3 text-[#fb923c]" /> 白模 × CMF 材质
          </span>
          <img
            src={logoUrl("blender.svg")}
            alt="Blender"
            className="h-6 w-6 rounded-md bg-white p-0.5"
          />
        </div>
        {/* 4 CMF Material Swatches */}
        <div className="my-auto flex items-center justify-center gap-2.5 transition-transform duration-500 group-hover:scale-105">
          <span className="h-11 w-11 rounded-full border border-white/30 bg-gradient-to-br from-[#e2e8f0] via-[#94a3b8] to-[#334155] shadow-lg" />
          <span className="h-11 w-11 rounded-full border border-white/30 bg-gradient-to-br from-[#fdba74] via-[#ea580c] to-[#7c2d12] shadow-lg" />
          <span className="h-11 w-11 rounded-full border border-white/30 bg-gradient-to-br from-[#93c5fd]/70 via-[#3b82f6]/50 to-[#1e3a8a]/80 backdrop-blur-md shadow-lg" />
          <span className="h-11 w-11 rounded-full border border-white/30 bg-gradient-to-br from-[#d6d3d1] via-[#78716c] to-[#292524] shadow-lg" />
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-white/75">
          <span>结构 100% 忠于建模</span>
          <span className="text-[#fdba74]">35min 出 4 套</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#1f1629] via-[#341f47] to-[#1a2236] p-4 text-white">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[10px] text-white/90">
          <Palette className="h-3 w-3 text-[#f472b6]" /> 手绘线稿 × AI 面料
        </span>
        <img
          src={logoUrl("krita.svg")}
          alt="Krita"
          className="h-6 w-6 rounded-md bg-white p-0.5"
        />
      </div>
      <div className="my-auto flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-3 backdrop-blur-sm transition-transform duration-500 group-hover:scale-[1.03]">
        <div className="text-xs font-medium">
          保留原创廓形
          <p className="mt-0.5 text-[10px] text-white/65">
            粗花呢 · 真丝 · 水洗丹宁
          </p>
        </div>
        <div className="flex -space-x-1.5">
          <span className="h-6 w-6 rounded-full border border-white/40 bg-[#f472b6]" />
          <span className="h-6 w-6 rounded-full border border-white/40 bg-[#a78bfa]" />
          <span className="h-6 w-6 rounded-full border border-white/40 bg-[#38bdf8]" />
        </div>
      </div>
      <div className="flex items-center justify-between font-mono text-[10px] text-white/75">
        <span>拒绝千篇一律 AI 味</span>
        <span className="text-[#f9a8d4]">40min / 系列 3 套</span>
      </div>
    </div>
  );
}

export default function TutorialsPage() {
  const { onPointerMove } = useLiquidSheen();
  const [activeCat, setActiveCat] = useState("全部");
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);

  const filtered =
    activeCat === "全部"
      ? TUTORIAL_LIST
      : TUTORIAL_LIST.filter((t) => t.category === activeCat);

  const showLeadBento = activeCat === "全部" && filtered.length > 1;
  const leadTutorial = showLeadBento ? filtered[0] : null;
  const restTutorials = showLeadBento ? filtered.slice(1) : filtered;

  return (
    <div className="px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <div className="mx-auto max-w-6xl">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: APPLE_EASE }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent)]">
            DESIGN × AI PLAYBOOK
          </p>
          <h1 className="mt-2 text-balance text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            设计软件 × AI 干货教程
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            每篇教程都标明所用免费软件、实测耗时与真实成本。先看视觉成品与提效对比，点进去跟着步骤打勾实操。
          </p>
        </motion.section>

        {/* Apple Liquid Glass Sculpted Category Filter Bar */}
        <nav
          aria-label="按专业筛选教程"
          onPointerMove={onPointerMove}
          onMouseLeave={() => setHoveredCat(null)}
          className="apple-liquid-dock mt-8 inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-[24px] p-1.5 sm:rounded-full"
        >
          {CATEGORIES.map((cat) => {
            const selected = activeCat === cat;
            const hovered = hoveredCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onMouseEnter={() => setHoveredCat(cat)}
                onClick={() => setActiveCat(cat)}
                className={`relative min-h-[36px] rounded-full px-4 text-xs transition-colors duration-200 active:scale-[0.96] ${
                  selected
                    ? "font-semibold text-[var(--text-primary)]"
                    : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {hovered && !selected && (
                  <motion.span
                    layoutId="tutorial-filter-hover"
                    transition={APPLE_SPRING}
                    className="apple-liquid-hover-pill absolute inset-0 rounded-full"
                  />
                )}
                {selected && (
                  <motion.span
                    layoutId="tutorial-filter-pill"
                    transition={APPLE_SPRING}
                    className="apple-liquid-active-pill absolute inset-0 rounded-full"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {selected && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0071e3] dark:bg-[#60a5fa]" />
                  )}
                  {cat}
                </span>
              </button>
            );
          })}
        </nav>

        {/* === Asymmetric Bento Visual Cover Gallery === */}
        <div className="mt-7 space-y-5">
          {/* Featured 2-Column Hero Tutorial Card */}
          {leadTutorial && (
            <Link
              href={`/tutorials/${leadTutorial.slug}`}
              className="studio-card group grid gap-6 overflow-hidden rounded-[28px] p-5 sm:p-7 lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-semibold text-[var(--accent)]">
                      主打爆款 · {leadTutorial.category}
                    </span>
                    <span className="rounded-full bg-[var(--surface-soft)] px-2.5 py-0.5 text-[var(--text-secondary)]">
                      {leadTutorial.difficulty}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-bold leading-snug tracking-[-0.025em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-3xl">
                    {leadTutorial.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {leadTutorial.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4 text-xs">
                  <div className="flex items-center gap-4 text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {leadTutorial.testedTime}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Coins className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {leadTutorial.realCost}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    进入双栏实操台 <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <TutorialVisualCover slug={leadTutorial.slug} featured />
              </div>
            </Link>
          )}

          {/* Secondary Visual Cover Grid */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {restTutorials.map((tut, idx) => (
              <motion.div
                key={tut.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min(idx * 0.05, 0.18),
                  ease: APPLE_EASE,
                }}
              >
                <Link
                  href={`/tutorials/${tut.slug}`}
                  className="studio-card group flex h-full flex-col justify-between overflow-hidden rounded-[26px] p-4 sm:p-5"
                >
                  <div>
                    <TutorialVisualCover slug={tut.slug} />

                    <div className="mt-4 flex items-center justify-between text-xs">
                      <span className="rounded-full bg-[var(--surface-soft)] px-2.5 py-0.5 font-medium text-[var(--text-secondary)]">
                        {tut.category}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-tertiary)]">
                        {tut.testedTime}
                      </span>
                    </div>

                    <h2 className="mt-3 text-lg font-bold leading-snug tracking-[-0.02em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {tut.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {tut.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-3.5 text-xs">
                    <span className="text-[var(--text-tertiary)]">
                      成本：{tut.realCost}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                      看步骤 <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
