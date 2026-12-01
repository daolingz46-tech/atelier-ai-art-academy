"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Film, Smile, ChevronDown } from "lucide-react";
import { useApp } from "@/components/Providers";
import { useLiquidSheen } from "@/components/useLiquidSheen";
import { APPLE_EASE } from "@/lib/motion";

const LAB_WORKFLOWS = [
  {
    id: "psd-svg",
    status: "校园内测优先",
    icon: Layers,
    name: "平面展板 / 海报转可编辑 PSD & SVG",
    desc: "上传参考海报或 AI 生成图，拆分为可编辑文字层与无损矢量图形，彻底解决交作业改字难题。",
    delivery: "支持看教程免费自制，或联系学长快捷托管交付",
    detail:
      "在线一键上传版本正在根据校园实测反馈打磨中。目前可直接参考站内 Photopea + Inkscape 完整教程，或在学习群提交样图体验。",
    tutorialSlug: "poster-to-editable-psd-svg",
  },
  {
    id: "muse-video",
    status: "成熟流程",
    icon: Film,
    name: "Muse AI 视频短片工作流",
    desc: "适合数媒专业课程短片、比赛片头与动态海报：先定统一关键帧，再生成可控运镜动态素材。",
    delivery: "提供完整达芬奇免费版后期衔接教程",
    detail:
      "6 镜头微脚本 + 达芬奇免费版统一胶片调色，帮你把 3 天实拍剪辑压缩到 1 小时高完成度成片。",
    tutorialSlug: "muse-ai-video-davinci-workflow",
  },
  {
    id: "ai-gif",
    status: "成熟流程",
    icon: Smile,
    name: "AI GIF 表情包批量生产流",
    desc: "基于单一角色设定生成多表情序列帧，配合 Krita 开源动画工作区导出透明背景高清动图。",
    delivery: "适合社团宣传、微信表情包投稿与学生兼职接单",
    detail:
      "全流程零软件费用，适合大一大二同学练手并跑通第一笔设计接单收入。",
    tutorialSlug: "muse-ai-video-davinci-workflow",
  },
];

export default function ToolsLabPage() {
  const { openCommunitySheet } = useApp();
  const { onPointerMove } = useLiquidSheen();
  const [activeId, setActiveId] = useState<string | null>("psd-svg");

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
            工作流实验室
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            已验证的 AI 实战工作流
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            展示团队在真实作业与订单中跑通的 3 条工作流。轻点任意卡片查看详情，支持看免费教程自制，或直接走快捷托管。
          </p>
        </motion.section>

        <section className="mt-8 grid items-start gap-5 lg:grid-cols-3">
          {LAB_WORKFLOWS.map((wf) => {
            const Icon = wf.icon;
            const isSelected = activeId === wf.id;
            return (
              <article
                key={wf.id}
                onPointerMove={onPointerMove}
                className={`glass-sheen flex flex-col justify-between rounded-[28px] p-6 ${
                  isSelected
                    ? "glass-active"
                    : "glass-surface glass-surface-interactive"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isSelected}
                  onClick={() => setActiveId(isSelected ? null : wf.id)}
                  className="w-full rounded-2xl text-left focus-visible:outline-offset-4"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl transition-colors ${
                        isSelected
                          ? "bg-[var(--accent)] text-white shadow-md"
                          : "bg-black/5 text-[var(--text-primary)] dark:bg-white/10"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)]">
                        {wf.status}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[var(--text-tertiary)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isSelected ? "rotate-180 text-[var(--accent)]" : "rotate-0"
                        }`}
                      />
                    </div>
                  </div>

                  <h2 className="mt-5 text-lg font-bold text-[var(--text-primary)]">
                    {wf.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {wf.desc}
                  </p>
                </button>

                <div
                  className="accordion-grid"
                  data-open={isSelected ? "true" : "false"}
                >
                  <div className="accordion-inner">
                    <p className="mt-4 rounded-2xl border border-white/40 bg-white/45 p-3.5 text-xs leading-relaxed text-[var(--text-primary)] dark:border-white/10 dark:bg-white/[0.07]">
                      {wf.detail}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4 text-xs dark:border-white/10">
                  <Link
                    href={`/tutorials/${wf.tutorialSlug}`}
                    className="font-medium text-[var(--accent)] hover:underline"
                  >
                    看免费教程 →
                  </Link>
                  <button
                    type="button"
                    onClick={() => openCommunitySheet("study")}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[var(--text-primary)] px-3.5 font-medium text-[var(--bg-base)] transition-opacity hover:opacity-90"
                  >
                    进群体验 <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
