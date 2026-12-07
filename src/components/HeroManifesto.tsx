"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Layers, Clock, ChevronDown } from "lucide-react";
import { InteractivePosterCompare } from "@/components/InteractivePosterCompare";
import { FlipMetricCards } from "@/components/FlipMetricCards";
import { useLiquidSheen } from "@/components/useLiquidSheen";
import { APPLE_EASE, APPLE_SPRING } from "@/lib/motion";

const STAGE_DATA = {
  ai: [
    {
      id: "ai-1",
      icon: Sparkles,
      title: "AI 负责视觉底图",
      metric: "5 分钟",
      brief: "生成干净无字的主视觉构图与光影",
      detail:
        "提示词锁定构图与留白，彻底避开中文字乱码问题，把最耗时的起稿与氛围铺垫交给 AI。",
    },
    {
      id: "ai-2",
      icon: Layers,
      title: "Inkscape 矢量转译",
      metric: "开源 ¥0",
      brief: "关键图形一键转无损 SVG，展板不发虚",
      detail:
        "完全免费的开源矢量工具，将装饰图形与标识临摹为可无限缩放的矢量路径，直接满足印刷精度。",
    },
    {
      id: "ai-3",
      icon: Clock,
      title: "Photopea 分层交稿",
      metric: "改字 30 秒",
      brief: "浏览器重建可编辑文字层，直接出 PSD",
      detail:
        "不用装盗版 PS，打开浏览器就能分层排版、随时响应改字意见，整套流程约 25 分钟。",
    },
  ],
  old: [
    {
      id: "old-1",
      icon: Clock,
      title: "四处找破解软件",
      metric: "闪退风险",
      brief: "花钱买全家桶或中捆绑插件，交稿前崩溃",
      detail:
        "电脑卡顿、字体缺失、版本不兼容，还没开始做设计，先耗掉半天折腾环境。",
    },
    {
      id: "old-2",
      icon: Layers,
      title: "纯手搓或死图硬修",
      metric: "6–10 小时",
      brief: "熬夜到凌晨 3 点，改一行标题重做整张图",
      detail:
        "把大量精力耗在重复描边、修乱码字、等本地渲染上，真正留给创意的时间所剩无几。",
    },
    {
      id: "old-3",
      icon: Sparkles,
      title: "单版保守交稿",
      metric: "精疲力尽",
      brief: "没余力多试方案，更没时间备考专升本",
      detail:
        "熬夜不是美院人的勋章，作品完成度才是。换一套免费软件 × AI 的工作流，把时间还给自己。",
    },
  ],
};

export function HeroManifesto() {
  const [mode, setMode] = useState<"ai" | "old">("ai");
  const [activeCardId, setActiveCardId] = useState<string | null>("ai-1");
  const { onPointerMove } = useLiquidSheen();

  const stages = STAGE_DATA[mode];

  const handleModeChange = (nextMode: "ai" | "old") => {
    setMode(nextMode);
    setActiveCardId(STAGE_DATA[nextMode][0].id);
  };

  return (
    <section
      id="workflow-compare"
      className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent)]">
              WORKFLOW COMPARE
            </p>
            <h2 className="mt-1.5 text-[clamp(26px,3.4vw,38px)] font-bold leading-[1.15] tracking-[-0.03em] text-[var(--text-primary)]">
              把 3 天作业压缩到 3 小时的实测对比
            </h2>
          </div>
          <Link
            href="/tutorials/poster-to-editable-psd-svg"
            className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            看完整展板转 PSD/SVG 教程 →
          </Link>
        </div>

        {/* SpaceDesign 3D Flip Metric Teasers (Click any card to flip 180°) */}
        <FlipMetricCards className="mb-6" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: APPLE_EASE }}
          className="studio-card rounded-[28px] p-4 sm:p-6"
        >
          {/* 1. 1:1 Pointer-Following Draggable Before/After Visual Poster */}
          <InteractivePosterCompare />

          {/* 2. Segmented Liquid Glass Control + Live Summary */}
          <div className="mt-5 flex flex-col items-start justify-between gap-3 px-1 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="工作流模式对比"
              className="apple-liquid-track relative inline-flex rounded-full p-1"
            >
              {(
                [
                  { key: "ai", label: "设计 × AI 协同" },
                  { key: "old", label: "旧方法 · 纯手搓" },
                ] as const
              ).map((tab) => {
                const selected = mode === tab.key;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => handleModeChange(tab.key)}
                    className="relative rounded-full px-4 py-2 text-xs font-medium transition-colors active:scale-[0.96]"
                  >
                    {selected && (
                      <motion.span
                        layoutId="hero-mode-bubble"
                        transition={APPLE_SPRING}
                        className="apple-liquid-active-pill absolute inset-0 rounded-full"
                      />
                    )}
                    <span
                      className={`relative z-10 ${
                        selected
                          ? "font-semibold text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-secondary)]">
              <span>
                实测耗时：
                <strong className="ml-0.5 font-semibold text-[var(--text-primary)]">
                  {mode === "ai" ? "25 分钟" : "6–10 小时"}
                </strong>
              </span>
              <span className="h-3 w-px bg-black/15 dark:bg-white/15" />
              <span>
                软件成本：
                <strong className="ml-0.5 font-semibold text-[var(--accent)]">
                  {mode === "ai" ? "¥0（开源/免费）" : "高昂或盗版风险"}
                </strong>
              </span>
            </div>
          </div>

          {/* 3. Interactive Glass Bubbles — 120fps CSS Accordion & items-start */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: APPLE_EASE }}
              className="mt-4 grid items-start gap-3 md:grid-cols-3"
            >
              {stages.map((stage) => {
                const Icon = stage.icon;
                const isSelected = activeCardId === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onPointerMove={onPointerMove}
                    onClick={() =>
                      setActiveCardId(isSelected ? null : stage.id)
                    }
                    aria-expanded={isSelected}
                    className={`glass-sheen group flex flex-col rounded-[24px] p-5 text-left active:scale-[0.985] ${
                      isSelected
                        ? "glass-active"
                        : "glass-surface glass-surface-interactive"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-2xl transition-colors ${
                          isSelected
                            ? "bg-[var(--accent)] text-white shadow-md"
                            : "bg-black/5 text-[var(--text-primary)] dark:bg-white/10"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                          isSelected
                            ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "bg-black/5 text-[var(--text-secondary)] dark:bg-white/10"
                        }`}
                      >
                        {stage.metric}
                      </span>
                    </div>

                    <div className="mt-4 flex w-full items-center justify-between gap-2">
                      <h2 className="text-base font-semibold text-[var(--text-primary)]">
                        {stage.title}
                      </h2>
                      <ChevronDown
                        className={`h-4 w-4 text-[var(--text-tertiary)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isSelected ? "rotate-180 text-[var(--accent)]" : "rotate-0"
                        }`}
                      />
                    </div>

                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {stage.brief}
                    </p>

                    <div
                      className="accordion-grid w-full"
                      data-open={isSelected ? "true" : "false"}
                    >
                      <div className="accordion-inner">
                        <p className="mt-3.5 border-t border-black/10 pt-3 text-xs leading-relaxed text-[var(--text-primary)] dark:border-white/15">
                          {stage.detail}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[var(--text-tertiary)]">
            <span>点任意玻璃卡片可加深展开，再点一次收回</span>
            <Link
              href="/tutorials/poster-to-editable-psd-svg"
              className="font-medium text-[var(--accent)] hover:underline"
            >
              看完整展板转 PSD/SVG 教程 →
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
