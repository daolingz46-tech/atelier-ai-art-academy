"use client";

import React, { useRef, useState } from "react";
import { MoveHorizontal, Layers, Type, Sparkles, Lock } from "lucide-react";

/**
 * 1:1 pointer-following draggable Before/After art poster specimen.
 * Demonstrates the real value of "Free Design Software × AI" visually
 * for art academy students, with zero-latency direct manipulation.
 */
export function InteractivePosterCompare() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(38);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(12, Math.min(88, raw)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="左右拖动对比：旧方法死图 vs 设计结合 AI 分层稿"
      aria-valuemin={12}
      aria-valuemax={88}
      aria-valuenow={Math.round(percent)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPercent((p) => Math.max(12, p - 6));
        if (e.key === "ArrowRight") setPercent((p) => Math.min(88, p + 6));
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative h-64 w-full cursor-ew-resize overflow-hidden rounded-[24px] border border-white/40 select-none touch-none dark:border-white/15 sm:h-72"
    >
      {/* RIGHT LAYER (Base): Design × AI Editable Layered Poster */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0e172a] via-[#162749] to-[#1e1b3a] p-4 text-white sm:p-7">
        {/* Crisp Vector Grid Background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(140,195,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(140,195,255,0.45) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Decorative Bauhaus Vector Shapes */}
        <div className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full bg-gradient-to-br from-[#3b9cff]/55 to-[#8e7dff]/35 blur-2xl" />
        <div className="pointer-events-none absolute bottom-5 right-8 h-28 w-28 rounded-full border border-[#64b5ff]/55 bg-gradient-to-tr from-[#3b9cff]/30 to-[#ff7a61]/30 backdrop-blur-sm" />
        <div className="pointer-events-none absolute bottom-10 right-24 h-16 w-16 rotate-12 rounded-2xl border border-white/40 bg-white/10 backdrop-blur-md" />

        {/* Top Label */}
        <div className="relative flex items-center justify-end">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#64b5ff]/45 bg-[#0f1d38]/75 px-2.5 py-1 text-[10px] font-medium text-[#8cc8ff] backdrop-blur-md sm:px-3 sm:text-[11px]">
            <Sparkles className="h-3 w-3 shrink-0" />
            设计 × AI · 分层 PSD
          </span>
        </div>

        {/* Simulated Editable Typography Bounding Box */}
        <div className="relative ml-auto mt-4 max-w-[185px] rounded-xl border border-dashed border-[#64b5ff]/85 bg-[#0d1933]/65 p-3 backdrop-blur-md sm:mr-2 sm:mt-5 sm:max-w-[260px] sm:p-3.5">
          {/* Corner vector handles */}
          <span className="absolute -left-1 -top-1 h-2 w-2 rounded-[2px] bg-[#64b5ff]" />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-[2px] bg-[#64b5ff]" />
          <span className="absolute -bottom-1 -left-1 h-2 w-2 rounded-[2px] bg-[#64b5ff]" />
          <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-[2px] bg-[#64b5ff]" />

          <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#8cc8ff]">
            <Type className="h-3 w-3 shrink-0" /> 可直接改字
          </div>
          <p className="mt-1 text-base font-bold leading-tight tracking-tight text-white sm:mt-1.5 sm:text-xl">
            2026 美院毕业展
          </p>
          <p className="mt-1 text-[10px] text-white/75 sm:text-[11px]">
            Photopea 分层 · Inkscape 矢量
          </p>
        </div>

        {/* Bottom Spec Pills */}
        <div className="absolute bottom-3.5 right-4 flex items-center gap-1.5 text-[10px] sm:bottom-4 sm:right-5 sm:gap-2 sm:text-[11px]">
          <span className="hidden items-center gap-1 rounded-full bg-white/12 px-2.5 py-1 text-white/90 backdrop-blur-md sm:inline-flex">
            <Layers className="h-3 w-3 text-[#64b5ff]" /> 3 层独立可改
          </span>
          <span className="rounded-full bg-[#0071e3] px-2.5 py-1 font-medium text-white">
            25 分钟 · ¥0
          </span>
        </div>
      </div>

      {/* LEFT LAYER (Clipped by slider %): Legacy Uneditable Flat Image */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#2a292d] via-[#1f1e22] to-[#161519] p-4 text-white/80 sm:p-7"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        <div className="relative flex items-center justify-start">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 text-[10px] font-medium text-white/75 backdrop-blur-md sm:px-3 sm:text-[11px]">
            <Lock className="h-3 w-3 shrink-0 text-[#ff694f]" />
            旧方法 · 死图
          </span>
        </div>

        <div className="relative mt-4 max-w-[180px] rounded-xl border border-white/15 bg-white/[0.04] p-3 sm:mt-5 sm:max-w-[250px] sm:p-3.5">
          <p className="text-[10px] text-[#ff7a61]">
            [!] 文字乱码不可改
          </p>
          <p className="mt-1 text-base font-bold leading-tight tracking-tight text-white/45 blur-[1.2px] sm:mt-1.5 sm:text-xl">
            2026 羙肙倳业屄
          </p>
          <p className="mt-1 text-[10px] text-white/45 sm:text-[11px]">
            改一行标题就要整张重画
          </p>
        </div>

        <div className="absolute bottom-3.5 left-4 flex items-center gap-2 text-[10px] sm:bottom-4 sm:left-5 sm:text-[11px]">
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-white/65">
            耗时 6–10 小时
          </span>
        </div>
      </div>

      {/* Draggable Optical Glass Divider Line & Handle */}
      <div
        className="pointer-events-none absolute inset-y-0 z-20 w-[1.5px] bg-white/80 shadow-[0_0_16px_rgba(255,255,255,0.75)]"
        style={{ left: `${percent}%` }}
      >
        <div
          className={`absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 text-white shadow-xl backdrop-blur-xl transition-transform duration-150 ${
            dragging
              ? "scale-110 bg-[#0071e3]/85"
              : "scale-100 bg-black/40"
          }`}
        >
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      {/* Subtle hint pill */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 rounded-full bg-black/45 px-3 py-1 text-[10px] text-white/75 backdrop-blur-md sm:block">
        左右拖动滑杆，直接看差异
      </div>
    </div>
  );
}
