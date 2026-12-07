"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import {
  Home,
  Layers,
  BookOpen,
  FlaskConical,
  GraduationCap,
  Search,
  Users,
} from "lucide-react";
import { useApp } from "@/components/Providers";
import { useLiquidSheen } from "@/components/useLiquidSheen";
import { APPLE_SPRING } from "@/lib/motion";

const DOCK_LINKS = [
  { href: "/", label: "首页", icon: Home },
  { href: "/software", label: "软件", icon: Layers },
  { href: "/tutorials", label: "教程", icon: BookOpen },
  { href: "/tools", label: "实验室", icon: FlaskConical },
  { href: "/upgrade", label: "专升本", icon: GraduationCap },
];

const LIQUID_SLIDE_SPRING = {
  type: "spring" as const,
  stiffness: 430,
  damping: 34,
  mass: 0.72,
};

/**
 * Apple iOS 26 / macOS Liquid Glass Floating Dock:
 * Combines SpaceDesign `apple-editorial-app` + `comp-floating-dock` + `motion-tab-pill` + `motion-liquid-glass-orb`:
 * - Translucent refractive frosted glass capsule with curved top specular edge & cursor-tracking caustic glow
 * - Silky concentric `layoutId` spring glass pill for active & hovered states (zero edge overflow / clipping)
 * - Apple `#0071E3` Liquid Glass primary pill with internal top-crescent caustic reflection
 * - Stays hidden over the 3D Hero on `/`, smoothly appears on scroll or on any subpage, auto-hides for modals
 */
export function FloatingDock({ hidden = false }: { hidden?: boolean }) {
  const pathname = usePathname();
  const { openCommandPalette, openCommunitySheet } = useApp();
  const { onPointerMove } = useLiquidSheen();
  const { scrollY } = useScroll();

  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  useEffect(() => {
    setScrolledPastHero(window.scrollY > 260);
    setHoveredKey(null);
  }, [pathname]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const past = latest > 260;
    if (past !== scrolledPastHero) setScrolledPastHero(past);
  });

  const visible = !hidden && (pathname !== "/" || scrolledPastHero);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={APPLE_SPRING}
          className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-3"
        >
          <nav
            aria-label="底部快捷导航坞"
            onPointerMove={onPointerMove}
            onMouseLeave={() => setHoveredKey(null)}
            className="apple-liquid-dock pointer-events-auto inline-flex items-center gap-0.5 rounded-full p-1.5"
          >
            {DOCK_LINKS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              const hovered = hoveredKey === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  onMouseEnter={() => setHoveredKey(item.href)}
                  className={`relative flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs transition-colors duration-200 active:scale-[0.95] sm:px-3.5 ${
                    active
                      ? "font-semibold text-[var(--text-primary)]"
                      : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {hovered && !active && (
                    <motion.span
                      layoutId="apple-dock-hover"
                      transition={LIQUID_SLIDE_SPRING}
                      className="apple-liquid-hover-pill absolute inset-0 rounded-full"
                    />
                  )}
                  {active && (
                    <motion.span
                      layoutId="apple-dock-active"
                      transition={LIQUID_SLIDE_SPRING}
                      className="apple-liquid-active-pill absolute inset-0 rounded-full"
                    />
                  )}
                  <Icon
                    className={`relative z-10 h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                      active
                        ? "text-[#0071e3] dark:text-[#60a5fa]"
                        : hovered
                          ? "scale-105"
                          : ""
                    }`}
                  />
                  <span className="relative z-10 hidden sm:inline">
                    {item.label}
                  </span>
                </Link>
              );
            })}

            <span className="mx-1 h-4 w-px bg-black/10 dark:bg-white/15" />

            <button
              type="button"
              onMouseEnter={() => setHoveredKey("search")}
              onClick={openCommandPalette}
              aria-label="快捷命令搜索"
              title="快捷命令搜索 (⌘K)"
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)] active:scale-[0.94]"
            >
              {hoveredKey === "search" && (
                <motion.span
                  layoutId="apple-dock-hover"
                  transition={LIQUID_SLIDE_SPRING}
                  className="apple-liquid-hover-pill absolute inset-0 rounded-full"
                />
              )}
              <Search className="relative z-10 h-3.5 w-3.5" />
            </button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.94 }}
              transition={LIQUID_SLIDE_SPRING}
              onMouseEnter={() => setHoveredKey(null)}
              onClick={() => openCommunitySheet("study")}
              className="apple-liquid-cta ml-0.5 flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-white"
            >
              <Users className="relative z-10 h-3.5 w-3.5 shrink-0" />
              <span className="relative z-10">进群</span>
            </motion.button>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
