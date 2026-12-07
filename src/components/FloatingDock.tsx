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
import { APPLE_SPRING } from "@/lib/motion";

const DOCK_LINKS = [
  { href: "/", label: "首页", icon: Home },
  { href: "/software", label: "软件", icon: Layers },
  { href: "/tutorials", label: "教程", icon: BookOpen },
  { href: "/tools", label: "实验室", icon: FlaskConical },
  { href: "/upgrade", label: "专升本", icon: GraduationCap },
];

/**
 * Combines SpaceDesign `motion-magnetic-dock` + `awwwards-gallery-web` floating dark dock:
 * - Stays hidden on top of the 3D Hero (only surfaces after scrolling or on subpages)
 * - Neighbor-distance magnetic wave magnification with `transform-origin: bottom center`
 * - Zero layout shift; clean high-contrast dark floating pill
 */
export function FloatingDock({ hidden = false }: { hidden?: boolean }) {
  const pathname = usePathname();
  const { openCommandPalette, openCommunitySheet } = useApp();
  const { scrollY } = useScroll();

  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    setScrolledPastHero(window.scrollY > 260);
    setHoveredIdx(null);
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

  const getScale = (idx: number) => {
    if (hoveredIdx === null) return 1;
    const dist = Math.abs(hoveredIdx - idx);
    if (dist === 0) return 1.22;
    if (dist === 1) return 1.1;
    return 1;
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={APPLE_SPRING}
          className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3"
        >
          <nav
            aria-label="底部快捷导航坞"
            onMouseLeave={() => setHoveredIdx(null)}
            className="pointer-events-auto inline-flex items-end gap-1 rounded-2xl border border-white/15 bg-[#18191d]/92 p-1.5 text-white shadow-[0_20px_44px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          >
            {DOCK_LINKS.map((item, idx) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              const scale = getScale(idx);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  style={{
                    transform: `translateY(${scale > 1 ? -(scale - 1) * 18 : 0}px) scale(${scale})`,
                    transformOrigin: "bottom center",
                  }}
                  className={`flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-xs font-medium transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:px-3 ${
                    active
                      ? "bg-white/18 text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}

            <span className="mx-0.5 mb-2 h-5 w-px bg-white/15" />

            <button
              type="button"
              onMouseEnter={() => setHoveredIdx(DOCK_LINKS.length)}
              onClick={openCommandPalette}
              aria-label="快捷命令搜索"
              style={{
                transform: `translateY(${getScale(DOCK_LINKS.length) > 1 ? -(getScale(DOCK_LINKS.length) - 1) * 18 : 0}px) scale(${getScale(DOCK_LINKS.length)})`,
                transformOrigin: "bottom center",
              }}
              className="flex h-9 w-9 items-center justify-center rounded-xl text-white/75 transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:bg-white/10 hover:text-white"
            >
              <Search className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onMouseEnter={() => setHoveredIdx(DOCK_LINKS.length + 1)}
              onClick={() => openCommunitySheet("study")}
              style={{
                transform: `translateY(${getScale(DOCK_LINKS.length + 1) > 1 ? -(getScale(DOCK_LINKS.length + 1) - 1) * 18 : 0}px) scale(${getScale(DOCK_LINKS.length + 1)})`,
                transformOrigin: "bottom center",
              }}
              className="flex h-9 items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3 text-xs font-semibold text-white shadow-sm transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:opacity-95"
            >
              <Users className="h-3.5 w-3.5 shrink-0" />
              <span>进群</span>
            </button>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
