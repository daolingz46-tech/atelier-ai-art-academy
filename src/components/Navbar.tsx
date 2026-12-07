"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { Menu, X, Search } from "lucide-react";
import { useApp } from "@/components/Providers";
import { StudioBrandLogo } from "@/components/StudioBrandLogo";
import { useLiquidSheen } from "@/components/useLiquidSheen";
import { APPLE_SPRING } from "@/lib/motion";

const NAV_ITEMS = [
  { href: "/", label: "首页" },
  { href: "/software", label: "免费软件" },
  { href: "/tutorials", label: "AI×设计" },
  { href: "/upgrade", label: "专升本" },
  { href: "/tools", label: "实验室" },
];

const NAV_SLIDE_SPRING = {
  type: "spring" as const,
  stiffness: 430,
  damping: 34,
  mass: 0.72,
};

/**
 * Apple iOS 26 / macOS Tahoe Liquid Glass Sculpted Top Navigation Bar:
 * - Floating translucent optical glass capsule with curved top specular edge & cursor-tracking caustic glow
 * - Recessed frosted segmented groove hosting silky `layoutId` crystal active & hover glass pills
 * - Milled glass CmdK trigger + SpaceDesign Day/Night morph toggle + Apple #0071E3 liquid glass CTA
 * - Floating sculpted Liquid Glass mobile menu sheet
 */
export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, openCommunitySheet, openCommandPalette } =
    useApp();
  const { onPointerMove } = useLiquidSheen();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const { scrollY } = useScroll();
  const isDark = theme === "dark";

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 16;
    if (next !== scrolled) setScrolled(next);
  });

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-2.5 sm:px-6 sm:pt-3">
      <div
        onPointerMove={onPointerMove}
        className={`apple-liquid-dock pointer-events-auto mx-auto flex h-[54px] max-w-6xl items-center justify-between rounded-full px-2.5 transition-shadow duration-300 sm:px-3.5 ${
          scrolled
            ? "shadow-[0_22px_48px_-14px_rgba(15,23,42,0.22)] dark:shadow-[0_24px_54px_-14px_rgba(0,0,0,0.72)]"
            : ""
        }`}
      >
        {/* Left: Sculpted Brand Pill */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="relative z-10 inline-flex h-9 items-center gap-2 rounded-full px-2.5 text-sm font-semibold tracking-tight text-[var(--text-primary)] transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.07]"
        >
          <StudioBrandLogo className="h-5 w-5" colorful />
          <span className="font-mono text-[15px] font-semibold tracking-[-0.02em]">
            <span className="text-[#0071e3] dark:text-[#60a5fa]">_</span>新画室
          </span>
        </Link>

        {/* Center: Sculpted Recessed Frosted Track + Sliding Liquid Glass Droplets */}
        <nav
          aria-label="主导航"
          onMouseLeave={() => setHoveredHref(null)}
          className="apple-liquid-track relative z-10 hidden items-center gap-0.5 rounded-full p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            const hovered = hoveredHref === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                className={`relative flex h-8 items-center rounded-full px-3.5 text-[13px] transition-colors duration-200 active:scale-[0.96] ${
                  active
                    ? "font-semibold text-[var(--text-primary)]"
                    : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {hovered && !active && (
                  <motion.span
                    layoutId="apple-nav-hover"
                    transition={NAV_SLIDE_SPRING}
                    className="apple-liquid-hover-pill absolute inset-0 rounded-full"
                  />
                )}
                {active && (
                  <motion.span
                    layoutId="apple-nav-active"
                    transition={NAV_SLIDE_SPRING}
                    className="apple-liquid-active-pill absolute inset-0 rounded-full"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Milled Glass CmdK + Day/Night Morph Toggle + Apple Liquid Glass CTA */}
        <div className="relative z-10 flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="打开快捷搜索面板（Ctrl+K）"
            className="apple-liquid-chip inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs text-[var(--text-secondary)] transition-all hover:text-[var(--text-primary)] active:scale-[0.95]"
          >
            <Search className="h-3.5 w-3.5" />
            <kbd className="hidden font-mono text-[10px] text-[var(--text-tertiary)] sm:inline">
              ⌘K
            </kbd>
          </button>

          {/* SpaceDesign `motion-theme-toggle` Day/Night Morphing Pill */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "切换到浅色模式" : "切换到深色模式"}
            aria-pressed={isDark}
            className="relative flex h-8 w-14 items-center overflow-hidden rounded-full border border-white/40 p-1 shadow-[inset_0_2px_6px_rgba(0,0,0,0.18),0_1px_4px_rgba(15,23,42,0.1)] transition-colors duration-400 active:scale-[0.96] dark:border-white/20"
            style={{
              background: isDark
                ? "linear-gradient(135deg, #0f172a, #1e293b)"
                : "linear-gradient(135deg, #38bdf8, #60a5fa)",
            }}
          >
            {/* Cloud (Light Mode) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1.5 right-2 h-2 w-4 rounded-full bg-white/85 transition-all duration-400 ease-out"
              style={{
                transform: isDark ? "translateY(12px)" : "translateY(0px)",
                opacity: isDark ? 0 : 1,
              }}
            />

            {/* Stars (Dark Mode) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-2 top-1.5 flex gap-1 transition-all duration-400 ease-out"
              style={{
                transform: isDark ? "translateY(0px)" : "translateY(-10px)",
                opacity: isDark ? 1 : 0,
              }}
            >
              <i className="block h-1 w-1 rounded-full bg-[#fef08a] shadow-[0_0_4px_#fef08a]" />
              <i className="mt-1.5 block h-[3px] w-[3px] rounded-full bg-[#fef08a]" />
            </span>

            {/* Sun -> Crescent Moon Knob */}
            <span
              aria-hidden="true"
              className="relative z-10 h-6 w-6 overflow-hidden rounded-full transition-all duration-400 ease-[cubic-bezier(0.34,1.35,0.64,1)]"
              style={{
                transform: isDark ? "translateX(22px)" : "translateX(0px)",
                background: isDark ? "#e2e8f0" : "#fde047",
                boxShadow: isDark
                  ? "0 0 8px rgba(226,232,240,0.45)"
                  : "0 0 10px rgba(253,224,71,0.8)",
              }}
            >
              <span
                className="absolute -right-1.5 -top-1 h-5 w-5 rounded-full bg-[#1e293b] transition-all duration-400 ease-out"
                style={{
                  transform: isDark
                    ? "translate(0px, 0px)"
                    : "translate(12px, -10px)",
                  opacity: isDark ? 1 : 0,
                }}
              />
            </span>
          </button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            transition={NAV_SLIDE_SPRING}
            onClick={() => openCommunitySheet("study")}
            className="apple-liquid-cta hidden h-8 items-center rounded-full px-4 text-xs font-semibold text-white sm:inline-flex"
          >
            <span className="relative z-10">进群交流</span>
          </motion.button>

          <button
            type="button"
            aria-label={mobileOpen ? "关闭菜单" : "打开菜单"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="apple-liquid-chip flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-primary)] active:scale-[0.94] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Floating Apple Liquid Glass Mobile Dropdown Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="移动端导航"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={APPLE_SPRING}
            className="apple-liquid-panel pointer-events-auto mx-auto mt-2 max-w-6xl rounded-[26px] p-2.5 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-2xl px-4 py-2.5 text-sm transition-colors ${
                      active
                        ? "apple-liquid-active-pill font-semibold text-[var(--text-primary)]"
                        : "font-medium text-[var(--text-secondary)] hover:bg-black/[0.04] hover:text-[var(--text-primary)] dark:hover:bg-white/[0.06]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCommunitySheet("study");
                }}
                className="apple-liquid-cta mt-1.5 flex h-10 items-center justify-center rounded-full text-xs font-semibold text-white active:scale-[0.97]"
              >
                <span className="relative z-10">
                  进群交流（学习群 / 专升本群）
                </span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
