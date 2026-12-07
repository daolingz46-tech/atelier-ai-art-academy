"use client";

import Link from "next/link";
import { logoUrl } from "@/components/CosmosStudioHero";

const MARQUEE_TOOLS = [
  { name: "Photopea · 在线改 PSD", logo: "photoshop.svg", fullBleed: true, href: "/software?focus=photopea" },
  { name: "Blender LTS · 开源 3D", logo: "blender.svg", href: "/software?focus=blender" },
  { name: "Figma 教育版 · 展板排版", logo: "figma.svg", href: "/software?focus=figma-edu" },
  { name: "DaVinci Resolve · 免费调色", logo: "davinci.svg", href: "/software?focus=davinci-resolve" },
  { name: "Inkscape · 无损 SVG", logo: "inkscape.svg", href: "/software?focus=inkscape" },
  { name: "Krita · 开源绘画动画", logo: "krita.svg", href: "/software?focus=krita" },
  { name: "展板转可编辑 PSD 实战", logo: "jimeng.svg", href: "/tutorials/poster-to-editable-psd-svg" },
  { name: "3D 拆层交互实验室", logo: "comfyui.svg", href: "/tools" },
  { name: "1 小时 AI 短片工作流", logo: "sora.svg", href: "/tutorials/muse-ai-video-davinci-workflow" },
];

/**
 * Inspired by SpaceDesign `motion-marquee-strip` (Stripe / Vercel DNA):
 * - Smooth edge-fade mask on left & right
 * - Automatically pauses on hover so students can click any tool straight to details
 * - Uses official SVG logos honoring NEXT_PUBLIC_BASE_PATH
 */
export function ToolMarqueeStrip() {
  return (
    <div className="border-y border-[var(--line)] bg-[var(--surface)]/75 py-3.5 backdrop-blur-sm">
      <div className="sd-marquee-mask mx-auto max-w-6xl">
        <div className="sd-marquee-track">
          {[...MARQUEE_TOOLS, ...MARQUEE_TOOLS].map((item, i) => (
            <Link
              key={`${item.name}-${i}`}
              href={item.href}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-2xs transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-md ${
                  item.fullBleed ? "" : "bg-white p-0.5 dark:bg-[#f8f9fb]"
                }`}
              >
                <img
                  src={logoUrl(item.logo)}
                  alt=""
                  loading="lazy"
                  className={
                    item.fullBleed
                      ? "h-full w-full object-cover"
                      : "h-full w-full object-contain"
                  }
                />
              </span>
              <span className="whitespace-nowrap">{item.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
