"use client";

import { useApp, t } from "@/contexts/Providers";
import { PLATFORMS, PILLARS } from "@/data/spec";
import { SUBDOMAIN_FOR } from "@/components/Chrome";
import { motion } from "framer-motion";

export default function Hub() {
  const { lang } = useApp();
  return (
    <>
      {/* HERO */}
      <section className="relative cinematic">
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-16 md:pt-32 pb-24">
          <div className="font-mono text-[11px] tracking-[0.4em] uppercase mb-6 text-[var(--accent)]">
            civ/tech · v0.1 · {lang === "zh" ? "2035 之栈" : "the 2035 stack"}
          </div>
          <h1 className="font-display text-[3.2rem] md:text-[5.6rem] xl:text-[7.5rem] leading-[1.02] tracking-tight max-w-6xl">
            {lang === "zh" ? (
              <><span className="italic">十</span>个平台。 <span className="italic">每一个</span>都来自 <span className="italic">2035</span>。</>
            ) : (
              <><span className="italic">Ten</span> platforms. <span className="italic">Each one</span> a product from <span className="italic">2035</span>.</>
            )}
          </h1>
          <p className="mt-10 max-w-2xl font-body text-base md:text-lg text-[var(--ink-soft)] leading-relaxed">
            {lang === "zh"
              ? "AI 科学家实验室。芯片战争地图。脑机接口世界。机器人车队普查。聚变能源仪表盘。十个独立部署的、可交互的平台——示范十年后『真实存在的产品』之样貌。"
              : "AI Scientist Lab. Chip War Atlas. Brain-Computer Interface World. Robot fleet census. Fusion energy dashboard. Ten independently deployed, interactive platforms — demonstrating what real products will look like ten years out."}
          </p>
          <div className="mt-12 flex flex-wrap gap-3 font-mono text-xs">
            <a href="/platforms" className="px-6 py-3 border border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg)] uppercase tracking-wider transition-colors">
              {lang === "zh" ? "全部平台 →" : "All platforms →"}
            </a>
            <a href="/manifesto" className="px-6 py-3 border border-[var(--rule)] hover:border-[var(--accent)] uppercase tracking-wider transition-colors">
              {lang === "zh" ? "宣言" : "Manifesto"}
            </a>
          </div>
        </div>
      </section>

      {/* PLATFORM GRID */}
      <section className="border-y border-[var(--rule)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-3">{lang === "zh" ? "全部 10 个平台" : "All 10 platforms"}</div>
          <h2 className="font-display italic text-4xl md:text-5xl mb-12">
            {lang === "zh" ? "选一扇门进。" : "Pick a door."}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-px bg-[var(--rule)]">
            {PLATFORMS.map((p, i) => (
              <motion.a
                key={p.id}
                href={SUBDOMAIN_FOR[p.id]}
                target="_blank" rel="noreferrer"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="bg-[var(--bg)] hover:bg-[var(--bg-alt)] transition-colors p-7 flex flex-col gap-3 min-h-[16rem] group relative overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-25 transition-opacity"
                  style={{ background: `linear-gradient(135deg, ${p.hue}, ${p.hue2})` }} />
                <div className="relative flex items-baseline justify-between">
                  <span className="font-display text-4xl italic" style={{ color: p.hue }}>{p.glyph}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-soft)]">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="relative font-display italic text-xl leading-tight">{t(p.name, lang)}</h3>
                <p className="relative font-body text-[12.5px] leading-relaxed text-[var(--ink-soft)]">{t(p.oneLine, lang)}</p>
                <div className="relative mt-auto font-mono text-[10px] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: p.hue }}>
                  {t(p.tagline, lang)}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-3">{lang === "zh" ? "原则" : "Principles"}</div>
        <h2 className="font-display italic text-4xl md:text-5xl mb-12">
          {lang === "zh" ? "五个共同的承诺。" : "Five shared promises."}
        </h2>
        <div className="grid sm:grid-cols-5 gap-px bg-[var(--rule)]">
          {PILLARS.map((p, i) => (
            <div key={i} className="bg-[var(--bg)] p-5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">0{i + 1}</div>
              <div className="font-display italic text-xl mt-3 leading-snug">{t(p, lang)}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
