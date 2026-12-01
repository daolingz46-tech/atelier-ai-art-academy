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
import { Menu, X, Sun, Moon } from "lucide-react";
import { useApp } from "@/components/Providers";
import { StudioBrandLogo } from "@/components/StudioBrandLogo";
import { APPLE_SPRING, APPLE_SPRING_SNAPPY } from "@/lib/motion";

const NAV_ITEMS = [
  { href: "/", label: "首页" },
  { href: "/software", label: "免费软件" },
  { href: "/tutorials", label: "AI×设计" },
  { href: "/upgrade", label: "专升本" },
  { href: "/tools", label: "实验室" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, openCommunitySheet } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 16;
    if (next !== scrolled) setScrolled(next);
  });

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--line)] bg-[#fafafa]/86 backdrop-blur-xl dark:bg-[#0b0c0e]/86"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* SpaceDesign-inspired Minimal Aperture Wordmark */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text-primary)] transition-opacity hover:opacity-80"
        >
          <StudioBrandLogo className="h-5 w-5" colorful />
          <span className="font-mono text-[15px] font-semibold tracking-[-0.02em]">
            <span className="text-[var(--accent)]">_</span>新画室
          </span>
        </Link>

        {/* Right Group: Minimal Links + Controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          <nav
            aria-label="主导航"
            className="mr-2 hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                    active
                      ? "font-semibold text-[var(--text-primary)]"
                      : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--text-primary)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === "dark" ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -35, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 35, scale: 0.8 }}
                  transition={APPLE_SPRING_SNAPPY}
                >
                  <Sun className="h-3.5 w-3.5" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 35, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -35, scale: 0.8 }}
                  transition={APPLE_SPRING_SNAPPY}
                >
                  <Moon className="h-3.5 w-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => openCommunitySheet("study")}
            className="hidden h-8 items-center rounded-full bg-[var(--text-primary)] px-4 text-xs font-medium text-[var(--bg-base)] transition-all hover:-translate-y-px hover:opacity-90 active:scale-[0.98] sm:inline-flex"
          >
            进群交流
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "关闭菜单" : "打开菜单"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="移动端导航"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={APPLE_SPRING}
            className="border-b border-[var(--line)] bg-[var(--surface)] px-4 pb-4 pt-2 shadow-lg md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[var(--surface-soft)] font-semibold text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-soft)] hover:text-[var(--text-primary)]"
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
                className="mt-2 flex h-10 items-center justify-center rounded-full bg-[var(--text-primary)] text-xs font-medium text-[var(--bg-base)]"
              >
                进群交流（学习群 / 专升本群）
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
