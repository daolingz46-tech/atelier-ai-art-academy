"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Coins } from "lucide-react";
import { TUTORIAL_LIST } from "@/data/tutorials";
import { APPLE_SPRING, APPLE_EASE } from "@/lib/motion";

const CATEGORIES = ["全部", "平面与展板", "数媒与视频", "产品与3D", "服装与插画"];

export default function TutorialsPage() {
  const [activeCat, setActiveCat] = useState("全部");

  const filtered =
    activeCat === "全部"
      ? TUTORIAL_LIST
      : TUTORIAL_LIST.filter((t) => t.category === activeCat);

  return (
    <div className="px-4 pb-12 pt-6 sm:px-6 sm:pt-10">
      <div className="mx-auto max-w-6xl">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: APPLE_EASE }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold tracking-wider text-[var(--accent)]">
            实战工作流
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            设计软件 × AI 干货教程
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            每篇教程都标明所用免费软件、实测耗时与真实成本。不讲虚概念，照着做就能直接交作业、打比赛。
          </p>
        </motion.section>

        {/* Sliding Liquid Glass Filter */}
        <div className="glass-surface mt-8 inline-flex flex-wrap items-center gap-1 rounded-full p-1.5">
          {CATEGORIES.map((cat) => {
            const selected = activeCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className="relative min-h-[36px] rounded-full px-4 text-xs font-medium transition-colors"
              >
                {selected && (
                  <motion.span
                    layoutId="tutorial-filter-pill"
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

        {/* Tutorial List — Pure GPU fade/slide without heavy layout reflow */}
        <div className="mt-6 space-y-4">
          {filtered.map((tut, idx) => (
            <motion.div
              key={tut.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.32,
                delay: Math.min(idx * 0.04, 0.16),
                ease: APPLE_EASE,
              }}
            >
              <Link
                href={`/tutorials/${tut.slug}`}
                className="glass-surface glass-surface-interactive group grid gap-6 rounded-[28px] p-6 active:scale-[0.985] md:grid-cols-12 md:p-7"
              >
                  <div className="md:col-span-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-medium text-[var(--accent)]">
                        {tut.category}
                      </span>
                      <span className="rounded-full bg-black/5 px-2.5 py-0.5 text-[var(--text-secondary)] dark:bg-white/10">
                        {tut.difficulty}
                      </span>
                      <span className="text-[var(--text-tertiary)]">
                        {tut.publishedAt}
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-bold tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-2xl">
                      {tut.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {tut.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {tut.softwareUsed.map((sw) => (
                        <span
                          key={sw}
                          className="rounded-full bg-black/[0.045] px-3 py-1 text-xs text-[var(--text-primary)] dark:bg-white/[0.08]"
                        >
                          {sw}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between border-t border-black/10 pt-4 dark:border-white/10 md:col-span-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                          <Clock className="h-3.5 w-3.5 text-[var(--accent)]" />{" "}
                          实测耗时
                        </span>
                        <span className="font-semibold text-[var(--text-primary)]">
                          {tut.testedTime}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                          <Coins className="h-3.5 w-3.5 text-[var(--accent)]" />{" "}
                          真实成本
                        </span>
                        <span className="font-semibold text-[var(--text-primary)]">
                          {tut.realCost}
                        </span>
                      </div>
                      <div className="rounded-2xl bg-black/[0.04] p-3 dark:bg-white/[0.06]">
                        <p className="text-[11px] text-[var(--text-tertiary)]">
                          提效对比
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--text-primary)]">
                          {tut.beforeMetrics.time} →{" "}
                          <strong className="text-[var(--accent)]">
                            {tut.afterMetrics.time}
                          </strong>
                        </p>
                      </div>
                    </div>

                  <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    阅读完整步骤
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
