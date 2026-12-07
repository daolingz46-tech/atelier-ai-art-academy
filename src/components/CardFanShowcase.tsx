"use client";

import React, { useState } from "react";
import { Layers, Sparkles, GraduationCap } from "lucide-react";

/**
 * Inspired by SpaceDesign `motion-card-split` (60fps.design Card Split DNA):
 * - Three stacked studio cards fan out smoothly by ±14° on hover or tap
 * - Spring overshoot curve `cubic-bezier(0.34, 1.4, 0.64, 1)`
 * - Right card aligns text right so zero characters are occluded by center card
 */
export function CardFanShowcase() {
  const [fanned, setFanned] = useState(true);

  return (
    <button
      type="button"
      onMouseEnter={() => setFanned(true)}
      onClick={() => setFanned((v) => !v)}
      aria-label="切换三卡扇形展开预览"
      className="relative flex h-44 w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)]/70 select-none text-left transition-colors hover:border-[var(--line-strong)]"
    >
      <div className="relative flex h-36 w-72 items-center justify-center">
        {/* Left Card */}
        <div
          className="absolute flex h-32 w-28 flex-col justify-between rounded-2xl border border-white/25 bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-3 text-white shadow-[0_16px_32px_-14px_rgba(15,23,42,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
          style={{
            transform: fanned
              ? "translate(-82px, 6px) rotate(-14deg) scale(0.95)"
              : "translate(0px, 4px) rotate(-4deg) scale(0.92)",
          }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/15">
            <Layers className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-xs font-bold leading-tight">免费软件</p>
            <p className="mt-0.5 text-[10px] text-white/75">省 ¥13,952+</p>
          </div>
        </div>

        {/* Right Card (Right-aligned so text stays 100% unobstructed) */}
        <div
          className="absolute flex h-32 w-28 flex-col items-end justify-between rounded-2xl border border-white/25 bg-gradient-to-br from-[#e5484d] to-[#b91c1c] p-3 text-right text-white shadow-[0_16px_32px_-14px_rgba(185,28,28,0.4)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
          style={{
            transform: fanned
              ? "translate(82px, 6px) rotate(14deg) scale(0.95)"
              : "translate(0px, 4px) rotate(4deg) scale(0.92)",
          }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/20">
            <GraduationCap className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-xs font-bold leading-tight">美术专升本</p>
            <p className="mt-0.5 text-[10px] text-white/85">周六晚答疑</p>
          </div>
        </div>

        {/* Center Hero Card */}
        <div
          className="relative z-10 flex h-32 w-28 flex-col justify-between rounded-2xl border border-white/30 bg-gradient-to-br from-[#0055ff] to-[#1d4ed8] p-3 text-white shadow-[0_20px_38px_-14px_rgba(0,85,255,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
          style={{
            transform: fanned
              ? "translateY(-8px) scale(1.04)"
              : "translateY(0px) scale(1)",
          }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/20">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-xs font-bold leading-tight">AI 实战流</p>
            <p className="mt-0.5 text-[10px] text-white/85">3天 → 3小时</p>
          </div>
        </div>
      </div>

      <span className="pointer-events-none absolute bottom-2 right-3 font-mono text-[10px] text-[var(--text-tertiary)]">
        {fanned ? "轻点收拢" : "轻点展开"}
      </span>
    </button>
  );
}
