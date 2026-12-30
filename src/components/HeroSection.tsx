"use client";

import ScrollReveal from "./ScrollReveal";

export default function HeroSection() {
  return (
    <section className="relative min-h-[82svh] flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-20 pb-10 sm:pb-12 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[420px] h-[420px] bg-blue-600/15 rounded-full blur-[130px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-purple-600/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-600/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Decorative background element removed to keep section numbering aligned (01=About, 02=Projects, 03=Blog, 04=Contact) */}

      <div className="relative z-10 w-full max-w-[1440px] mx-auto flex-1 flex flex-col justify-between gap-12 sm:gap-16">
        {/* Top Eyebrow + Massive Display Title */}
        <div className="space-y-14 sm:space-y-16 pt-2 sm:pt-4">
          <ScrollReveal>
            <div className="inline-flex items-center gap-4 text-[11px] sm:text-xs font-mono tracking-[0.22em] text-zinc-400 uppercase">
              <span
                aria-hidden="true"
                className="h-px w-8 sm:w-10 bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400"
              />
              <span>INDEPENDENT WEB ENGINEER · AICHI, JAPAN</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h1 className="font-black uppercase leading-[0.86] tracking-[-0.04em] select-none">
              <span className="block text-white drop-shadow-sm text-[clamp(3.2rem,12.2vw,11.2rem)]">
                Soma
              </span>
              <span className="inline-flex items-baseline flex-wrap">
                <span className="text-[clamp(3.2rem,12.2vw,11.2rem)] text-transparent [-webkit-text-stroke:1.5px_rgba(232,232,237,0.45)] sm:[-webkit-text-stroke:2px_rgba(232,232,237,0.4)]">
                  Matsuoka
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block ml-1.5 sm:ml-2.5 w-[clamp(0.75rem,2.4vw,2.2rem)] h-[clamp(0.75rem,2.4vw,2.2rem)] bg-gradient-to-br from-blue-500 via-indigo-500 to-cyan-400 shadow-[0_0_24px_rgba(99,102,241,0.45)] shrink-0"
                />
              </span>
            </h1>
          </ScrollReveal>
        </div>

        {/* Bottom Split Row: Copy on Left, Actions on Right */}
        <ScrollReveal delay={200}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-12 pt-4">
            <div className="max-w-lg space-y-4">
              <p className="text-xl sm:text-2xl md:text-[28px] font-black tracking-[-0.03em] leading-tight text-white">
                Turn ideas into{" "}
                <span className="gradient-text">real experiences.</span>
              </p>
              <p className="text-[15px] sm:text-base text-zinc-300 leading-relaxed font-normal tracking-tight">
                アイデアを、心を動かす体験へ。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#project"
                className="group inline-flex items-center justify-between gap-7 min-w-[180px] px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_30px_-10px_rgba(99,102,241,0.5)] transition-all duration-300 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_14px_38px_-8px_rgba(99,102,241,0.65)] hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>Projects</span>
                <span
                  aria-hidden="true"
                  className="text-base leading-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                >
                  ↘
                </span>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center justify-between gap-7 min-w-[160px] px-6 py-3.5 rounded-xl bg-white/[0.04] backdrop-blur-xl border border-white/15 text-white font-semibold text-sm transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:shadow-[0_0_28px_rgba(34,211,238,0.18)] hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>Contact</span>
                <span
                  aria-hidden="true"
                  className="text-base leading-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
