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
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { useApp } from "@/components/Providers";
import { StudioBrandLogo } from "@/components/StudioBrandLogo";
import {
  APPLE_SPRING,
  APPLE_SPRING_SNAPPY,
  TAP_FEEDBACK_PILL,
} from "@/lib/motion";

const NAV_ITEMS = [
  { href: "/", label: "首页" },
  { href: "/software", label: "免费软件" },
  { href: "/tutorials", label: "AI×设计干货" },
  { href: "/upgrade", label: "专升本与进群" },
  { href: "/tools", label: "实验室" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, openCommunitySheet } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    if (next !== scrolled) setScrolled(next);
  });

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto transition-[max-width] duration-300 ease-out ${
          scrolled ? "max-w-4xl" : "max-w-5xl"
        }`}
      >
        {/* Scroll-Aware Floating iOS 27 Liquid Glass Capsule */}
        <div
          className={`flex h-14 items-center justify-between rounded-full px-2.5 sm:px-3.5 ${
            scrolled ? "glass-active" : "glass-surface"
          }`}
        >
          {/* Brand */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 rounded-full px-2.5 py-1.5 transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/85 shadow-sm ring-1 ring-black/10 dark:bg-white/10 dark:ring-white/15">
              <StudioBrandLogo className="h-5 w-5" colorful />
            </span>
            <span className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              新画室
            </span>
          </Link>

          {/* Desktop Sliding Liquid Glass Tabs */}
          <nav
            aria-label="主导航"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-bubble"
                      transition={APPLE_SPRING}
                      className="glass-active absolute inset-0 rounded-full"
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors ${
                      active
                        ? "font-semibold text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5">
            <motion.button
              type="button"
              whileTap={TAP_FEEDBACK_PILL}
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-black/5 hover:text-[var(--text-primary)] dark:hover:bg-white/10"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <motion.span
                    key="sun"
                    initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                    transition={APPLE_SPRING_SNAPPY}
                  >
                    <Sun className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ opacity: 0, rotate: 45, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -45, scale: 0.7 }}
                    transition={APPLE_SPRING_SNAPPY}
                  >
                    <Moon className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button
              type="button"
              whileTap={TAP_FEEDBACK_PILL}
              onClick={() => openCommunitySheet("study")}
              className="hidden items-center gap-1 rounded-full bg-[var(--text-primary)] px-4 py-2 text-xs font-medium text-[var(--bg-base)] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              进群交流
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={TAP_FEEDBACK_PILL}
              aria-label={mobileOpen ? "关闭菜单" : "打开菜单"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors md:hidden ${
                mobileOpen
                  ? "glass-active text-[var(--text-primary)]"
                  : "text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                    transition={APPLE_SPRING_SNAPPY}
                  >
                    <X className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
                    transition={APPLE_SPRING_SNAPPY}
                  >
                    <Menu className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile Floating Liquid Glass Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              aria-label="移动端导航"
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 8, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={APPLE_SPRING}
              className="glass-active overflow-hidden rounded-3xl bg-[rgba(242,246,252,0.9)] p-2.5 backdrop-blur-2xl dark:bg-[rgba(10,16,30,0.92)] md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-sm font-medium transition-colors ${
                        active
                          ? "bg-[var(--text-primary)] text-[var(--bg-base)]"
                          : "text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-60" />
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openCommunitySheet("study");
                  }}
                  className="mt-1 flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl bg-[var(--accent)] px-4 text-sm font-medium text-white"
                >
                  打开进群抽屉（学习群 / 专升本群）
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
