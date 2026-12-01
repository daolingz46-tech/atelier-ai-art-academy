import Link from "next/link";
import { StudioBrandLogo } from "@/components/StudioBrandLogo";

export function Footer() {
  return (
    <footer className="px-4 pb-10 pt-16 sm:px-6">
      <div className="glass-surface mx-auto max-w-6xl rounded-[32px] px-6 py-10 sm:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/85 shadow-sm ring-1 ring-black/10 dark:bg-white/10 dark:ring-white/15">
                <StudioBrandLogo className="h-5 w-5" colorful />
              </span>
              <span className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
                新画室 · ATELIER.AI
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              AI 时代，设计结合 AI 才不会被替代。本站收录软件均为官方免费版、高校教育版或开源仓库，所有教程均由团队一线实测撰写。
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)]">
            <Link href="/software" className="hover:text-[var(--text-primary)]">
              免费软件库
            </Link>
            <Link href="/tutorials" className="hover:text-[var(--text-primary)]">
              AI×设计干货
            </Link>
            <Link href="/upgrade" className="hover:text-[var(--text-primary)]">
              专升本与进群
            </Link>
            <Link href="/tools" className="hover:text-[var(--text-primary)]">
              实验室
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-black/10 pt-5 text-xs text-[var(--text-tertiary)] dark:border-white/10 sm:flex sm:items-center sm:justify-between">
          <p>© 2026 新画室 ATELIER.AI · 面向美院学生的免费软件与 AI 实战社区</p>
          <p className="mt-1 sm:mt-0">合规开源 · 真实实测 · 体验优先</p>
        </div>
      </div>
    </footer>
  );
}
