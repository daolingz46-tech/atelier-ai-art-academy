"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Search,
  Sparkles,
  ShieldCheck,
  X,
  ChevronDown,
  Copy,
  Check,
  Laptop,
  ArrowRight,
} from "lucide-react";
import { SOFTWARE_LIST, type SoftwareCategory } from "@/data/software";
import { useApp } from "@/components/Providers";
import { useLiquidSheen } from "@/components/useLiquidSheen";
import { SoftwareBadgeIcon } from "@/components/SoftwareBadgeIcon";
import { RollingSavings } from "@/components/RollingSavings";
import {
  APPLE_SPRING,
  APPLE_EASE,
  TAP_FEEDBACK_PILL,
} from "@/lib/motion";

const CATEGORIES: SoftwareCategory[] = [
  "全部",
  "平面与展板",
  "数媒与视频",
  "产品与3D",
  "服装与插画",
];

type MajorKey = Exclude<SoftwareCategory, "全部">;

const MAJOR_BUNDLES: Record<
  MajorKey,
  {
    replacesPaid: string;
    savedPerYear: string;
    saved4Years: string;
    savedAmount: number;
    tagline: string;
    softwareIds: string[];
    tutorialSlug: string;
    tutorialLabel: string;
  }
> = {
  平面与展板: {
    replacesPaid: "Adobe PS + AI + XD",
    savedPerYear: "¥3,488 / 年",
    saved4Years: "¥13,952",
    savedAmount: 13952,
    tagline: "网页开箱改 PSD、开源矢量不发虚、教育版无限画布排展板。",
    softwareIds: ["photopea", "inkscape", "figma-edu"],
    tutorialSlug: "poster-to-editable-psd-svg",
    tutorialLabel: "配套：展板转可编辑 PSD & SVG",
  },
  数媒与视频: {
    replacesPaid: "Premiere Pro + After Effects",
    savedPerYear: "¥3,488 / 年",
    saved4Years: "¥13,952",
    savedAmount: 13952,
    tagline: "达芬奇电影级免费调色剪辑 + Krita 逐帧动画 + AI 视频生成空镜。",
    softwareIds: ["davinci-resolve", "capcut-jianying", "blender"],
    tutorialSlug: "muse-ai-video-davinci-workflow",
    tutorialLabel: "配套：1 小时出电影感 AI 短片",
  },
  "产品与3D": {
    replacesPaid: "Cinema 4D + KeyShot + PS",
    savedPerYear: "¥6,800 / 年",
    saved4Years: "¥27,200",
    savedAmount: 27200,
    tagline: "开源工业级 Blender 搭结构白模 + Photopea 排 CMF 展板，零盗版崩溃。",
    softwareIds: ["blender", "photopea", "figma-edu"],
    tutorialSlug: "blender-ai-product-render",
    tutorialLabel: "配套：Blender 白模 35 分钟出 4 套材质",
  },
  服装与插画: {
    replacesPaid: "Photoshop + Painter + AI",
    savedPerYear: "¥3,800 / 年",
    saved4Years: "¥15,200",
    savedAmount: 15200,
    tagline: "Krita 保留原创手绘笔触 + Inkscape 精准服装款式线稿 + AI 面料细化。",
    softwareIds: ["krita", "inkscape", "photopea"],
    tutorialSlug: "krita-ai-fashion-illustration",
    tutorialLabel: "配套：手绘草图 + AI 面料质感细化",
  },
};

function SoftwareCatalog() {
  const searchParams = useSearchParams();
  const { detectedOS, showToast } = useApp();
  const { onPointerMove } = useLiquidSheen();

  const [selectedMajor, setSelectedMajor] = useState<MajorKey>("平面与展板");
  const [bundleCopied, setBundleCopied] = useState(false);

  const [category, setCategory] = useState<SoftwareCategory>("全部");
  const [hoveredCat, setHoveredCat] = useState<SoftwareCategory | null>(null);
  const [query, setQuery] = useState("");
  const [onlyMyDevice, setOnlyMyDevice] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const focus = searchParams.get("focus");
    if (!focus) return;
    const match = SOFTWARE_LIST.find(
      (s) =>
        s.id === focus ||
        s.name.toLowerCase().includes(focus.toLowerCase()) ||
        focus.toLowerCase().includes(s.name.toLowerCase())
    );
    if (match) {
      setExpandedId(match.id);
      setTimeout(() => {
        document
          .getElementById(`sw-${match.id}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 150);
    }
  }, [searchParams]);

  const currentBundle = MAJOR_BUNDLES[selectedMajor];
  const bundleItems = currentBundle.softwareIds
    .map((id) => SOFTWARE_LIST.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const filtered = useMemo(() => {
    return SOFTWARE_LIST.filter((item) => {
      const matchCat = category === "全部" || item.category === category;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.replaces.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.aiCombo.toLowerCase().includes(q);
      const matchOS =
        !onlyMyDevice ||
        !detectedOS ||
        item.platforms.includes(detectedOS) ||
        item.platforms.some((p) => p.includes("Web"));
      return matchCat && matchQ && matchOS;
    });
  }, [category, query, onlyMyDevice, detectedOS]);

  const hasFilter =
    category !== "全部" || query.trim().length > 0 || onlyMyDevice;

  const copyInstallTip = (
    id: string,
    name: string,
    tip: string,
    url: string
  ) => {
    navigator.clipboard?.writeText(
      `${name} 官方地址：${url}\n安装提示：${tip}`
    );
    setCopiedId(id);
    showToast(`已复制 ${name} 官方地址与安装提示`);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  const copyMajorBundle = () => {
    const lines = [
      `【${selectedMajor} · 0 元免费设计软件组合（对比 ${currentBundle.replacesPaid} 立省 ${currentBundle.savedPerYear}）】`,
      ...bundleItems.map(
        (item, i) =>
          `${i + 1}. ${item.name}（${item.license} | ${item.replaces}）\n   官方入口：${item.officialUrl}`
      ),
    ];
    navigator.clipboard?.writeText(lines.join("\n"));
    setBundleCopied(true);
    showToast(`已复制「${selectedMajor}」0 元平替清单，可直接发微信收藏`);
    window.setTimeout(() => setBundleCopied(false), 2000);
  };

  return (
    <div className="px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <div className="mx-auto max-w-6xl">
        {/* Editorial Header */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: APPLE_EASE }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent)]">
            CURATED FREE DESIGN SUITE
          </p>
          <h1 className="mt-2 text-balance text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            美院免费设计软件库
          </h1>
          <p className="mt-3 text-balance text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
            全部核验为开源免费、高校教育版或官方免费版，告别盗版闪退与高昂年费。先选你的专业，1 秒拿到专属 0 元平替组合。
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-[var(--text-secondary)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>100% 直链官方或开源仓库</span>
            </div>

            {detectedOS && (
              <motion.button
                type="button"
                whileTap={TAP_FEEDBACK_PILL}
                aria-pressed={onlyMyDevice}
                onClick={() => setOnlyMyDevice((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  onlyMyDevice
                    ? "border border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Laptop className="h-3.5 w-3.5" />
                <span>
                  {onlyMyDevice
                    ? `仅看适配 ${detectedOS}`
                    : `已识别 ${detectedOS} · 点此过滤`}
                </span>
              </motion.button>
            )}
          </div>
        </motion.section>

        {/* === Interactive 1-Second Major Bundle & Savings Generator === */}
        <section className="studio-card mt-8 overflow-hidden rounded-[28px] p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--line)] pb-5 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-[11px] font-medium text-[var(--accent)]">
                01 // 按专业一键配齐 0 元平替
              </p>
              <h2 className="mt-1 text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-xl">
                你是哪个专业？直接领专属全家桶平替
              </h2>
            </div>

            <div className="apple-liquid-track inline-flex flex-wrap items-center gap-0.5 rounded-[20px] p-1 sm:rounded-full">
              {(Object.keys(MAJOR_BUNDLES) as MajorKey[]).map((m) => {
                const active = selectedMajor === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setSelectedMajor(m);
                      setBundleCopied(false);
                    }}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs transition-colors active:scale-[0.96] ${
                      active
                        ? "font-semibold text-[var(--text-primary)]"
                        : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="software-major-pill"
                        transition={APPLE_SPRING}
                        className="apple-liquid-active-pill absolute inset-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{m}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid items-center gap-6 lg:grid-cols-12">
            {/* Left: Savings Callout with SpaceDesign `motion-number-roll` */}
            <div className="rounded-2xl bg-[var(--surface-soft)] p-5 lg:col-span-4">
              <p className="text-xs text-[var(--text-secondary)]">
                平替正版{" "}
                <span className="font-medium text-[var(--text-primary)]">
                  {currentBundle.replacesPaid}
                </span>
              </p>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="text-sm font-semibold text-[var(--accent)]">
                  立省
                </span>
                <RollingSavings
                  value={currentBundle.savedAmount}
                  className="text-3xl font-bold tracking-tight text-[var(--accent)]"
                />
                <span className="text-xs text-[var(--text-tertiary)]">
                  / 大学四年
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {currentBundle.tagline}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={copyMajorBundle}
                  className={`inline-flex h-9 min-w-[138px] items-center justify-center gap-1.5 rounded-full border px-4 text-xs font-medium transition-all ${
                    bundleCopied
                      ? "border-[#16A34A] bg-[#16A34A]/10 text-[#16A34A]"
                      : "border-transparent bg-[var(--text-primary)] text-[var(--bg-base)] hover:opacity-90"
                  }`}
                >
                  {bundleCopied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {bundleCopied ? "已复制清单" : "一键复制安装清单"}
                </button>
                <Link
                  href={`/tutorials/${currentBundle.tutorialSlug}`}
                  className="inline-flex h-9 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--line-strong)]"
                >
                  配套教程 <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Right: 3 Recommended Official Tools */}
            <div
              key={selectedMajor}
              className="pane-reveal grid gap-3 sm:grid-cols-3 lg:col-span-8"
            >
              {bundleItems.map((sw, i) => (
                <div
                  key={sw.id}
                  onClick={() => {
                    setCategory("全部");
                    setQuery("");
                    setExpandedId(sw.id);
                    document
                      .getElementById(`sw-${sw.id}`)
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setCategory("全部");
                      setQuery("");
                      setExpandedId(sw.id);
                    }
                  }}
                  className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <SoftwareBadgeIcon id={sw.id} />
                      <span className="font-mono text-[10px] text-[var(--text-tertiary)]">
                        STEP 0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                      {sw.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-[var(--text-tertiary)]">
                      {sw.replaces}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[var(--line)] pt-2.5 text-[11px]">
                    <span className="text-[var(--accent)]">{sw.license}</span>
                    <span className="text-[var(--text-secondary)]">定位详情 ↓</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Apple Liquid Glass Filter & Search Bar */}
        <section
          onPointerMove={onPointerMove}
          className="apple-liquid-panel mt-8 flex flex-col gap-3 rounded-[26px] p-2 md:flex-row md:items-center md:justify-between md:rounded-full md:p-2"
        >
          <div
            role="tablist"
            aria-label="按专业筛选软件"
            onMouseLeave={() => setHoveredCat(null)}
            className="apple-liquid-track relative z-10 flex flex-wrap items-center gap-0.5 rounded-[20px] p-1 md:rounded-full"
          >
            {CATEGORIES.map((cat) => {
              const selected = category === cat;
              const hovered = hoveredCat === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onMouseEnter={() => setHoveredCat(cat)}
                  onClick={() => setCategory(cat)}
                  className={`relative min-h-[36px] rounded-full px-3.5 text-xs transition-colors active:scale-[0.96] ${
                    selected
                      ? "font-semibold text-[var(--text-primary)]"
                      : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {hovered && !selected && (
                    <motion.span
                      layoutId="software-filter-hover"
                      transition={APPLE_SPRING}
                      className="apple-liquid-hover-pill absolute inset-0 rounded-full"
                    />
                  )}
                  {selected && (
                    <motion.span
                      layoutId="software-filter-pill"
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
          </div>

          <div className="relative flex items-center md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜软件或平替（如 PS、C4D）"
              className="w-full rounded-full bg-[var(--surface-soft)] py-2 pl-10 pr-8 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
            />
            {query && (
              <button
                type="button"
                aria-label="清空搜索"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </section>

        {/* Count & Reset Bar */}
        <div className="mt-4 flex items-center justify-between px-2 text-xs text-[var(--text-tertiary)]">
          <span className="tabular-nums">共 {filtered.length} 款免费软件</span>
          {hasFilter && (
            <button
              type="button"
              onClick={() => {
                setCategory("全部");
                setQuery("");
                setOnlyMyDevice(false);
              }}
              className="font-medium text-[var(--accent)] hover:underline"
            >
              重置筛选
            </button>
          )}
        </div>

        {/* Software Cards Grid */}
        <section className="mt-4">
          {filtered.length === 0 ? (
            <div className="studio-card rounded-[24px] p-12 text-center">
              <p className="text-base font-semibold text-[var(--text-primary)]">
                没找到匹配的软件
              </p>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                换个关键词试试，或重置筛选查看全部收录软件。
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("全部");
                  setQuery("");
                  setOnlyMyDevice(false);
                }}
                className="mt-5 rounded-full bg-[var(--text-primary)] px-5 py-2 text-xs font-medium text-[var(--bg-base)]"
              >
                显示全部软件
              </button>
            </div>
          ) : (
            <div className="grid items-start gap-4 md:grid-cols-2">
              {filtered.map((sw, idx) => {
                const isExpanded = expandedId === sw.id;
                const supportsDevice =
                  detectedOS &&
                  (sw.platforms.includes(detectedOS) ||
                    sw.platforms.some((p) => p.includes("Web")));
                const isCopied = copiedId === sw.id;

                return (
                  <motion.article
                    id={`sw-${sw.id}`}
                    key={sw.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: Math.min(idx * 0.03, 0.16),
                      ease: APPLE_EASE,
                    }}
                    onPointerMove={onPointerMove}
                    className={`glass-sheen group rounded-[24px] p-6 ${
                      isExpanded
                        ? "glass-active"
                        : "studio-card"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedId(isExpanded ? null : sw.id)
                      }
                      className="w-full rounded-xl text-left focus-visible:outline-offset-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <SoftwareBadgeIcon id={sw.id} active={isExpanded} />
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                                {sw.name}
                              </h2>
                              <span className="rounded-full bg-[var(--surface-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                                {sw.license}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-[var(--text-tertiary)]">
                              {sw.replaces} · {sw.category}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                            isExpanded
                              ? "bg-[var(--accent)] text-white"
                              : "bg-[var(--surface-soft)] text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)]"
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                              isExpanded ? "rotate-180" : "rotate-0"
                            }`}
                          />
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {sw.summary}
                      </p>

                      {!isExpanded && (
                        <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-[var(--accent)]">
                          <Sparkles className="h-3 w-3" />
                          <span>点开看 AI 协同玩法与安装避坑</span>
                        </div>
                      )}
                    </button>

                    <div
                      className="accordion-grid"
                      data-open={isExpanded ? "true" : "false"}
                    >
                      <div className="accordion-inner">
                        <div className="pt-4">
                          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-4 text-xs leading-relaxed text-[var(--text-primary)]">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)]">
                              <Sparkles className="h-3.5 w-3.5" /> 搭配 AI 怎么用
                            </span>
                            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-primary)]">
                              {sw.aiCombo}
                            </p>
                          </div>

                          <div className="mt-3 flex items-start justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                            <p>
                              <strong className="font-semibold text-[var(--text-primary)]">
                                安装提示：
                              </strong>
                              {sw.installTip}
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                copyInstallTip(
                                  sw.id,
                                  sw.name,
                                  sw.installTip,
                                  sw.officialUrl
                                )
                              }
                              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface-soft)] px-3 py-1 text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--line-strong)]"
                            >
                              {isCopied ? (
                                <Check className="h-3 w-3 text-[var(--accent)]" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                              {isCopied ? "已复制" : "复制"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-tertiary)]">
                        {supportsDevice && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-medium text-[var(--accent)]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                            适配当前设备
                          </span>
                        )}
                        <span>{sw.platforms.join(" · ")}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {sw.relatedTutorialSlug && (
                          <Link
                            href={`/tutorials/${sw.relatedTutorialSlug}`}
                            className="inline-flex min-h-[36px] items-center rounded-full px-3.5 text-xs font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent-soft)]"
                          >
                            AI 教程
                          </Link>
                        )}
                        <a
                          href={sw.officialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 text-xs font-medium text-[var(--bg-base)] transition-opacity hover:opacity-90"
                        >
                          官方下载
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function SoftwarePage() {
  return (
    <Suspense fallback={null}>
      <SoftwareCatalog />
    </Suspense>
  );
}
