"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import {
  X,
  Users,
  MessageSquare,
  Copy,
  Check,
  ArrowUpRight,
  Calendar,
} from "lucide-react";
import {
  APPLE_SPRING,
  APPLE_SPRING_SNAPPY,
  TAP_FEEDBACK_PILL,
} from "@/lib/motion";

export type CommunityTab = "study" | "upgrade";

interface CommunitySheetProps {
  isOpen: boolean;
  initialTab: CommunityTab;
  onClose: () => void;
  onCopied: (message: string) => void;
}

const GROUPS = {
  study: {
    icon: Users,
    badge: "学长带队 · 作业提效",
    title: "AI + 设计工作流学习群",
    desc: "免费设计软件安装配置互助、展板转 PSD/SVG 与视频作业排错，以及赶作业快捷托管交付。",
    highlights: [
      "开源/教育版软件安装避坑答疑",
      "分享实测 AI 提示词与分层文件样例",
      "需要快捷交付时可直接对接托管流程",
    ],
    keyword: "美院AI学习",
    schedule: "每日在线交流 · 实测案例持续更新",
  },
  upgrade: {
    icon: MessageSquare,
    badge: "老师坐镇 · 升学答疑",
    title: "美术专升本咨询与答疑群",
    desc: "由具备考研与教培一线经验的老师主讲，同步周口及周边院校升本政策、专业课与英语规划。",
    highlights: [
      "周口及周边美术专升本政策与院校解读",
      "每周一至周五群内收集问题，周六晚集中答疑",
      "与工具学习群完全隔离，绝不刷屏干扰备考",
    ],
    keyword: "美术专升本",
    schedule: "每周六晚小范围语音/文字集中答疑",
  },
} as const;

/**
 * Apple iOS 27 Liquid Glass BottomSheet informed by Astryx BottomSheet guidelines:
 * - Follow-finger drag-to-dismiss with elastic resistance (interruptible)
 * - Scrim + Escape key dismissal without leaving the user's current page
 * - Clear 4.5:1 contrast & keyboard focus boundaries
 */
export function CommunitySheet({
  isOpen,
  initialTab,
  onClose,
  onCopied,
}: CommunitySheetProps) {
  const [tab, setTab] = useState<CommunityTab>(initialTab);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setCopied(false);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const current = GROUPS[tab];
  const Icon = current.icon;

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 420) {
      onClose();
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(current.keyword);
    setCopied(true);
    onCopied(`已复制进群口令「${current.keyword}」，微信备注即可快速通过`);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="加入学习群或美术专升本咨询群"
        >
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/35 backdrop-blur-sm dark:bg-black/60"
          />

          {/* Liquid Glass Draggable Sheet */}
          <motion.div
            initial={{ y: "100%", opacity: 0.85 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0.6 }}
            transition={APPLE_SPRING}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.08, bottom: 0.65 }}
            onDragEnd={handleDragEnd}
            className="glass-active relative z-10 w-full max-w-lg rounded-t-[32px] bg-[rgba(242,246,252,0.92)] p-5 pb-8 backdrop-blur-3xl dark:bg-[rgba(12,18,32,0.94)] sm:rounded-[32px] sm:p-7"
          >
            {/* Native iOS Grab Handle */}
            <div className="mx-auto mb-4 h-1.5 w-11 rounded-full bg-black/20 dark:bg-white/25 sm:hidden" />

            {/* Header */}
            <div className="flex items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="选择社群类型"
                className="glass-pill relative inline-flex rounded-full p-1"
              >
                {(
                  [
                    { key: "study", label: "AI+设计学习群" },
                    { key: "upgrade", label: "专升本咨询群" },
                  ] as const
                ).map((item) => {
                  const active = tab === item.key;
                  return (
                    <button
                      key={item.key}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => {
                        setTab(item.key);
                        setCopied(false);
                      }}
                      className="relative min-h-[34px] rounded-full px-3.5 text-xs font-medium transition-colors"
                    >
                      {active && (
                        <motion.span
                          layoutId="sheet-group-pill"
                          transition={APPLE_SPRING}
                          className="glass-active absolute inset-0 rounded-full"
                        />
                      )}
                      <span
                        className={`relative z-10 ${
                          active
                            ? "font-semibold text-[var(--text-primary)]"
                            : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <motion.button
                type="button"
                whileTap={TAP_FEEDBACK_PILL}
                onClick={onClose}
                aria-label="关闭窗口"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/5 text-[var(--text-secondary)] hover:bg-black/10 hover:text-[var(--text-primary)] dark:bg-white/10 dark:hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            {/* Sheet Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="mt-5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent)] text-white shadow-md">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="text-[11px] font-semibold text-[var(--accent)]">
                      {current.badge}
                    </span>
                    <h2 className="text-lg font-bold text-[var(--text-primary)]">
                      {current.title}
                    </h2>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {current.desc}
                </p>

                <ul className="mt-4 space-y-2 rounded-2xl bg-black/[0.045] p-4 text-xs text-[var(--text-primary)] dark:bg-white/[0.06]">
                  {current.highlights.map((h, i) => (
                    <li key={i} className="leading-relaxed">
                      • {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
                  <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{current.schedule}</span>
                </div>

                {/* Primary Actions */}
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <motion.button
                    type="button"
                    whileTap={TAP_FEEDBACK_PILL}
                    onClick={handleCopy}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-5 text-sm font-medium text-[var(--bg-base)] shadow-md transition-opacity hover:opacity-90"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="chk"
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.6, opacity: 0 }}
                          transition={APPLE_SPRING_SNAPPY}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Check className="h-4 w-4" /> 已复制「{current.keyword}」
                        </motion.span>
                      ) : (
                        <motion.span
                          key="cpy"
                          initial={{ scale: 0.85, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.85, opacity: 0 }}
                          transition={APPLE_SPRING_SNAPPY}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="h-4 w-4" /> 一键复制进群口令：{current.keyword}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  <Link
                    href="/upgrade"
                    onClick={onClose}
                    className="glass-surface glass-surface-interactive inline-flex min-h-[46px] items-center justify-center gap-1 rounded-full px-5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    看公告与答疑 <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
