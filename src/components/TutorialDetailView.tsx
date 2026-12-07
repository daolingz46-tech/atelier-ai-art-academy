"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  ArrowUpRight,
  Check,
  Clock,
  Coins,
  Users,
} from "lucide-react";
import type { TutorialItem } from "@/data/tutorials";
import { useApp } from "@/components/Providers";
import { useLiquidSheen } from "@/components/useLiquidSheen";
import {
  APPLE_SPRING,
  APPLE_SPRING_SNAPPY,
  APPLE_EASE,
  TAP_FEEDBACK,
  TAP_FEEDBACK_PILL,
} from "@/lib/motion";

/**
 * Tutorial Workbench inspired by Astryx `course-detail` 2-column sticky rail:
 * - Main column: Before/After comparison + interactive step syllabus + pitfalls
 * - Sticky right rail: live step completion progress bar, direct software deep-links,
 *   and non-interrupting Liquid Glass Community Sheet trigger.
 */
export function TutorialDetailView({ tut }: { tut: TutorialItem }) {
  const { openCommunitySheet } = useApp();
  const { onPointerMove } = useLiquidSheen();

  const [focusedStep, setFocusedStep] = useState<string | null>(
    tut.steps[0]?.number ?? null
  );
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  const toggleComplete = (num: string) => {
    setCompletedSteps((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  const progress = Math.round(
    (completedSteps.length / Math.max(1, tut.steps.length)) * 100
  );

  return (
    <article className="px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <div className="mx-auto max-w-6xl">
        {/* Back Link */}
        <Link
          href="/tutorials"
          className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> 返回全部教程
        </Link>

        {/* Two-Column Astryx Course-Detail Grid */}
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
          {/* Left 8 Cols: Main Content */}
          <div className="lg:col-span-8">
            <motion.header
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: APPLE_EASE }}
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-medium text-[var(--accent)]">
                  {tut.category}
                </span>
                <span className="rounded-full bg-black/5 px-3 py-1 text-[var(--text-secondary)] dark:bg-white/10">
                  {tut.difficulty}
                </span>
                <span className="text-[var(--text-tertiary)]">
                  实测更新：{tut.publishedAt}
                </span>
              </div>

              <h1 className="mt-4 text-balance text-2xl font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {tut.title}
              </h1>
              <p className="mt-2.5 text-base text-[var(--text-secondary)]">
                {tut.subtitle}
              </p>
            </motion.header>

            {/* Before vs After Comparison */}
            <section className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="glass-surface rounded-[24px] p-5">
                <p className="text-xs font-medium text-[var(--text-tertiary)]">
                  旧方法 · {tut.beforeMetrics.label}
                </p>
                <p className="mt-2 text-lg font-bold text-[var(--text-secondary)] line-through">
                  {tut.beforeMetrics.time}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tut.beforeMetrics.pain}
                </p>
                <p className="mt-3 border-t border-black/10 pt-3 text-xs text-[var(--text-tertiary)] dark:border-white/10">
                  结果：{tut.beforeMetrics.output}
                </p>
              </div>

              <div className="glass-active rounded-[24px] p-5">
                <p className="text-xs font-semibold text-[var(--accent)]">
                  新画室 · {tut.afterMetrics.label}
                </p>
                <p className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                  {tut.afterMetrics.time}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {tut.afterMetrics.gain}
                </p>
                <p className="mt-3 border-t border-black/10 pt-3 text-xs text-[var(--text-secondary)] dark:border-white/10">
                  交付物：{tut.afterMetrics.output}
                </p>
              </div>
            </section>

            {/* Interactive Step-by-Step Syllabus */}
            <section className="mt-10">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  实操步骤拆解
                </h2>
                <span className="text-xs text-[var(--text-tertiary)]">
                  点步骤高亮当前进度 · 点左侧圆圈打勾完成
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {tut.steps.map((step) => {
                  const isFocused = focusedStep === step.number;
                  const isDone = completedSteps.includes(step.number);
                  return (
                    <motion.div
                      key={step.number}
                      layout
                      transition={APPLE_SPRING}
                      onPointerMove={onPointerMove}
                      onClick={() =>
                        setFocusedStep(isFocused ? null : step.number)
                      }
                      className={`glass-sheen cursor-pointer rounded-[24px] p-5 sm:p-6 ${
                        isFocused
                          ? "glass-active"
                          : "glass-surface glass-surface-interactive"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        {/* SpaceDesign `motion-step-check-strike` Badge */}
                        <motion.button
                          type="button"
                          whileTap={TAP_FEEDBACK_PILL}
                          animate={{ scale: isDone ? [1, 1.16, 1] : 1 }}
                          transition={{ duration: 0.34, ease: [0.34, 1.56, 0.64, 1] }}
                          aria-pressed={isDone}
                          aria-label={
                            isDone
                              ? `取消标记第 ${step.number} 步已完成`
                              : `标记第 ${step.number} 步已完成`
                          }
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleComplete(step.number);
                          }}
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors duration-200 ${
                            isDone
                              ? "bg-[#16A34A] text-white shadow-[0_6px_16px_-6px_rgba(22,163,74,0.65)]"
                              : isFocused
                                ? "bg-[var(--text-primary)] text-[var(--bg-base)]"
                                : "bg-black/5 text-[var(--text-primary)] hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/15"
                          }`}
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {isDone ? (
                              <motion.span
                                key="done"
                                initial={{ scale: 0.3, rotate: -20, opacity: 0 }}
                                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                                exit={{ scale: 0.3, opacity: 0 }}
                                transition={APPLE_SPRING_SNAPPY}
                              >
                                <Check className="h-4 w-4 stroke-[2.8]" />
                              </motion.span>
                            ) : (
                              <motion.span
                                key="num"
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.5, opacity: 0 }}
                                transition={APPLE_SPRING_SNAPPY}
                              >
                                {step.number}
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </motion.button>

                        <div className="flex-1">
                          <h3 className="text-base font-bold">
                            <span
                              className={`relative inline-block transition-colors duration-240 ${
                                isDone
                                  ? "text-[var(--text-tertiary)]"
                                  : "text-[var(--text-primary)]"
                              }`}
                            >
                              {step.title}
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute left-0 top-[52%] h-[1.5px] bg-[var(--text-tertiary)] transition-[width] duration-240 ease-[cubic-bezier(0.22,1,0.36,1)]"
                                style={{ width: isDone ? "100%" : "0%" }}
                              />
                            </span>
                          </h3>
                          <p
                            className={`mt-2 text-sm leading-relaxed transition-opacity duration-240 ${
                              isDone
                                ? "text-[var(--text-tertiary)] opacity-75"
                                : "text-[var(--text-secondary)] opacity-100"
                            }`}
                          >
                            {step.detail}
                          </p>
                          {step.tip && (
                            <div className="mt-3.5 flex items-start gap-2 rounded-2xl bg-[var(--accent-soft)] px-3.5 py-2.5 text-xs text-[var(--text-primary)]">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                              <span>
                                <strong>实测技巧：</strong>
                                {step.tip}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            {/* Pitfalls */}
            <section className="glass-surface mt-8 rounded-[24px] p-6">
              <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--signal)]">
                <AlertTriangle className="h-4 w-4" /> 常见踩坑提醒
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {tut.pitfalls.map((pit, idx) => (
                  <li key={idx} className="leading-relaxed">
                    • {pit}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right 4 Cols: Sticky Astryx-Style Workbench Rail */}
          <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
            {/* Live Progress Card */}
            <div className="glass-surface rounded-[28px] p-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--text-primary)]">
                  实操进度
                </span>
                <span className="font-semibold text-[var(--accent)]">
                  {completedSteps.length} / {tut.steps.length} 步
                </span>
              </div>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-[var(--accent)]"
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={APPLE_SPRING}
                />
              </div>

              <p className="mt-2.5 text-xs text-[var(--text-tertiary)]">
                {progress === 100
                  ? "太棒了！你已完整跑通这套工作流。"
                  : "照着步骤每做完一步点亮圆圈，不怕漏细节。"}
              </p>

              {/* Spec Summary */}
              <div className="mt-5 space-y-2.5 border-t border-black/10 pt-4 text-xs dark:border-white/10">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                    <Clock className="h-3.5 w-3.5 text-[var(--accent)]" /> 实测耗时
                  </span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {tut.testedTime}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                    <Coins className="h-3.5 w-3.5 text-[var(--accent)]" /> 真实成本
                  </span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {tut.realCost}
                  </span>
                </div>
              </div>

              {/* Direct Software Deep-Links */}
              <div className="mt-5 border-t border-black/10 pt-4 dark:border-white/10">
                <p className="text-[11px] font-medium text-[var(--text-tertiary)]">
                  用到的免费软件（点此直达下载）
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {tut.softwareUsed.map((swName) => {
                    const keyword = swName.split("（")[0].trim();
                    return (
                      <Link
                        key={swName}
                        href={`/software?focus=${encodeURIComponent(keyword)}`}
                        className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)] transition-opacity hover:opacity-80"
                      >
                        {keyword}
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Non-Interrupting Community Help & Managed Delivery Card */}
            <div className="glass-active rounded-[28px] p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent)]">
                <Users className="h-4 w-4" /> 需要帮一把？
              </div>
              <h3 className="mt-2 text-base font-bold text-[var(--text-primary)]">
                卡在某一步，或赶作业来不及做？
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                随时呼出社群抽屉复制口令，不打断你当前的阅读进度。
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <motion.button
                  type="button"
                  whileTap={TAP_FEEDBACK}
                  onClick={() => openCommunitySheet("study")}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 text-xs font-medium text-[var(--bg-base)] transition-opacity hover:opacity-90"
                >
                  打开学习群抽屉（免费排错）
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </motion.button>
                <Link
                  href="/tools"
                  className="glass-surface glass-surface-interactive inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full px-4 text-xs font-medium text-[var(--text-primary)]"
                >
                  查看学长快捷托管样例
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
