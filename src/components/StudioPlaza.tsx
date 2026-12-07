"use client";

import Link from "next/link";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SOFTWARE_LIST } from "@/data/software";
import { TUTORIAL_LIST } from "@/data/tutorials";
import { useApp } from "@/components/Providers";
import { logoUrl } from "@/components/CosmosStudioHero";
import { useLiquidSheen } from "@/components/useLiquidSheen";
import { APPLE_SPRING } from "@/lib/motion";

type PlazaTab = "all" | "ai" | "software" | "tutorials";

interface PlazaCardItem {
  id: string;
  tab: Exclude<PlazaTab, "all">;
  title: string;
  meta: string;
  description: string;
  tag: string;
  logo: string;
  fullBleed?: boolean;
  copyLabel: string;
  copyContent: string;
  actionLabel: string;
  actionHref: string;
  external?: boolean;
}

const SOFTWARE_LOGO_MAP: Record<string, { file: string; fullBleed?: boolean }> = {
  blender: { file: "blender.svg" },
  "figma-edu": { file: "figma.svg" },
  photopea: { file: "photoshop.svg", fullBleed: true },
  "davinci-resolve": { file: "davinci.svg" },
  inkscape: { file: "inkscape.svg" },
  krita: { file: "krita.svg" },
};

const TUTORIAL_LOGO_MAP: Record<string, { file: string; fullBleed?: boolean }> = {
  "poster-to-editable-psd-svg": { file: "photoshop.svg", fullBleed: true },
  "muse-ai-video-davinci-workflow": { file: "davinci.svg" },
  "blender-ai-product-render": { file: "blender.svg" },
  "krita-ai-fashion-illustration": { file: "krita.svg" },
};

const AI_TOOL_CARDS: PlazaCardItem[] = [
  {
    id: "ai-jimeng",
    tab: "ai",
    title: "即梦 AI",
    meta: "字节跳动 · jimeng.jianying.com",
    description:
      "中文理解极佳的 AI 绘画与视频生成平台，适合快速产出展板主视觉底图、氛围概念图与分镜动态镜头。",
    tag: "AI 绘画与视频",
    logo: "jimeng.svg",
    copyLabel: "复制玩法",
    copyContent:
      "即梦 AI 展板底图公式：[主体与材质] + [瑞士网格构图，顶部大面积干净留白] + [no text, 无文字] → 导出进 Photopea 排版。",
    actionLabel: "官网",
    actionHref: "https://jimeng.jianying.com/",
    external: true,
  },
  {
    id: "ai-doubao",
    tab: "ai",
    title: "豆包",
    meta: "字节跳动 · doubao.com",
    description:
      "日常高频灵感助手，用来拆解设计命题、润色中英文生图提示词，以及整理作品集项目说明文案。",
    tag: "灵感与文案",
    logo: "doubao.svg",
    copyLabel: "复制玩法",
    copyContent:
      "豆包提示词润色：把我的课程主题拆解成 3 套视觉风格方向（材质、配色、构图留白），并输出可直接用于即梦/MJ 的画面描述。",
    actionLabel: "官网",
    actionHref: "https://www.doubao.com/",
    external: true,
  },
  {
    id: "ai-claude",
    tab: "ai",
    title: "Claude",
    meta: "Anthropic · claude.ai",
    description:
      "逻辑与审美最稳的大模型，擅长梳理策展叙事、撰写设计研究报告，以及直接生成高完成度交互作品集网站。",
    tag: "策划与前端",
    logo: "claude.svg",
    copyLabel: "复制玩法",
    copyContent:
      "Claude 作品集辅助：根据我的 4 个毕业设计项目，按「问题洞察 → 过程推演 → 最终落地」重写策展级项目阐述。",
    actionLabel: "官网",
    actionHref: "https://claude.ai/",
    external: true,
  },
  {
    id: "ai-gpt",
    tab: "ai",
    title: "ChatGPT",
    meta: "OpenAI · chatgpt.com",
    description:
      "多模态识图与综合推演主力，丢入参考海报或白模截图即可反推构图网格、灯光布景与色彩比例。",
    tag: "多模态推理",
    logo: "openai.svg",
    copyLabel: "复制玩法",
    copyContent:
      "ChatGPT 识图反推：分析这张海报的视觉动线、字体层级和 3 个主色 HEX 色值，帮我套用到新的美院展览主题中。",
    actionLabel: "官网",
    actionHref: "https://chatgpt.com/",
    external: true,
  },
  {
    id: "ai-midjourney",
    tab: "ai",
    title: "Midjourney",
    meta: "Midjourney · midjourney.com",
    description:
      "质感与摄影光影天花板，适合前期情绪板（Moodboard）探索、材质肌理参考与品牌主视觉定调。",
    tag: "视觉定调",
    logo: "midjourney.svg",
    copyLabel: "复制玩法",
    copyContent:
      "Midjourney 情绪板：利用 --sref 风格参考参数锁定一套统一光影与胶片质感，批量产出同系列展板视觉素材。",
    actionLabel: "官网",
    actionHref: "https://www.midjourney.com/",
    external: true,
  },
  {
    id: "ai-comfyui",
    tab: "ai",
    title: "ComfyUI",
    meta: "开源节点流 · github.com/comfyanonymous",
    description:
      "工业级开源节点式生图工作流，配合 Blender 白模深度图与线稿控制，实现 100% 忠于结构的精准渲染。",
    tag: "精准控图",
    logo: "comfyui.svg",
    copyLabel: "复制玩法",
    copyContent:
      "ComfyUI 控图流：Blender 导出 Depth 深度图 + Freestyle 线稿 → 接入 ControlNet 批量测试 4 套 CMF 材质方案。",
    actionLabel: "GitHub",
    actionHref: "https://github.com/comfyanonymous/ComfyUI",
    external: true,
  },
  {
    id: "ai-cursor",
    tab: "ai",
    title: "Cursor",
    meta: "Anysphere · cursor.com",
    description:
      "面向设计师的 AI 代码编辑器，不用死背前端语法，用自然语言即可把 Figma 设计稿做成可上线交互网页。",
    tag: "交互原型",
    logo: "cursor.svg",
    copyLabel: "复制玩法",
    copyContent:
      "Cursor 作品集实战：把我的视觉规范与作品图片放进项目目录，让 AI 生成带丝滑过渡动效的个人作品集网站并部署到 GitHub Pages。",
    actionLabel: "官网",
    actionHref: "https://www.cursor.com/",
    external: true,
  },
  {
    id: "ai-deepseek",
    tab: "ai",
    title: "DeepSeek",
    meta: "深度求索 · chat.deepseek.com",
    description:
      "免费开放的深度推理模型，适合论文文献梳理、设计方法论拆解与美术专升本高频考点归纳。",
    tag: "深度推理",
    logo: "deepseek.svg",
    copyLabel: "复制玩法",
    copyContent:
      "DeepSeek 毕业论文辅助：帮我梳理「生成式 AI 对平面设计工作流的影响」的文献脉络与 3 级论文提纲。",
    actionLabel: "官网",
    actionHref: "https://chat.deepseek.com/",
    external: true,
  },
  {
    id: "ai-sora",
    tab: "ai",
    title: "Sora",
    meta: "OpenAI · sora.com",
    description:
      "高物理真实感的文生视频与分镜推演工具，配合达芬奇调色，零拍摄预算即可完成数媒概念短片。",
    tag: "动态影像",
    logo: "sora.svg",
    copyLabel: "复制玩法",
    copyContent:
      "Sora 短片工作流：按「远景建置 → 中景主体 → 材质特写」拆分 5 秒单运镜片段，导出进 DaVinci 统一胶片 LUT 调色。",
    actionLabel: "官网",
    actionHref: "https://sora.com/",
    external: true,
  },
];

const SOFTWARE_CARDS: PlazaCardItem[] = SOFTWARE_LIST.filter((s) => s.featured).map(
  (sw) => {
    const logoCfg = SOFTWARE_LOGO_MAP[sw.id] ?? { file: "figma.svg" };
    return {
      id: `sw-${sw.id}`,
      tab: "software",
      title: sw.name,
      meta: `${sw.license} · ${sw.replaces}`,
      description: sw.summary,
      tag: sw.category,
      logo: logoCfg.file,
      fullBleed: logoCfg.fullBleed,
      copyLabel: "复制玩法",
      copyContent: `${sw.name} × AI 玩法：${sw.aiCombo}`,
      actionLabel: "官网",
      actionHref: sw.officialUrl,
      external: true,
    };
  }
);

const TUTORIAL_CARDS: PlazaCardItem[] = TUTORIAL_LIST.map((tut) => {
  const logoCfg = TUTORIAL_LOGO_MAP[tut.slug] ?? { file: "figma.svg" };
  return {
    id: `tut-${tut.slug}`,
    tab: "tutorials",
    title: tut.title,
    meta: `${tut.testedTime} · ${tut.realCost}`,
    description: tut.summary,
    tag: tut.category,
    logo: logoCfg.file,
    fullBleed: logoCfg.fullBleed,
    copyLabel: "复制步骤",
    copyContent: `${tut.title}：\n${tut.steps.map((s) => `${s.number}. ${s.title}`).join("\n")}`,
    actionLabel: "看全文",
    actionHref: `/tutorials/${tut.slug}`,
    external: false,
  };
});

const ALL_CARDS: PlazaCardItem[] = [
  ...AI_TOOL_CARDS.slice(0, 3),
  ...SOFTWARE_CARDS.slice(0, 3),
  ...TUTORIAL_CARDS.slice(0, 3),
];

export function StudioPlaza() {
  const { showToast } = useApp();
  const { onPointerMove } = useLiquidSheen();
  const [activeTab, setActiveTab] = useState<PlazaTab>("all");
  const [hoveredTab, setHoveredTab] = useState<PlazaTab | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const tabs: { key: PlazaTab; label: string; count: string }[] = [
    { key: "all", label: "精选推荐", count: String(ALL_CARDS.length).padStart(2, "0") },
    { key: "ai", label: "AI 工具库", count: String(AI_TOOL_CARDS.length).padStart(2, "0") },
    { key: "software", label: "免费软件库", count: String(SOFTWARE_LIST.length).padStart(2, "0") },
    { key: "tutorials", label: "实战工作流", count: String(TUTORIAL_LIST.length).padStart(2, "0") },
  ];

  const items =
    activeTab === "all"
      ? ALL_CARDS
      : activeTab === "ai"
        ? AI_TOOL_CARDS
        : activeTab === "software"
          ? SOFTWARE_CARDS
          : TUTORIAL_CARDS;

  const moreLink =
    activeTab === "tutorials"
      ? { href: "/tutorials", label: "查看全部实战教程" }
      : { href: "/software", label: "查看全部免费软件" };

  const handleCopy = (item: PlazaCardItem) => {
    navigator.clipboard?.writeText(item.copyContent);
    setCopiedId(item.id);
    showToast(`已复制「${item.title}」的实战用法`);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section
      id="plaza"
      className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent)]">
              STUDIO PLAZA
            </p>
            <h2 className="mt-1.5 text-[clamp(26px,3.4vw,38px)] font-bold leading-[1.15] tracking-[-0.03em] text-[var(--text-primary)]">
              软件、AI 工具与实测工作流
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
            每一款工具都经过美院课程与真实交稿实测，点击即可复制配套 AI 玩法或直达官方入口。
          </p>
        </div>

        {/* SpaceDesign-style Sticky Left Rail + 3-Column Architectural Card Wall */}
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Sticky Apple Liquid Glass Category Rail */}
          <aside className="min-w-0 lg:col-span-3">
            <nav
              aria-label="精选广场分类导航"
              onPointerMove={onPointerMove}
              onMouseLeave={() => setHoveredTab(null)}
              className="apple-liquid-panel grid grid-cols-2 gap-1 rounded-[22px] p-1.5 lg:sticky lg:top-24 lg:flex lg:flex-col"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.key;
                const hovered = hoveredTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onMouseEnter={() => setHoveredTab(tab.key)}
                    onClick={() => setActiveTab(tab.key)}
                    className={`relative flex items-center justify-between gap-2 rounded-2xl px-3 py-2.5 text-left text-[13px] transition-colors active:scale-[0.98] sm:px-3.5 sm:text-sm ${
                      active
                        ? "font-semibold text-[var(--text-primary)]"
                        : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {hovered && !active && (
                      <motion.span
                        layoutId="plaza-rail-hover"
                        transition={APPLE_SPRING}
                        className="apple-liquid-hover-pill absolute inset-0 rounded-2xl"
                      />
                    )}
                    {active && (
                      <motion.span
                        layoutId="plaza-rail-active"
                        transition={APPLE_SPRING}
                        className="apple-liquid-active-pill absolute inset-0 rounded-2xl"
                      />
                    )}
                    <span className="relative z-10 inline-flex min-w-0 items-center gap-2 truncate">
                      {active && (
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0071e3] dark:bg-[#60a5fa]" />
                      )}
                      <span className="truncate">{tab.label}</span>
                    </span>
                    <span
                      className={`relative z-10 shrink-0 font-mono text-xs tabular-nums ${
                        active
                          ? "font-semibold text-[#0071e3] dark:text-[#60a5fa]"
                          : "text-[var(--text-tertiary)]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right 3-Column Card Grid (Matches Uploaded Skills Screenshot Aesthetic) */}
          <div className="min-w-0 lg:col-span-9">
            <div
              key={activeTab}
              className="pane-reveal grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3"
            >
              {items.map((item) => {
                const copied = copiedId === item.id;
                return (
                  <article
                    key={item.id}
                    onPointerMove={onPointerMove}
                    className="studio-card glass-sheen flex min-w-0 flex-col justify-between overflow-hidden rounded-[20px] p-4 sm:p-5"
                  >
                    <div className="min-w-0">
                      {/* Top Row: Real Circular/Squircle Official Logo + Title + Meta */}
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--line)] ${
                            item.fullBleed
                              ? ""
                              : "bg-white p-1.5 dark:bg-[#f8f9fb]"
                          }`}
                        >
                          <img
                            src={logoUrl(item.logo)}
                            alt={item.title}
                            loading="lazy"
                            className={
                              item.fullBleed
                                ? "h-full w-full object-cover"
                                : "h-full w-full object-contain"
                            }
                          />
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-[14px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                            {item.title}
                          </h3>
                          <p className="truncate font-mono text-[11px] text-[var(--text-tertiary)]">
                            {item.meta}
                          </p>
                        </div>
                      </div>

                      {/* Middle: Concise 2-Line Value Prop */}
                      <p className="mt-3.5 line-clamp-2 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom Row: Soft Gray Category Pill Left + Two Hairline Pill Actions Right */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="truncate rounded-full bg-[var(--surface-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                        {item.tag}
                      </span>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopy(item)}
                          className={`inline-flex h-7 min-w-[74px] items-center justify-center gap-1 rounded-full border px-2.5 text-[11px] font-medium transition-colors ${
                            copied
                              ? "border-[#16A34A] bg-[#16A34A]/10 text-[#16A34A]"
                              : "border-[var(--line)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--line-strong)] hover:bg-[var(--surface-soft)]"
                          }`}
                        >
                          {copied && <Check className="h-3 w-3" />}
                          {copied ? "已复制" : item.copyLabel}
                        </button>

                        {item.external ? (
                          <a
                            href={item.actionHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-7 items-center gap-0.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--surface-soft)]"
                          >
                            {item.actionLabel}
                            <ArrowUpRight className="h-3 w-3 opacity-70" />
                          </a>
                        ) : (
                          <Link
                            href={item.actionHref}
                            className="inline-flex h-7 items-center gap-0.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--line-strong)] hover:bg-[var(--surface-soft)]"
                          >
                            {item.actionLabel}
                            <ArrowUpRight className="h-3 w-3 opacity-70" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Centered "查看全部 →" Hairline Pill (Exact Match to Screenshot) */}
            <div className="mt-8 flex justify-center">
              <Link
                href={moreLink.href}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-6 text-xs font-medium text-[var(--text-primary)] shadow-xs transition-all hover:-translate-y-px hover:border-[var(--line-strong)] hover:bg-[var(--surface-soft)]"
              >
                {moreLink.label}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
