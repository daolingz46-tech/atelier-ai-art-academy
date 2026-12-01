"use client";

export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="min-w-0 overflow-x-clip">{children}</div>;
}
