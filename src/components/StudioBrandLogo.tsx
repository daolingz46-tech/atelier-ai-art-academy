"use client";

import React from "react";

interface StudioBrandLogoProps {
  className?: string;
  colorful?: boolean;
}

/**
 * 新画室 ATELIER.AI 品牌星环徽标
 * 融合 Cosmos 式几何点阵秩序与「设计软件 × AI 灵感」多光谱星芒：
 * 外圈 6 枚色点对应 PS / AE / CAD / 豆包 / 即梦 / Claude 等核心工具光谱，中心为 AI 四芒星。
 */
export function StudioBrandLogo({
  className = "h-7 w-7",
  colorful = true,
}: StudioBrandLogoProps) {
  const dots = [
    { cx: 16, cy: 4.5, fill: colorful ? "#31A8FF" : "currentColor" }, // PS Cyan
    { cx: 25.96, cy: 10.25, fill: colorful ? "#9999FF" : "currentColor" }, // PR/AE Violet
    { cx: 25.96, cy: 21.75, fill: colorful ? "#E04F5F" : "currentColor" }, // CAD Crimson
    { cx: 16, cy: 27.5, fill: colorful ? "#10A37F" : "currentColor" }, // GPT Emerald
    { cx: 6.04, cy: 21.75, fill: colorful ? "#D97757" : "currentColor" }, // Claude Terracotta
    { cx: 6.04, cy: 10.25, fill: colorful ? "#6366F1" : "currentColor" }, // 豆包/即梦 Indigo
  ];

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {dots.map((dot, idx) => (
        <circle key={idx} cx={dot.cx} cy={dot.cy} r="2.75" fill={dot.fill} />
      ))}
      {/* Center AI Spark / Pen-Nib Star */}
      <path
        d="M16 9.6C16.55 13.05 18.95 15.45 22.4 16C18.95 16.55 16.55 18.95 16 22.4C15.45 18.95 13.05 16.55 9.6 16C13.05 15.45 15.45 13.05 16 9.6Z"
        fill={colorful ? "url(#atelier-spark-grad)" : "currentColor"}
      />
      {colorful && (
        <defs>
          <linearGradient
            id="atelier-spark-grad"
            x1="9.6"
            y1="9.6"
            x2="22.4"
            y2="22.4"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#0066CC" />
            <stop offset="0.52" stopColor="#7C5CFF" />
            <stop offset="1" stopColor="#D93F26" />
          </linearGradient>
        </defs>
      )}
    </svg>
  );
}
