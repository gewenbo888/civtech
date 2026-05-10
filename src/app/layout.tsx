import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Providers } from "@/contexts/Providers";
import Chrome from "@/components/Chrome";

export const metadata: Metadata = {
  metadataBase: new URL("https://civtech.psyverse.fun"),
  title: "civ/tech · 10 Platforms for the 2035 Stack · 2035 之栈的十个平台",
  description: "AI Scientist Lab, Chip War Atlas, Quantum Computing Visualizer, Robot Civilization Observatory, Brain-Computer Interface World, and six more — interactive bilingual demos of the technology stack of the next decade.",
  keywords: ["civtech","2035","AI scientist lab","chip war","quantum computing","BCI","robot fleet","fusion","future materials","civilization tech tree","reality simulation","双语","2035 之栈"],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "civ/tech · Civilization-Scale Lab · 文明级实验室" }],
    title: "civ/tech · 10 Platforms for the 2035 Stack",
    description: "Interactive bilingual demos of the technology stack of the next decade.",
    url: "https://civtech.psyverse.fun/",
    siteName: "Psyverse",
    type: "website", locale: "en_US", alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"], card: "summary_large_image", title: "civ/tech · 2035 之栈的十个平台", description: "AI scientists, chip war, BCI, robot fleets, fusion, quantum, more." },
  robots: { index: true, follow: true },
  other: { "theme-color": "#3a6e62" },
};

export const viewport: Viewport = {
  width: "device-width", initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#fafaf8" }, { media: "(prefers-color-scheme: dark)", color: "#050504" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem("civtech.theme");var d=window.matchMedia("(prefers-color-scheme: dark)").matches;var dark=t?t==="dark":d;if(dark)document.documentElement.classList.add("dark");var l=localStorage.getItem("civtech.lang");if(l==="zh"||l==="en")document.documentElement.lang=l==="zh"?"zh-CN":"en";}catch(e){}})();`,
        }} />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
      </head>
      <body>
        <Providers><Chrome>{children}</Chrome></Providers>
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
