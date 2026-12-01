"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Sparkles,
  ChevronDown,
  Copy,
  Check,
} from "lucide-react";
import { SOFTWARE_LIST } from "@/data/software";
import { TUTORIAL_LIST } from "@/data/tutorials";
import { ANNOUNCEMENTS } from "@/data/upgrade";
import { useApp } from "@/components/Providers";
import { useLiquidSheen } from "@/components/useLiquidSheen";
import { SoftwareBadgeIcon } from "@/components/SoftwareBadgeIcon";

export function HomeSections() {
  const { showToast, detectedOS } = useApp();
  const { onPointerMove } = useLiquidSheen();
  const [expandedSwId, setExpandedSwId] = useState<string | null>(null);
  const [activeGroup, setActiveGroup] = useState<"study" | "upgrade">("study");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const featuredSoftware = SOFTWARE_LIST.filter((s) => s.featured);
  const featuredTutorials = TUTORIAL_LIST.slice(0, 3);

  const copyKeyword = (key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    showToast(`已复制口令「${text}」，去微信搜索或扫码备注即可`);
    window.setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-20 px-4 pb-8 sm:space-y-24 sm:px-6">
      {/* Section 1: Featured Tutorials */}
      <section className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[var(--accent)]">
              实测工作流
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
              设计软件 × AI 干货教程
            </h2>
          </div>
          <Link
            href="/tutorials"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            全部 {TUTORIAL_LIST.length} 篇教程
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {featuredTutorials.map((tut) => (
            <Link
              key={tut.slug}
              href={`/tutorials/${tut.slug}`}
              onPointerMove={onPointerMove}
              className="glass-surface glass-surface-interactive glass-sheen group flex flex-col justify-between rounded-[28px] p-6 active:scale-[0.985]"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-black/[0.05] px-3 py-1 font-medium text-[var(--text-primary)] dark:bg-white/10">
                    {tut.category}
                  </span>
                  <span className="tabular-nums text-[var(--text-tertiary)]">
                    {tut.testedTime}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                  {tut.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tut.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-black/[0.07] pt-4 text-xs dark:border-white/[0.09]">
                <span className="text-[var(--text-tertiary)]">
                  成本：{tut.realCost}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                  看步骤 <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 2: Interactive Liquid Glass Free Software Preview */}
      <section className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[var(--accent)]">
              官方 / 教育版 / 开源
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
              美院高频免费设计软件
            </h2>
          </div>
          <Link
            href="/software"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            按专业筛选全部 {SOFTWARE_LIST.length} 款
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredSoftware.map((sw) => {
            const isExpanded = expandedSwId === sw.id;
            const supportsDevice =
              detectedOS &&
              (sw.platforms.includes(detectedOS) ||
                sw.platforms.some((p) => p.includes("Web")));

            return (
              <article
                key={sw.id}
                onPointerMove={onPointerMove}
                className={`glass-sheen group rounded-[28px] p-6 ${
                  isExpanded
                    ? "glass-active"
                    : "glass-surface glass-surface-interactive"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedSwId(isExpanded ? null : sw.id)}
                  className="w-full rounded-2xl text-left focus-visible:outline-offset-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <SoftwareBadgeIcon id={sw.id} active={isExpanded} />
                    <div className="flex items-center gap-2">
                      {supportsDevice && (
                        <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)]">
                          适配设备
                        </span>
                      )}
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                          isExpanded
                            ? "bg-[var(--accent)] text-white"
                            : "bg-black/[0.04] text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] dark:bg-white/[0.08]"
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isExpanded ? "rotate-180" : "rotate-0"
                          }`}
                        />
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                      {sw.name}
                    </h3>
                    <span className="text-[11px] text-[var(--text-tertiary)]">
                      {sw.license}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--text-tertiary)]">
                    {sw.replaces}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {sw.summary}
                  </p>
                </button>

                <div
                  className="accordion-grid"
                  data-open={isExpanded ? "true" : "false"}
                >
                  <div className="accordion-inner">
                    <div className="pt-4">
                      <div className="rounded-2xl border border-white/40 bg-white/45 p-3.5 text-xs leading-relaxed text-[var(--text-primary)] dark:border-white/10 dark:bg-white/[0.07]">
                        <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent)]">
                          <Sparkles className="h-3.5 w-3.5" /> AI 结合玩法：
                        </span>
                        {sw.aiCombo}
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2">
                        <a
                          href={sw.officialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 text-xs font-medium text-[var(--bg-base)] transition-opacity hover:opacity-90"
                        >
                          官方下载 <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        {sw.relatedTutorialSlug && (
                          <Link
                            href={`/tutorials/${sw.relatedTutorialSlug}`}
                            className="inline-flex min-h-[38px] items-center gap-1 rounded-full px-3 text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)]"
                          >
                            配套 AI 教程 →
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 3: Upgrade Announcements & Dual Community */}
      <section className="mx-auto max-w-6xl">
        <div className="glass-surface rounded-[32px] p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[var(--accent)]">
                专升本与校园动态
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
                最新公告与答疑安排
              </h2>

              <div className="mt-6 space-y-3">
                {ANNOUNCEMENTS.map((ann) => (
                  <div
                    key={ann.id}
                    className="rounded-2xl bg-black/[0.035] p-4 dark:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-medium text-[var(--accent)]">
                        {ann.tag}
                      </span>
                      <span className="tabular-nums text-[var(--text-tertiary)]">
                        {ann.date}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                      {ann.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {ann.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              {(
                [
                  {
                    key: "study",
                    badge: "学长带队",
                    title: "AI + 设计工作流学习群",
                    desc: "免费软件安装互助、作业提效卡点排查、校园接单与托管交付对接。",
                    keyword: "美院AI学习",
                  },
                  {
                    key: "upgrade",
                    badge: "老师坐镇",
                    title: "美术专升本咨询与答疑群",
                    desc: "周口及周边院校升本政策解读、专业课与英语规划、每周固定集中答疑。",
                    keyword: "美术专升本",
                  },
                ] as const
              ).map((g) => {
                const selected = activeGroup === g.key;
                const copied = copiedKey === g.key;
                return (
                  <div
                    key={g.key}
                    onPointerMove={onPointerMove}
                    onClick={() => setActiveGroup(g.key)}
                    className={`glass-sheen cursor-pointer rounded-[24px] p-5 active:scale-[0.985] ${
                      selected
                        ? "glass-active"
                        : "glass-surface glass-surface-interactive"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        {g.title}
                      </h3>
                      <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)]">
                        {g.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {g.desc}
                    </p>
                    <div
                      className="mt-4 flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => copyKeyword(g.key, g.keyword)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 text-xs font-medium text-[var(--bg-base)] transition-opacity hover:opacity-90"
                      >
                        {copied ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        {copied ? "已复制口令" : "复制进群口令"}
                      </button>
                      <Link
                        href="/upgrade#groups"
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-full px-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        详情 <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
