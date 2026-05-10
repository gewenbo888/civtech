"use client";

import { useApp, t } from "@/contexts/Providers";
import { PLATFORMS } from "@/data/spec";
import { SUBDOMAIN_FOR } from "@/components/Chrome";

export default function PlatformsPage() {
  const { lang } = useApp();
  return (
    <>
      <header className="max-w-5xl mx-auto px-4 md:px-8 pt-16 md:pt-24 pb-10">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-4">{lang === "zh" ? "平台" : "Platforms"}</div>
        <h1 className="font-display italic text-5xl md:text-7xl leading-[1.05]">{lang === "zh" ? "十张门票。" : "Ten doors."}</h1>
        <p className="font-body text-[var(--ink-soft)] mt-5 max-w-3xl text-base md:text-lg leading-relaxed">
          {lang === "zh" ? "每个平台都独立部署。点开任一项进入其完整页面与可交互演示。" : "Each platform is independently deployed. Click any one to enter its full page and interactive demo."}
        </p>
        <div className="dotted-rule mt-8" />
      </header>

      <section className="max-w-5xl mx-auto px-4 md:px-8 pb-24 space-y-px bg-[var(--rule)]">
        {PLATFORMS.map((p, i) => (
          <a key={p.id} href={SUBDOMAIN_FOR[p.id]} target="_blank" rel="noreferrer" className="block bg-[var(--bg)] hover:bg-[var(--bg-alt)] transition-colors p-6 md:p-8 group relative overflow-hidden">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity" style={{ background: `linear-gradient(135deg, ${p.hue}, ${p.hue2})` }} />
            <div className="relative grid md:grid-cols-[60px_1fr_220px] gap-6 items-baseline">
              <div className="font-display text-5xl italic" style={{ color: p.hue }}>{p.glyph}</div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-soft)]">{String(i + 1).padStart(2, "0")} / 10 · {t(p.tagline, lang)}</div>
                <h2 className="font-display italic text-3xl md:text-4xl mt-1 leading-tight">{t(p.name, lang)}</h2>
                <p className="font-body text-sm md:text-base text-[var(--ink-soft)] mt-3 leading-relaxed">{t(p.oneLine, lang)}</p>
              </div>
              <div className="text-right">
                <div className="font-mono text-[11px] uppercase tracking-wider group-hover:underline" style={{ color: p.hue }}>{p.slug}.psyverse.fun</div>
                <div className="font-mono text-[10px] tracking-wider text-[var(--ink-soft)] mt-1">{p.modules.length} mod · {p.kind} demo</div>
              </div>
            </div>
          </a>
        ))}
      </section>
    </>
  );
}
