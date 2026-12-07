"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Layers,
  Film,
  Sparkles,
  Play,
  SlidersHorizontal,
  Type,
  Check,
  Copy,
} from "lucide-react";
import { useApp } from "@/components/Providers";
import { logoUrl } from "@/components/CosmosStudioHero";
import { useLiquidSheen } from "@/components/useLiquidSheen";
import { APPLE_EASE, APPLE_SPRING, TAP_FEEDBACK_PILL } from "@/lib/motion";

const POSTER_PRESETS = [
  "2026 美院毕业展",
  "数媒交互结课展",
  "产品设计答辩海报",
] as const;

const VIDEO_SHOTS = [
  {
    id: "shot-1",
    code: "SHOT 01",
    label: "远景建置",
    duration: "00:00 – 00:05",
    camera: "极慢推镜 · 24mm 广角",
    prompt: "空旷清水混凝土美术馆展厅，午后斜射丁达尔光线，微尘悬浮，电影感景深",
    bgRaw: "from-[#35445c] via-[#4a5d78] to-[#2e3b4e]",
    bgLut: "from-[#0d1829] via-[#1c355e] to-[#2e1e2b]",
  },
  {
    id: "shot-2",
    code: "SHOT 02",
    label: "材质特写",
    duration: "00:05 – 00:10",
    camera: "微距平移 · 85mm 浅景深",
    prompt: "磨砂阳极氧化铝与半透明磨砂亚克力交界处，柔和边缘高光缓缓扫过",
    bgRaw: "from-[#4b4e57] via-[#666b77] to-[#3a3d45]",
    bgLut: "from-[#111927] via-[#273859] to-[#4a261d]",
  },
  {
    id: "shot-3",
    code: "SHOT 03",
    label: "慢推收尾",
    duration: "00:10 – 00:15",
    camera: "拉远定格 · 标题留白",
    prompt: "主视觉雕塑静置画面中央，四周暗角渐深，留出顶部干净排版空间",
    bgRaw: "from-[#3d4554] via-[#535e70] to-[#303744]",
    bgLut: "from-[#090d16] via-[#12264a] to-[#0b1324]",
  },
] as const;

const GIF_STICKERS = [
  {
    id: "s1",
    face: "(ง •̀_•́)ง",
    caption: "赶稿中",
    sub: "Frame 01–08",
    accent: "text-[#0055ff] bg-[#0055ff]/10",
  },
  {
    id: "s2",
    face: "✧(≖ ◡ ≖✿)",
    caption: "一次过稿",
    sub: "Frame 09–16",
    accent: "text-[#0d9488] bg-[#0d9488]/10",
  },
  {
    id: "s3",
    face: "( ﾟдﾟ)!!",
    caption: "又要改字",
    sub: "Frame 17–24",
    accent: "text-[#e5484d] bg-[#e5484d]/10",
  },
  {
    id: "s4",
    face: "(￣ρ￣)..zzZ",
    caption: "拒绝熬夜",
    sub: "Frame 25–32",
    accent: "text-[#7c3aed] bg-[#7c3aed]/10",
  },
] as const;

const GIF_PRESETS = [
  { key: "wechat", label: "微信表情包", spec: "240×240 · 透明底 · 380KB" },
  { key: "club", label: "社团宣传动图", spec: "512×512 · 24fps · 720KB" },
  { key: "order", label: "商单交付套件", spec: "16 枚合集 · 含 Krita 源文件" },
] as const;

export default function ToolsLabPage() {
  const { openCommunitySheet, showToast } = useApp();
  const { onPointerMove } = useLiquidSheen();

  // Stage 1: 3D Exploded Poster Layers + Live Editable Text Layer
  const [exploded, setExploded] = useState(true);
  const [activeLayer, setActiveLayer] = useState<"bg" | "svg" | "text">("text");
  const [posterTitle, setPosterTitle] = useState<string>("2026 美院毕业展");

  // Stage 2: Video Timeline & LUT Grade
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const [lutEnabled, setLutEnabled] = useState(true);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Stage 3: GIF Sticker Lab
  const [activeSticker, setActiveSticker] = useState<string>("s2");
  const [gifPreset, setGifPreset] = useState<string>("wechat");

  const currentShot = VIDEO_SHOTS[activeShotIdx];
  const currentPreset =
    GIF_PRESETS.find((p) => p.key === gifPreset) ?? GIF_PRESETS[0];

  const copyShotPrompt = () => {
    navigator.clipboard?.writeText(
      `[${currentShot.label} | ${currentShot.camera}] ${currentShot.prompt}`
    );
    setCopiedPrompt(true);
    showToast(`已复制「${currentShot.label}」分镜提示词`);
    window.setTimeout(() => setCopiedPrompt(false), 1800);
  };

  return (
    <div className="px-4 pb-20 pt-6 sm:px-6 sm:pt-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: APPLE_EASE }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent)]">
              INTERACTIVE WORKFLOW LAB
            </p>
            <h1 className="mt-2 text-balance text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
              先动手摸一摸，再看教程
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              不写空洞介绍——下面 3 个微缩实验台直接演示团队跑通的高频工作流。点开拆层、切胶片调色、试动图规格，喜欢哪条直接看免费教程或进群托管。
            </p>
          </div>
          <button
            type="button"
            onClick={() => openCommunitySheet("study")}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[var(--text-primary)] px-5 text-xs font-medium text-[var(--bg-base)] transition-all hover:-translate-y-px hover:opacity-90"
          >
            预约校园实测 / 托管交付
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </motion.section>

        {/* === Asymmetric Bento Interactive Playground === */}
        <section className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* STAGE 1 (7 Cols Hero): 3D Exploded Layer Poster Workbench */}
          <article
            onPointerMove={onPointerMove}
            className="studio-card glass-sheen flex flex-col justify-between overflow-hidden rounded-[28px] p-5 sm:p-7 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="whitespace-nowrap rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent)]">
                    LAB 01 · 最受欢迎
                  </span>
                  <span className="text-xs text-[var(--text-tertiary)]">
                    展板 / 海报转可编辑 PSD & SVG
                  </span>
                </div>

                {/* Apple Liquid Glass Toggle: 2D Flat vs 3D Exploded Layers */}
                <div className="apple-liquid-track inline-flex rounded-full p-1 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setExploded(false)}
                    className={`relative rounded-full px-3 py-1 transition-colors active:scale-[0.96] ${
                      !exploded
                        ? "font-semibold text-[var(--text-primary)]"
                        : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {!exploded && (
                      <motion.span
                        layoutId="lab01-view-pill"
                        transition={APPLE_SPRING}
                        className="apple-liquid-active-pill absolute inset-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10">合层成稿</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExploded(true)}
                    className={`relative rounded-full px-3 py-1 transition-colors active:scale-[0.96] ${
                      exploded
                        ? "font-semibold text-[var(--text-primary)]"
                        : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {exploded && (
                      <motion.span
                        layoutId="lab01-view-pill"
                        transition={APPLE_SPRING}
                        className="apple-liquid-active-pill absolute inset-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10">3D 拆层视角</span>
                  </button>
                </div>
              </div>

              {/* Interactive 3D Layer Stage */}
              <div
                onClick={() => setExploded((v) => !v)}
                className="relative mt-5 flex h-72 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-[var(--line)] bg-[#0e1118] select-none sm:h-80"
                style={{ perspective: "1000px" }}
              >
                {/* Subtle studio grid */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />

                {/* 3D Layered Poster Stack */}
                <div
                  className="relative h-44 w-64 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-48 sm:w-72"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: exploded
                      ? "rotateX(46deg) rotateZ(-24deg) translateY(8px)"
                      : "rotateX(0deg) rotateZ(0deg) translateY(0px)",
                  }}
                >
                  {/* Layer 1: AI Background Art */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveLayer("bg");
                      setExploded(true);
                    }}
                    className={`absolute inset-0 rounded-2xl border bg-gradient-to-br from-[#0f1f44] via-[#1c3e8a] to-[#0a1326] p-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      activeLayer === "bg" && exploded
                        ? "border-[#60a5fa] shadow-[0_24px_50px_rgba(0,85,255,0.45)]"
                        : "border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
                    }`}
                    style={{
                      transform: exploded
                        ? "translateZ(-26px)"
                        : "translateZ(0px)",
                    }}
                  >
                    <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[#3b82f6]/45 blur-xl" />
                    <div className="absolute bottom-3 left-4 flex items-center gap-1.5 font-mono text-[10px] text-white/75">
                      <Sparkles className="h-3 w-3 text-[#60a5fa]" />
                      L1 · AI 干净无字光影底图
                    </div>
                  </div>

                  {/* Layer 2: Inkscape Lossless SVG Geometry */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveLayer("svg");
                      setExploded(true);
                    }}
                    className={`absolute inset-0 rounded-2xl border backdrop-blur-[3px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      activeLayer === "svg" && exploded
                        ? "border-[#38bdf8] bg-[#38bdf8]/12"
                        : "border-white/25 bg-white/[0.05]"
                    }`}
                    style={{
                      transform: exploded
                        ? "translateZ(22px)"
                        : "translateZ(2px)",
                    }}
                  >
                    {/* Crisp SVG Vector Shapes */}
                    <svg
                      viewBox="0 0 288 192"
                      className="h-full w-full"
                      fill="none"
                    >
                      <circle
                        cx="222"
                        cy="68"
                        r="36"
                        stroke="#60a5fa"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      <circle
                        cx="222"
                        cy="68"
                        r="22"
                        fill="rgba(59,130,246,0.28)"
                        stroke="rgba(255,255,255,0.65)"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M28 148 L112 148 M28 158 L84 158"
                        stroke="rgba(255,255,255,0.5)"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="184"
                        y="112"
                        width="56"
                        height="38"
                        rx="6"
                        stroke="rgba(255,255,255,0.45)"
                        strokeWidth="1.2"
                      />
                    </svg>
                    {exploded && (
                      <span className="absolute right-3 top-2.5 rounded-md bg-black/60 px-2 py-0.5 font-mono text-[10px] text-[#7dd3fc]">
                        L2 · SVG 矢量图形
                      </span>
                    )}
                  </div>

                  {/* Layer 3: Photopea Editable Typography Layer */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveLayer("text");
                      setExploded(true);
                    }}
                    className={`absolute inset-0 flex flex-col justify-center rounded-2xl border p-5 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      activeLayer === "text" && exploded
                        ? "border-white/75 bg-white/[0.08]"
                        : "border-white/25 bg-white/[0.03]"
                    }`}
                    style={{
                      transform: exploded
                        ? "translateZ(72px)"
                        : "translateZ(4px)",
                    }}
                  >
                    <div className="relative max-w-[172px] rounded-lg border border-dashed border-[#60a5fa] bg-[#0b152a]/70 p-2.5 backdrop-blur-md">
                      <span className="absolute -left-1 -top-1 h-2 w-2 bg-[#60a5fa]" />
                      <span className="absolute -right-1 -top-1 h-2 w-2 bg-[#60a5fa]" />
                      <span className="absolute -bottom-1 -left-1 h-2 w-2 bg-[#60a5fa]" />
                      <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-[#60a5fa]" />
                      <span className="inline-flex items-center gap-1 font-mono text-[9px] text-[#93c5fd]">
                        <Type className="h-2.5 w-2.5" /> L3 · TEXT_EDITABLE
                      </span>
                      <p className="mt-1 truncate text-base font-bold leading-tight text-white">
                        {posterTitle.trim() || "2026 美院毕业展"}
                      </p>
                      <p className="mt-0.5 text-[10px] text-white/70">
                        老师让改字？下方直接实时输入
                      </p>
                    </div>
                  </div>
                </div>

                {/* Corner Hint */}
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] text-white/75 backdrop-blur-md">
                  点击画面切换合层 / 3D 拆层，或点选任意图层
                </span>
              </div>

              {/* Layer Inspector Pills */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                {(
                  [
                    {
                      key: "bg",
                      title: "L1 底图层",
                      desc: "即梦 AI 出干净光影",
                      logo: "jimeng.svg",
                    },
                    {
                      key: "svg",
                      title: "L2 矢量层",
                      desc: "Inkscape 无损放大",
                      logo: "inkscape.svg",
                    },
                    {
                      key: "text",
                      title: "L3 文字层",
                      desc: "Photopea 分层改字",
                      logo: "photoshop.svg",
                      fullBleed: true,
                    },
                  ] as const
                ).map((layer) => {
                  const selected = activeLayer === layer.key;
                  return (
                    <button
                      key={layer.key}
                      type="button"
                      onClick={() => {
                        setActiveLayer(layer.key);
                        setExploded(true);
                      }}
                      className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                        selected
                          ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                          : "border-[var(--line)] bg-[var(--surface-soft)]/60 hover:border-[var(--line-strong)]"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--line)] ${
                          "fullBleed" in layer && layer.fullBleed
                            ? ""
                            : "bg-white p-1"
                        }`}
                      >
                        <img
                          src={logoUrl(layer.logo)}
                          alt={layer.title}
                          className="h-full w-full object-contain"
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                          {layer.title}
                        </p>
                        <p className="truncate text-[10px] text-[var(--text-secondary)]">
                          {layer.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
              {/* Live Editable L3 Typography Sandbox Bar */}
              <div className="mt-3 flex flex-col gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)]/70 p-2.5 sm:flex-row sm:items-center sm:justify-between">
                <label className="flex min-w-0 flex-1 items-center gap-2 text-xs">
                  <span className="shrink-0 rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                    L3 实时改字
                  </span>
                  <input
                    type="text"
                    value={posterTitle}
                    maxLength={18}
                    onFocus={() => setActiveLayer("text")}
                    onChange={(e) => {
                      setPosterTitle(e.target.value);
                      setActiveLayer("text");
                    }}
                    placeholder="输入你的展览 / 作业标题..."
                    aria-label="实时编辑 3D 海报 L3 文字层标题"
                    className="w-full min-w-0 bg-transparent text-xs font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
                  />
                </label>
                <div className="flex flex-wrap items-center gap-1">
                  {POSTER_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setPosterTitle(preset);
                        setActiveLayer("text");
                      }}
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                        posterTitle === preset
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "border-[var(--line)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
              <div className="text-xs text-[var(--text-secondary)]">
                实测耗时 <strong className="text-[var(--text-primary)]">25 分钟</strong> ·
                软件成本 <strong className="text-[var(--accent)]">¥0</strong>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href="/tutorials/poster-to-editable-psd-svg"
                  className="inline-flex h-9 items-center rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--surface-soft)]"
                >
                  看免费教程 →
                </Link>
                <button
                  type="button"
                  onClick={() => openCommunitySheet("study")}
                  className="inline-flex h-9 items-center gap-1 rounded-full bg-[var(--text-primary)] px-4 text-xs font-medium text-[var(--bg-base)] transition-opacity hover:opacity-90"
                >
                  发图体验 / 托管 <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>

          {/* STAGE 2 (5 Cols): Interactive Filmstrip & DaVinci LUT Grade Preview */}
          <article
            onPointerMove={onPointerMove}
            className="studio-card glass-sheen flex flex-col justify-between overflow-hidden rounded-[28px] p-5 sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--surface-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]">
                  <Film className="h-3.5 w-3.5 text-[var(--accent)]" />
                  LAB 02 · AI 短片
                </span>

                {/* Live LUT Toggle */}
                <button
                  type="button"
                  onClick={() => setLutEnabled((v) => !v)}
                  aria-pressed={lutEnabled}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                    lutEnabled
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border-[var(--line)] bg-[var(--surface-soft)] text-[var(--text-secondary)]"
                  }`}
                >
                  <SlidersHorizontal className="h-3 w-3" />
                  {lutEnabled ? "达芬奇胶片 LUT：开" : "原片直出（塑料感）"}
                </button>
              </div>

              <h2 className="mt-4 text-xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                Muse / Sora 短片 + 达芬奇免费调色
              </h2>

              {/* Mini Cinema Viewfinder */}
              <div
                className={`relative mt-4 flex h-44 flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br p-4 text-white transition-all duration-500 ${
                  lutEnabled ? currentShot.bgLut : currentShot.bgRaw
                }`}
              >
                {/* Cinematic letterbox subtle overlay */}
                <div className="flex items-center justify-between font-mono text-[10px] text-white/75">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff5a5f]" />
                    {currentShot.code} · {currentShot.duration}
                  </span>
                  <span>{lutEnabled ? "REC.709 FILM" : "RAW AI CLIP"}</span>
                </div>

                <div className="my-auto">
                  <p className="text-xs font-semibold text-white/95">
                    {currentShot.label} · {currentShot.camera}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/75">
                    “{currentShot.prompt}”
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <img
                      src={logoUrl("sora.svg")}
                      alt="Sora"
                      className="h-5 w-5 rounded-md bg-white p-0.5"
                    />
                    <span className="text-[10px] text-white/60">→</span>
                    <img
                      src={logoUrl("davinci.svg")}
                      alt="DaVinci"
                      className="h-5 w-5 rounded-md bg-white p-0.5"
                    />
                  </div>
                  <motion.button
                    type="button"
                    whileTap={TAP_FEEDBACK_PILL}
                    onClick={copyShotPrompt}
                    className={`inline-flex min-w-[116px] items-center justify-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium backdrop-blur-md transition-colors ${
                      copiedPrompt
                        ? "bg-[#16A34A] text-white"
                        : "bg-white/15 text-white hover:bg-white/25"
                    }`}
                  >
                    {copiedPrompt ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {copiedPrompt ? "已复制" : "复制本镜提示词"}
                  </motion.button>
                </div>
              </div>

              {/* Clickable 3-Clip NLE Timeline */}
              <div className="mt-3">
                <p className="mb-1.5 font-mono text-[10px] text-[var(--text-tertiary)]">
                  TIMELINE · 点击分镜切换画面与运镜脚本
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {VIDEO_SHOTS.map((shot, idx) => {
                    const active = activeShotIdx === idx;
                    return (
                      <button
                        key={shot.id}
                        type="button"
                        onClick={() => setActiveShotIdx(idx)}
                        className={`flex flex-col items-start rounded-xl border px-2.5 py-2 text-left transition-all ${
                          active
                            ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-base)]"
                            : "border-[var(--line)] bg-[var(--surface-soft)] text-[var(--text-secondary)] hover:border-[var(--line-strong)]"
                        }`}
                      >
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] opacity-75">
                          <Play className="h-2.5 w-2.5 fill-current" /> 0{idx + 1}
                        </span>
                        <span className="mt-0.5 text-xs font-semibold">
                          {shot.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-4 text-xs">
              <Link
                href="/tutorials/muse-ai-video-davinci-workflow"
                className="font-medium text-[var(--accent)] hover:underline"
              >
                看 1 小时出片教程 →
              </Link>
              <button
                type="button"
                onClick={() => openCommunitySheet("study")}
                className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 font-medium text-[var(--text-primary)] hover:border-[var(--line-strong)] hover:bg-[var(--surface-soft)]"
              >
                进群交流 <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>

          {/* STAGE 3 (12 Cols Wide Showcase): Interactive AI GIF Sticker Studio */}
          <article
            onPointerMove={onPointerMove}
            className="studio-card glass-sheen overflow-hidden rounded-[28px] p-5 sm:p-7 lg:col-span-12"
          >
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2">
                  <span className="whitespace-nowrap rounded-full bg-[var(--surface-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]">
                    LAB 03 · 接单实战
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
                    <img
                      src={logoUrl("krita.svg")}
                      alt="Krita"
                      className="h-4 w-4"
                    />
                    Krita 开源动画工作区
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
                  AI GIF 表情包批量生产流
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  固定角色设定 → 生成多表情序列帧 → Krita 一键批量抠图加手写字导出透明动图。适合社团招新、微信投稿与大一大二第一笔兼职接单。
                </p>

                {/* Preset Selector */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {GIF_PRESETS.map((p) => {
                    const active = gifPreset === p.key;
                    return (
                      <button
                        key={p.key}
                        type="button"
                        onClick={() => setGifPreset(p.key)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-base)]"
                            : "border-[var(--line)] bg-[var(--surface-soft)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 font-mono text-xs text-[var(--accent)]">
                  输出规格：{currentPreset.spec}
                </p>
              </div>

              {/* Playful Interactive 4-Sticker Strip */}
              <div className="lg:col-span-7">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {GIF_STICKERS.map((st) => {
                    const selected = activeSticker === st.id;
                    return (
                      <motion.button
                        key={st.id}
                        type="button"
                        whileHover={{ y: -4, scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setActiveSticker(st.id)}
                        className={`flex flex-col items-center justify-center rounded-2xl border p-4 text-center transition-colors ${
                          selected
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] shadow-sm"
                            : "border-[var(--line)] bg-[var(--surface-soft)]/70 hover:border-[var(--line-strong)]"
                        }`}
                      >
                        <motion.span
                          animate={
                            selected
                              ? { y: [0, -4, 0], rotate: [0, -3, 3, 0] }
                              : { y: 0, rotate: 0 }
                          }
                          transition={{
                            duration: 1.4,
                            repeat: selected ? Infinity : 0,
                            ease: "easeInOut",
                          }}
                          className="font-mono text-lg font-bold text-[var(--text-primary)]"
                        >
                          {st.face}
                        </motion.span>
                        <span
                          className={`mt-3 rounded-full px-2.5 py-0.5 text-xs font-semibold ${st.accent}`}
                        >
                          {st.caption}
                        </span>
                        <span className="mt-1.5 font-mono text-[10px] text-[var(--text-tertiary)]">
                          {st.sub}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-tertiary)]">
                  <span>点击任意表情卡片预览循环节奏</span>
                  <div className="flex items-center gap-3">
                    <Link
                      href="/software?focus=krita"
                      className="font-medium text-[var(--accent)] hover:underline"
                    >
                      去下载 Krita（免费）→
                    </Link>
                    <button
                      type="button"
                      onClick={() => openCommunitySheet("study")}
                      className="inline-flex h-8 items-center gap-1 rounded-full bg-[var(--text-primary)] px-3.5 font-medium text-[var(--bg-base)] hover:opacity-90"
                    >
                      领模板 / 托管 <Layers className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}
