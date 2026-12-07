import Link from "next/link";
import { StudioBrandLogo } from "@/components/StudioBrandLogo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--line)] px-4 pb-24 pt-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <StudioBrandLogo className="h-5 w-5" colorful />
          <span className="font-mono text-sm font-semibold tracking-tight text-[var(--text-primary)]">
            <span className="text-[var(--accent)]">_</span>新画室 ATELIER.AI
          </span>
          <span className="hidden text-xs text-[var(--text-tertiary)] sm:inline">
            · 合规开源 · 真实实测
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--text-secondary)]">
          <Link href="/software" className="transition-colors hover:text-[var(--text-primary)]">
            免费软件库
          </Link>
          <Link href="/tutorials" className="transition-colors hover:text-[var(--text-primary)]">
            AI×设计干货
          </Link>
          <Link href="/upgrade" className="transition-colors hover:text-[var(--text-primary)]">
            专升本与进群
          </Link>
          <Link href="/tools" className="transition-colors hover:text-[var(--text-primary)]">
            实验室
          </Link>
          <span className="text-[var(--text-tertiary)]">© 2026</span>
        </div>
      </div>
    </footer>
  );
}
