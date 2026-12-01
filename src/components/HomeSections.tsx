"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { ANNOUNCEMENTS } from "@/data/upgrade";
import { useApp } from "@/components/Providers";

export function HomeSections() {
  const { showToast } = useApp();
  const [activeGroup, setActiveGroup] = useState<"study" | "upgrade">("study");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyKeyword = (key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    showToast(`已复制口令「${text}」，去微信搜索或扫码备注即可`);
    window.setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="studio-card rounded-[28px] p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent)]">
                COMMUNITY & UPGRADE
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-3xl">
                专升本动态与答疑安排
              </h2>

              <div className="mt-6 space-y-3">
                {ANNOUNCEMENTS.map((ann) => (
                  <div
                    key={ann.id}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)]/70 p-4"
                  >
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className="rounded-full bg-[var(--surface)] px-2.5 py-0.5 font-medium text-[var(--text-primary)] ring-1 ring-[var(--line)]">
                        {ann.tag}
                      </span>
                      <span className="font-mono tabular-nums text-[var(--text-tertiary)]">
                        {ann.date}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                      {ann.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {ann.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              {(
                [
                  {
                    key: "study",
                    badge: "学长带队",
                    title: "AI + 设计工作流学习群",
                    desc: "免费软件安装互助、作业提效卡点排查、校园接单与托管交付对接。",
                    keyword: "美院AI学习",
                  },
                  {
                    key: "upgrade",
                    badge: "老师坐镇",
                    title: "美术专升本咨询与答疑群",
                    desc: "周口及周边院校升本政策解读、专业课与英语规划、每周固定集中答疑。",
                    keyword: "美术专升本",
                  },
                ] as const
              ).map((g) => {
                const selected = activeGroup === g.key;
                const copied = copiedKey === g.key;
                return (
                  <div
                    key={g.key}
                    onClick={() => setActiveGroup(g.key)}
                    className={`cursor-pointer rounded-2xl border p-5 transition-all ${
                      selected
                        ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-base)] shadow-md"
                        : "border-[var(--line)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--line-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold tracking-[-0.015em]">
                        {g.title}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          selected
                            ? "bg-white/15 text-current"
                            : "bg-[var(--surface-soft)] text-[var(--text-secondary)]"
                        }`}
                      >
                        {g.badge}
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        selected ? "opacity-80" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {g.desc}
                    </p>
                    <div
                      className="mt-4 flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => copyKeyword(g.key, g.keyword)}
                        className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-opacity hover:opacity-90 ${
                          selected
                            ? "bg-[var(--bg-base)] text-[var(--text-primary)]"
                            : "bg-[var(--text-primary)] text-[var(--bg-base)]"
                        }`}
                      >
                        {copied ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        {copied ? "已复制口令" : "复制进群口令"}
                      </button>
                      <Link
                        href="/upgrade#groups"
                        className={`inline-flex h-8 items-center gap-1 rounded-full px-3 text-xs font-medium transition-opacity hover:opacity-80 ${
                          selected ? "text-current" : "text-[var(--text-secondary)]"
                        }`}
                      >
                        详情 <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
