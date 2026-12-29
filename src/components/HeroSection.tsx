"use client";

import ScrollReveal from "./ScrollReveal";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-28 pb-12 sm:pb-16 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[420px] h-[420px] bg-blue-600/15 rounded-full blur-[130px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-purple-600/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-600/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Decorative background element removed to keep section numbering aligned (01=About, 02=Projects, 03=Blog, 04=Contact) */}

      <div className="relative z-10 w-full max-w-[1440px] mx-auto flex-1 flex flex-col justify-between gap-12 sm:gap-16">
        {/* Top Eyebrow + Massive Display Title */}
        <div className="space-y-6 sm:space-y-8 my-auto pt-4 sm:pt-8">
          <ScrollReveal>
            <div className="inline-flex items-center gap-4 text-[11px] sm:text-xs font-mono tracking-[0.22em] text-zinc-400 uppercase">
              <span
                aria-hidden="true"
                className="h-px w-8 sm:w-10 bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400"
              />
              <span>INDEPENDENT WEB DEVELOPER · AICHI, JAPAN</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h1 className="font-black uppercase leading-[0.86] tracking-[-0.04em] select-none">
              <span className="block text-white drop-shadow-sm text-[clamp(4.2rem,15vw,13.5rem)]">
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
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-white tracking-tight">
                アイデアを、使われ続ける体験へ。
              </p>
              <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed font-light">
                UI設計から裏側の実装まで。使う人とチームに向き合い、目的に届くWebアプリをつくります。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#project"
                className="group inline-flex items-center justify-between gap-8 min-w-[210px] px-6 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_35px_rgba(99,102,241,0.45)] hover:translate-y-[-1px] active:scale-[0.98]"
              >
                <span>プロジェクトを見る</span>
                <span
                  aria-hidden="true"
                  className="text-base leading-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                >
                  ↘
                </span>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center justify-between gap-8 min-w-[156px] px-6 py-4 glass border border-cyan-400/30 text-white font-semibold text-sm transition-all duration-300 hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] hover:translate-y-[-1px] active:scale-[0.98]"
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
