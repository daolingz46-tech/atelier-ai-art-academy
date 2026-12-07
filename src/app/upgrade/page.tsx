"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  MessageSquare,
  Users,
  ChevronDown,
  Copy,
  Check,
} from "lucide-react";
import { ANNOUNCEMENTS, UPGRADE_QA } from "@/data/upgrade";
import { useApp } from "@/components/Providers";
import { CardFanShowcase } from "@/components/CardFanShowcase";
import { APPLE_EASE, TAP_FEEDBACK } from "@/lib/motion";

export default function UpgradePage() {
  const { showToast } = useApp();
  const [openQa, setOpenQa] = useState<number | null>(0);
  const [selectedGroup, setSelectedGroup] = useState<"study" | "upgrade">(
    "upgrade"
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, keyword: string) => {
    navigator.clipboard?.writeText(keyword);
    setCopiedKey(key);
    showToast(`已复制进群口令「${keyword}」，微信添加备注即可快速通过`);
    window.setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="px-4 pb-12 pt-6 sm:px-6 sm:pt-10">
      <div className="mx-auto max-w-6xl space-y-14">
        {/* Header */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: APPLE_EASE }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold tracking-wider text-[var(--accent)]">
            升学与社群中心
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            美术专升本公告与进群
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            一线考研及教培运营老师主导升学答疑，美院学长负责日常软件与 AI 工作流互助。两个社群严格按用途分流，各取所需、绝不打扰。
          </p>
        </motion.section>

        {/* Announcements (SpaceDesign `comp-changelog-card` Timeline) + Weekly Schedule */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              最新进展与公告
            </h2>
            <div className="studio-card divide-y divide-[var(--line)] overflow-hidden rounded-[24px]">
              {ANNOUNCEMENTS.map((ann) => (
                <div
                  key={ann.id}
                  className="grid gap-2 p-5 sm:grid-cols-[104px_1fr] sm:gap-5"
                >
                  <div className="pt-0.5 font-mono text-xs tabular-nums text-[var(--text-tertiary)]">
                    {ann.date}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                        {ann.tag}
                      </span>
                      <h3 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                        {ann.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {ann.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            {/* SpaceDesign `motion-card-split` 3-Card Fan Deck */}
            <CardFanShowcase />

            <div className="studio-card rounded-[24px] p-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
                <Calendar className="h-3.5 w-3.5" />
                每周固定答疑安排
              </div>
              <h2 className="mt-3.5 text-lg font-bold text-[var(--text-primary)]">
                老师集中答疑时间表
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                纠结要不要专升本、目标院校怎么挑、专业课与英语如何分配？先把问题发到升本群，老师每周集中答复并更新到本站。
              </p>

              <div className="mt-5 space-y-2.5 border-t border-[var(--line)] pt-4 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-[var(--text-secondary)]">问题收集</span>
                  <span className="font-medium text-[var(--text-primary)]">
                    周一至周五（群内接龙）
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[var(--text-secondary)]">集中答疑</span>
                  <span className="font-semibold text-[var(--accent)]">
                    每周六晚小范围答疑
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[var(--text-secondary)]">校园演示</span>
                  <span className="font-medium text-[var(--text-primary)]">
                    周口校园提前预约
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dual Community Cards */}
        <section id="groups">
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            按需入群（两个群用途完全分开）
          </h2>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            轻点下方卡片切换关注群组，一键复制进群口令即可快速备注通过。
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {(
              [
                {
                  key: "study",
                  icon: Users,
                  tag: "软件与 AI 提效",
                  title: "AI + 设计工作流学习群",
                  points: [
                    "免费设计软件安装与配置互助",
                    "展板转 PSD/SVG、Blender+AI、达芬奇+AI 作业答疑",
                    "实测工作流分享、比赛经验与托管交付通道",
                  ],
                  keyword: "美院AI学习",
                },
                {
                  key: "upgrade",
                  icon: MessageSquare,
                  tag: "老师坐镇答疑",
                  title: "美术专升本咨询群",
                  points: [
                    "专升本最新考纲、院校分数线与报考政策更新",
                    "专业课、手绘基础与公共英语备考节奏规划",
                    "每周老师定期集中答疑与 1v1 备考咨询预约",
                  ],
                  keyword: "美术专升本",
                },
              ] as const
            ).map((g) => {
              const Icon = g.icon;
              const active = selectedGroup === g.key;
              const copied = copiedKey === g.key;
              return (
                <motion.div
                  key={g.key}
                  whileTap={TAP_FEEDBACK}
                  onClick={() => setSelectedGroup(g.key)}
                  className={`flex cursor-pointer flex-col justify-between rounded-[28px] p-6 sm:p-7 ${
                    active
                      ? "glass-active"
                      : "glass-surface glass-surface-interactive"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-2xl transition-colors ${
                          active
                            ? "bg-[var(--text-primary)] text-[var(--bg-base)]"
                            : "bg-black/5 text-[var(--text-primary)] dark:bg-white/10"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
                        {g.tag}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
                      {g.title}
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                      {g.points.map((pt, i) => (
                        <li key={i}>• {pt}</li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5 dark:border-white/10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="text-xs text-[var(--text-secondary)]">
                      进群口令：
                      <strong className="ml-1 font-semibold text-[var(--text-primary)]">
                        {g.keyword}
                      </strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(g.key, g.keyword)}
                      className={`inline-flex min-h-[40px] min-w-[126px] items-center justify-center gap-1.5 rounded-full border px-4 text-xs font-medium transition-all ${
                        copied
                          ? "border-[#16A34A] bg-[#16A34A]/10 text-[#16A34A]"
                          : "border-transparent bg-[var(--text-primary)] text-[var(--bg-base)] hover:opacity-90"
                      }`}
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copied ? "已复制口令" : "一键复制口令"}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Smooth 120fps CSS Grid FAQ Accordion */}
        <section className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            常见问题解答
          </h2>
          <div className="mt-5 space-y-3">
            {UPGRADE_QA.map((item, idx) => {
              const isOpen = openQa === idx;
              return (
                <div
                  key={idx}
                  className={`overflow-hidden rounded-[24px] ${
                    isOpen
                      ? "glass-active"
                      : "glass-surface glass-surface-interactive"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenQa(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-[var(--text-primary)] sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--text-tertiary)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? "rotate-180 text-[var(--accent)]" : "rotate-0"
                      }`}
                    />
                  </button>
                  <div
                    className="accordion-grid"
                    data-open={isOpen ? "true" : "false"}
                  >
                    <div className="accordion-inner">
                      <div className="border-t border-black/10 px-6 pb-5 pt-3 text-sm leading-relaxed text-[var(--text-secondary)] dark:border-white/10">
                        {item.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
