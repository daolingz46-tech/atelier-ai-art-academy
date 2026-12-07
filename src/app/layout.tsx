import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "新画室 ATELIER.AI — 美院免费设计软件与 AI 实战工作流",
  description:
    "AI 时代，设计结合 AI 才不会被替代。面向美院学生的合规免费设计软件库、设计结合 AI 干货教程与美术专升本答疑。",
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('atelier-theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen">
        {/* Zero-Jank Luminous Mesh + Subtle Optical Grain */}
        <div className="ambient-canvas" aria-hidden="true" />
        <div className="ambient-grain" aria-hidden="true" />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Providers>
            <Navbar />
            <main className="flex-1 pt-20">{children}</main>
            <Footer />
          </Providers>
        </div>
      </body>
    </html>
  );
}
