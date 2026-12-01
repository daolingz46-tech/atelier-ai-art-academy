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
} from "lucide-react";
import { SOFTWARE_LIST, type SoftwareCategory } from "@/data/software";
import { useApp } from "@/components/Providers";
import { useLiquidSheen } from "@/components/useLiquidSheen";
import { SoftwareBadgeIcon } from "@/components/SoftwareBadgeIcon";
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

function SoftwareCatalog() {
  const searchParams = useSearchParams();
  const { detectedOS, showToast } = useApp();
  const { onPointerMove } = useLiquidSheen();

  const [category, setCategory] = useState<SoftwareCategory>("全部");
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
          <p className="text-xs font-semibold tracking-wider text-[var(--accent)]">
            CURATED FREE DESIGN SUITE
          </p>
          <h1 className="mt-2 text-balance text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            美院免费设计软件
          </h1>
          <p className="mt-3.5 text-balance text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
            全部核验为开源免费、高校教育版或官方免费版，告别盗版闪退与年费焦虑。轻点任意卡片，玻璃框架随即加深并展开
            AI 协同玩法。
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
                    ? "glass-active text-[var(--accent)]"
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

        {/* Floating Liquid Glass Filter & Search Bar */}
        <section className="glass-surface mt-8 flex flex-col gap-3 rounded-[28px] p-2.5 md:flex-row md:items-center md:justify-between md:p-3">
          <div
            role="tablist"
            aria-label="按专业筛选软件"
            className="flex flex-wrap items-center gap-1"
          >
            {CATEGORIES.map((cat) => {
              const selected = category === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setCategory(cat)}
                  className="relative min-h-[38px] rounded-full px-4 text-xs font-medium transition-colors"
                >
                  {selected && (
                    <motion.span
                      layoutId="software-filter-pill"
                      transition={APPLE_SPRING}
                      className="glass-active absolute inset-0 rounded-full"
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      selected
                        ? "font-semibold text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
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
              className="w-full rounded-full bg-black/[0.045] py-2 pl-10 pr-8 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-colors focus:bg-black/[0.08] focus:outline-none dark:bg-white/[0.07] dark:focus:bg-white/[0.13]"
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

        {/* Software Cards Grid — `items-start` prevents sibling stretching; 120fps CSS accordion */}
        <section className="mt-4">
          {filtered.length === 0 ? (
            <div className="glass-surface rounded-[28px] p-12 text-center">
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
            <div className="grid items-start gap-5 md:grid-cols-2">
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
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.34,
                      delay: Math.min(idx * 0.035, 0.2),
                      ease: APPLE_EASE,
                    }}
                    onPointerMove={onPointerMove}
                    className={`glass-sheen group rounded-[30px] p-6 ${
                      isExpanded
                        ? "glass-active"
                        : "glass-surface glass-surface-interactive"
                    }`}
                  >
                    {/* Accessible Expand Trigger */}
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedId(isExpanded ? null : sw.id)
                      }
                      className="w-full rounded-2xl text-left focus-visible:outline-offset-4"
                    >
                      {/* Top Row: Sculpted Squircle Icon + Title + Status */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <SoftwareBadgeIcon id={sw.id} active={isExpanded} />
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-xl">
                                {sw.name}
                              </h2>
                              <span className="rounded-full bg-black/[0.055] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] dark:bg-white/10">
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
                              : "bg-black/[0.04] text-[var(--text-tertiary)] group-hover:bg-black/[0.08] group-hover:text-[var(--text-primary)] dark:bg-white/[0.08] dark:group-hover:bg-white/15"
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
                        <div className="mt-3 flex items-center gap-2 text-[11px] font-medium text-[var(--accent)] opacity-85 transition-opacity group-hover:opacity-100">
                          <Sparkles className="h-3 w-3" />
                          <span>轻点展开 AI 结合玩法与安装提示</span>
                        </div>
                      )}
                    </button>

                    {/* 120fps Pure CSS Grid Accordion — Zero Reflow Jitter */}
                    <div
                      className="accordion-grid"
                      data-open={isExpanded ? "true" : "false"}
                    >
                      <div className="accordion-inner">
                        <div className="pt-4">
                          <div className="rounded-2xl border border-white/40 bg-white/45 p-4 text-xs leading-relaxed text-[var(--text-primary)] dark:border-white/10 dark:bg-white/[0.06]">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)]">
                              <Sparkles className="h-3.5 w-3.5" /> 搭配 AI 怎么用
                            </span>
                            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-primary)]">
                              {sw.aiCombo}
                            </p>
                          </div>

                          <div className="mt-3 flex items-start justify-between gap-3 rounded-2xl bg-black/[0.035] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)] dark:bg-white/[0.04]">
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
                              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/75 px-3 py-1 text-[11px] font-medium text-[var(--text-primary)] shadow-sm transition-colors hover:bg-white dark:bg-white/12 dark:hover:bg-white/20"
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

                    {/* Clean Footer Action Row */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.07] pt-4 dark:border-white/[0.09]">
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
                            className="inline-flex min-h-[38px] items-center rounded-full px-3.5 text-xs font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent-soft)]"
                          >
                            AI 教程
                          </Link>
                        )}
                        <a
                          href={sw.officialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 text-xs font-medium text-[var(--bg-base)] shadow-sm transition-opacity hover:opacity-90"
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
