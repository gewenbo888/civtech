"use client";

import { useApp } from "@/contexts/Providers";

export default function ManifestoPage() {
  const { lang } = useApp();
  return (
    <>
      <header className="max-w-3xl mx-auto px-4 md:px-8 pt-16 md:pt-24 pb-10">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-4">{lang === "zh" ? "宣言" : "Manifesto"}</div>
        <h1 className="font-display italic text-5xl md:text-7xl leading-[1.05]">{lang === "zh" ? "为 2035 做今日的产品。" : "Today's product, in 2035's voice."}</h1>
      </header>
      <article className="max-w-3xl mx-auto px-4 md:px-8 pb-24 serif-body">
        <p>{lang === "zh"
          ? "我们离 2035 年还有十年。十年后会被认作『理所当然』的产品，多数今天还根本不存在——它们的轮廓却已能看见。civ/tech 的工作，是把那些轮廓画下来，做成可点击的演示。"
          : "We are ten years from 2035. Most of the products that will be considered ordinary then do not exist today — but their outline is visible. civ/tech's work is to draw those outlines, as clickable demos."}</p>
        <p>{lang === "zh"
          ? "每一项不是营销页。是一份从『2035 年的它会长什么样』倒推回今天的规范——附 2025 年实际能跑的可交互组件。"
          : "Each entry is not a marketing page. It's a specification, written backward from 'what does it look like in 2035', shipped with an interactive component that actually runs in 2025."}</p>
        <p>{lang === "zh"
          ? "AI 科学家、芯片栈、聚变能源、机器人车队、脑机接口——这些都不是科幻。它们是已经在出货的、产能正在扩展的、正在被监管的、正在收入的现实。我们要做的，是把它们的『下一步』画清楚——这样想做下一步的人不必从零开始。"
          : "AI scientists, the chip stack, fusion energy, robot fleets, brain-computer interfaces — these are not science fiction. They are real things shipping, scaling, being regulated, being monetized. The job here is to make their next step legible, so that the people who want to build that next step don't start from scratch."}</p>
        <p>{lang === "zh"
          ? "不是预言。是脚手架。"
          : "Not prediction. Scaffolding."}</p>
      </article>
    </>
  );
}
