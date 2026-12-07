"use client";

import React, { useState } from "react";
import { RotateCw } from "lucide-react";

const FLIP_ITEMS = [
  {
    id: "cost",
    index: "01",
    kicker: "软件年费真相",
    frontTitle: "大学四年正版设计软件要花多少？",
    frontHint: "轻点翻卡看平替省钱实测",
    backNumber: "¥13,952+",
    backLabel: "用开源与学生教育版立省",
    backNote: "Photopea + Blender + Inkscape + Figma 教育版全部合规 ¥0",
  },
  {
    id: "time",
    index: "02",
    kicker: "展板出稿提速",
    frontTitle: "一张美院展览海报要熬几个通宵？",
    frontHint: "轻点翻卡看 AI 分层实测",
    backNumber: "25 分钟",
    backLabel: "从 AI 干净底图到分层 PSD",
    backNote: "旧方法纯手搓 6–10 小时；AI 底图 + 矢量 + 可改字直接提速 14 倍",
  },
  {
    id: "edit",
    index: "03",
    kicker: "老师让改字怎么办",
    frontTitle: "AI 生成图里中文字乱码怎么救？",
    frontHint: "轻点翻卡看 30 秒改稿方案",
    backNumber: "30 秒",
    backLabel: "独立 TEXT_EDITABLE 文字层",
    backNote: "不再死图硬修，浏览器打开 Photopea 直接双击改字重新导出",
  },
] as const;

/**
 * Inspired by SpaceDesign `motion-card-flip-3d` (60fps.design Stats Flip DNA):
 * - True 180-deg 3D perspective flip with `backface-visibility: hidden`
 * - Tactile click/tap flip so visitors actively reveal real tested metrics
 * - Strict `tabular-nums` on every big stat number
 */
export function FlipMetricCards({ className = "mb-6" }: { className?: string }) {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({
    time: true,
  });

  const toggle = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className={`grid gap-4 md:grid-cols-3 ${className}`}>
      {FLIP_ITEMS.map((item) => {
        const flipped = !!flippedIds[item.id];
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => toggle(item.id)}
            aria-pressed={flipped}
            className="sd-flip-scene group h-40 w-full cursor-pointer text-left focus-visible:rounded-[20px]"
          >
            <div className="sd-flip-card" data-flipped={flipped ? "true" : "false"}>
              {/* Front Face (Dark Obsidian Studio Card with diagonal sheen) */}
              <div className="sd-flip-face relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-white/12 bg-gradient-to-br from-[#16181f] via-[#1f2433] to-[#111827] p-5 text-white shadow-[0_18px_36px_-18px_rgba(15,23,42,0.45)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-10 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-500 -translate-x-full group-hover:translate-x-full group-hover:opacity-100"
                />
                <div className="flex items-center justify-between text-[11px] text-white/65">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-mono tabular-nums text-white/50">{item.index} //</span>
                    <span>{item.kicker}</span>
                  </span>
                  <RotateCw className="h-3.5 w-3.5 text-white/60 transition-transform duration-300 group-hover:rotate-45" />
                </div>
                <p className="text-base font-bold leading-snug tracking-[-0.015em] text-white">
                  {item.frontTitle}
                </p>
                <span className="text-[11px] font-medium text-[#93c5fd]">
                  {item.frontHint} →
                </span>
              </div>

              {/* Back Face (Crisp Architectural Data Reveal) */}
              <div className="sd-flip-face sd-flip-back flex flex-col justify-between rounded-[20px] border border-[var(--accent)]/40 bg-[var(--surface)] p-5 shadow-[0_18px_36px_-18px_rgba(0,85,255,0.2)]">
                <div className="flex items-center justify-between text-[11px] text-[var(--text-tertiary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-mono tabular-nums opacity-75">{item.index} //</span>
                    <span>{item.kicker}</span>
                  </span>
                  <span className="font-medium text-[var(--accent)]">再点翻回</span>
                </div>
                <div>
                  <p className="text-3xl font-extrabold leading-none tracking-[-0.03em] text-[var(--accent)] tabular-nums">
                    {item.backNumber}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-[var(--text-primary)]">
                    {item.backLabel}
                  </p>
                </div>
                <p className="line-clamp-2 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  {item.backNote}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
