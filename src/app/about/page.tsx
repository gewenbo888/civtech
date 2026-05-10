"use client";
import { useApp } from "@/contexts/Providers";

export default function About() {
  const { lang } = useApp();
  return (
    <>
      <header className="max-w-3xl mx-auto px-4 md:px-8 pt-16 md:pt-24 pb-10">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-4">{lang === "zh" ? "关于" : "About"}</div>
        <h1 className="font-display italic text-5xl md:text-7xl leading-[1.05]">{lang === "zh" ? "关于 civ/tech" : "About civ/tech"}</h1>
      </header>
      <article className="max-w-3xl mx-auto px-4 md:px-8 pb-24 serif-body">
        <p>{lang === "zh"
          ? "civ/tech 是十个独立部署、双语、可交互的平台——展示十年后的产品轮廓，今天就能跑。每一个有自己的子域：ai-scientist-lab.psyverse.fun、chip-war-atlas.psyverse.fun，等等。"
          : "civ/tech is ten independently-deployed, bilingual, interactive platforms — demonstrating product outlines from a decade out, runnable today. Each has its own subdomain: ai-scientist-lab.psyverse.fun, chip-war-atlas.psyverse.fun, and so on."}</p>
        <p>{lang === "zh"
          ? "本枢纽不卖任何东西。每个平台开源（github.com/gewenbo888 下相应仓库）；任何人皆可 fork、修改、再部署。"
          : "This hub does not sell anything. Each platform is open-source under github.com/gewenbo888; anyone can fork, modify, re-deploy."}</p>
        <p className="font-mono text-sm mt-12 text-[var(--ink-soft)]">civ/tech · v0.1 · {lang === "zh" ? "由 Gewenbo 编纂 · psyverse.fun 项目集" : "curated by Gewenbo · part of the psyverse.fun portfolio"}</p>
      </article>
    </>
  );
}
