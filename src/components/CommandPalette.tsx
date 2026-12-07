"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  CornerDownLeft,
  Sun,
  Moon,
  Users,
  MessageSquare,
  FlaskConical,
  BookOpen,
  Layers,
} from "lucide-react";
import { SOFTWARE_LIST } from "@/data/software";
import { TUTORIAL_LIST } from "@/data/tutorials";
import { APPLE_SPRING } from "@/lib/motion";

interface CommandItem {
  id: string;
  group: "快捷指令" | "免费软件" | "AI×设计教程" | "工作流实验室";
  title: string;
  subtitle: string;
  shortcut?: string;
  icon: React.ComponentType<{ className?: string }>;
  run: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenCommunity: (tab: "study" | "upgrade") => void;
}

/**
 * Inspired by SpaceDesign `comp-cmd-palette` (Linear / Raycast DNA):
 * - Opens via Cmd/Ctrl+K from anywhere
 * - Auto-focuses input, supports ArrowUp/ArrowDown/Enter/Escape
 * - Right-aligned monospace shortcut badges & grouped results
 */
export function CommandPalette({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onOpenCommunity,
}: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const allItems = useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: "act-theme",
        group: "快捷指令",
        title: theme === "dark" ? "切换到浅色外观" : "切换到深色外观",
        subtitle: "昼夜主题丝滑过渡",
        shortcut: "T",
        icon: theme === "dark" ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "act-study-group",
        group: "快捷指令",
        title: "打开 AI+设计工作流学习群抽屉",
        subtitle: "复制进群口令 · 免费软件安装与作业排错",
        shortcut: "G",
        icon: Users,
        run: () => {
          onClose();
          onOpenCommunity("study");
        },
      },
      {
        id: "act-upgrade-group",
        group: "快捷指令",
        title: "打开美术专升本咨询群抽屉",
        subtitle: "老师坐镇 · 周六晚固定集中答疑",
        shortcut: "U",
        icon: MessageSquare,
        run: () => {
          onClose();
          onOpenCommunity("upgrade");
        },
      },
      {
        id: "lab-tools",
        group: "工作流实验室",
        title: "进入 3D 拆层 / 达芬奇调色 / GIF 实验室",
        subtitle: "先动手摸一摸 3 个可交互微缩实验台",
        icon: FlaskConical,
        run: () => {
          onClose();
          router.push("/tools");
        },
      },
    ];

    const swItems: CommandItem[] = SOFTWARE_LIST.map((s) => ({
      id: `sw-${s.id}`,
      group: "免费软件",
      title: s.name,
      subtitle: `${s.license} · ${s.replaces}`,
      icon: Layers,
      run: () => {
        onClose();
        router.push(`/software?focus=${encodeURIComponent(s.id)}`);
      },
    }));

    const tutItems: CommandItem[] = TUTORIAL_LIST.map((t) => ({
      id: `tut-${t.slug}`,
      group: "AI×设计教程",
      title: t.title,
      subtitle: `${t.testedTime} · ${t.realCost}`,
      icon: BookOpen,
      run: () => {
        onClose();
        router.push(`/tutorials/${t.slug}`);
      },
    }));

    return [...actions, ...swItems, ...tutItems];
  }, [theme, onToggleTheme, onOpenCommunity, onClose, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        ...allItems.filter((i) => i.group === "快捷指令"),
        ...allItems.filter((i) => i.group === "免费软件").slice(0, 3),
        ...allItems.filter((i) => i.group === "AI×设计教程").slice(0, 2),
      ];
    }
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIdx((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIdx((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].run();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, filtered, selectedIdx, onClose]);

  const grouped = useMemo(() => {
    const map = new Map<string, { item: CommandItem; flatIdx: number }[]>();
    filtered.forEach((item, flatIdx) => {
      const list = map.get(item.group) ?? [];
      list.push({ item, flatIdx });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label="快捷命令与全局搜索面板"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-xs dark:bg-black/55"
          />

          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={APPLE_SPRING}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.28)]"
          >
            {/* Input Row */}
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--text-tertiary)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜免费软件、AI 教程或快捷操作（如 PS、Blender、深色）..."
                className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
              />
              <kbd className="rounded-md border border-[var(--line)] bg-[var(--surface-soft)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-tertiary)]">
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <div className="px-4 py-8 text-center text-xs text-[var(--text-secondary)]">
                  没有找到与「{query}」匹配的软件、教程或命令
                </div>
              ) : (
                grouped.map(([groupName, entries]) => (
                  <div key={groupName} className="mb-2 last:mb-0">
                    <div className="px-2.5 py-1.5 font-mono text-[10px] font-medium tracking-wider text-[var(--text-tertiary)]">
                      {groupName}
                    </div>
                    <div className="space-y-0.5">
                      {entries.map(({ item, flatIdx }) => {
                        const Icon = item.icon;
                        const active = flatIdx === selectedIdx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setSelectedIdx(flatIdx)}
                            onClick={item.run}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                              active
                                ? "bg-[var(--surface-soft)] text-[var(--text-primary)]"
                                : "text-[var(--text-secondary)] hover:bg-[var(--surface-soft)]/60"
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                  active
                                    ? "border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]"
                                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--text-tertiary)]"
                                }`}
                              >
                                <Icon className="h-3.5 w-3.5" />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-[13px] font-medium text-[var(--text-primary)]">
                                  {item.title}
                                </p>
                                <p className="truncate text-[11px] text-[var(--text-tertiary)]">
                                  {item.subtitle}
                                </p>
                              </div>
                            </div>

                            {active ? (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                                <CornerDownLeft className="h-2.5 w-2.5" />
                              </span>
                            ) : item.shortcut ? (
                              <kbd className="shrink-0 rounded-md border border-[var(--line)] bg-[var(--surface-soft)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-tertiary)]">
                                {item.shortcut}
                              </kbd>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--surface-soft)]/60 px-4 py-2 font-mono text-[10px] text-[var(--text-tertiary)]">
              <span>↑↓ 选择 · ↵ 直达 · ESC 关闭</span>
              <span>SpaceDesign Command DNA</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
