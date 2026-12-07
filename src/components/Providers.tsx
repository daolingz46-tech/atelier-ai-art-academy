"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { APPLE_SPRING_SNAPPY } from "@/lib/motion";
import {
  CommunitySheet,
  type CommunityTab,
} from "@/components/CommunitySheet";
import { CommandPalette } from "@/components/CommandPalette";
import { FloatingDock } from "@/components/FloatingDock";

type Theme = "light" | "dark";

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  showToast: (message: string) => void;
  openCommunitySheet: (tab?: CommunityTab) => void;
  openCommandPalette: () => void;
  detectedOS: string;
}

const AppContext = createContext<AppContextValue>({
  theme: "light",
  toggleTheme: () => {},
  showToast: () => {},
  openCommunitySheet: () => {},
  openCommandPalette: () => {},
  detectedOS: "",
});

export function useApp() {
  return useContext(AppContext);
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [toast, setToast] = useState<string | null>(null);
  const [detectedOS, setDetectedOS] = useState<string>("");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetTab, setSheetTab] = useState<CommunityTab>("study");
  const [cmdOpen, setCmdOpen] = useState(false);

  // Global Cmd/Ctrl+K listener (SpaceDesign Command Palette DNA)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const saved = window.localStorage.getItem("atelier-theme") as Theme | null;
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const initial: Theme = saved ?? (prefersDark ? "dark" : "light");
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");

    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes("mac") && !ua.includes("iphone") && !ua.includes("ipad")) {
      setDetectedOS("macOS");
    } else if (ua.includes("win")) {
      setDetectedOS("Windows");
    } else if (ua.includes("linux") && !ua.includes("android")) {
      setDetectedOS("Linux");
    } else if (ua.includes("android")) {
      setDetectedOS("Android 平板");
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("dark", next === "dark");
      window.localStorage.setItem("atelier-theme", next);
      return next;
    });
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(
      (window as unknown as { __toastTimer?: number }).__toastTimer
    );
    (window as unknown as { __toastTimer?: number }).__toastTimer =
      window.setTimeout(() => {
        setToast(null);
      }, 2400);
  }, []);

  const openCommunitySheet = useCallback((tab: CommunityTab = "study") => {
    setSheetTab(tab);
    setSheetOpen(true);
  }, []);

  const openCommandPalette = useCallback(() => {
    setCmdOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider
        value={{
          theme,
          toggleTheme,
          showToast,
          openCommunitySheet,
          openCommandPalette,
          detectedOS,
        }}
      >
        {children}

        {/* Global Cmd/Ctrl+K Command Palette (SpaceDesign DNA) */}
        <CommandPalette
          isOpen={cmdOpen}
          onClose={() => setCmdOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommunity={openCommunitySheet}
        />

        {/* Global Non-Interrupting Liquid Glass BottomSheet */}
        <CommunitySheet
          isOpen={sheetOpen}
          initialTab={sheetTab}
          onClose={() => setSheetOpen(false)}
          onCopied={showToast}
        />

        {/* Global SpaceDesign Magnetic Floating Dock */}
        <FloatingDock hidden={cmdOpen || sheetOpen} />

        {/* Non-intrusive iOS 27 Liquid Glass Toast */}
        <div
          aria-live="polite"
          className="pointer-events-none fixed bottom-20 left-1/2 z-[110] -translate-x-1/2 px-4"
        >
          <AnimatePresence>
            {toast && (
              <motion.div
                key={toast}
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={APPLE_SPRING_SNAPPY}
                className="glass-active flex items-center gap-2 rounded-full bg-[rgba(242,246,252,0.92)] px-4 py-2.5 text-xs font-medium shadow-xl dark:bg-[rgba(12,18,32,0.92)]"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent)] text-white">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span>{toast}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </AppContext.Provider>
    </MotionConfig>
  );
}
