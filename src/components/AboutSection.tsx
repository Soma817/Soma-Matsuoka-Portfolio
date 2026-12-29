import Image from "next/image";
import profileIcon from "@/app/icon.png";
import ScrollReveal from "./ScrollReveal";

const timelineEvents = [
  {
    period: "2009.08",
    title: "愛知県生まれ",
    badge: "Origin",
    accent: "text-blue-300 border-blue-500/25 bg-blue-500/10",
    description: "滝学園 高校2年生。",
    highlights: ["好奇心とものづくりへの関心の原点"],
  },
  {
    period: "2022.04 — 2025.03",
    title: "滝学園 先進技術研究部 入部・ドローン探究",
    badge: "Hardware & Safety",
    accent: "text-amber-300 border-amber-500/25 bg-amber-500/10",
    description:
      "中学3年間、ドローンの空撮制御や機体構造、航空法規・安全運用を研究。技術そのものだけでなく、安全に運用するためのルールと設計の重要性を実践から学ぶ。",
    highlights: [
      "航空法規と安全運用の理解",
      "機体制御・撮影アングルの研究",
      "部内での技術発表と共有",
    ],
  },
  {
    period: "2025.04",
    title: "高校進学・ソフトウェア開発へ軸足を移行",
    badge: "Software",
    accent: "text-purple-300 border-purple-500/25 bg-purple-500/10",
    description:
      "高校進学を機にプログラミングを本格化。AI・データサイエンス・セキュリティなどにも触れながら、身近な課題を直接解決できるWeb開発に注力。",
    highlights: [
      "AI・データ解析の基礎学習",
      "Web標準・ネットワークの理解",
      "アルゴリズムとTypeScript",
    ],
  },
  {
    period: "2026.04 — Present",
    title: "先進技術研究部 部長就任・フルスタック開発",
    badge: "Full-Stack & Lead",
    accent: "text-cyan-300 border-cyan-500/25 bg-cyan-500/10",
    description:
      "先進技術研究部 部長に就任。React 19 / Next.js / TypeScript を軸に開発。滝学園100周年記念「長月祭 公式Webアプリ」では開発責任者として、設計・実装から学校側との調整、当日運用まで7名体制を統括。",
    highlights: [
      "React 19 / Vite / PWA による設計・実装",
      "GAS × スプレッドシート連携のAPI設計",
      "7名チームの進行管理・学校側との調整",
    ],
  },
];

const philosophy = [
  {
    number: "01",
    title: "User-Centric Design",
    jpTitle: "使う状況から逆算する設計",
    desc: "技術を使うこと自体を目的にせず、「会場の回線が混雑しても見られる」「誰が使っても迷わない」といった実際の要件から構成を決めます。",
  },
  {
    number: "02",
    title: "Resilience & Simplicity",
    jpTitle: "止まりにくいシンプルな構成",
    desc: "環境や予算に制約がある中でも、フォールバックやキャッシュを工夫し、トラブル時にも崩れにくい仕組みを構築します。",
  },
  {
    number: "03",
    title: "Dialogue & Leadership",
    jpTitle: "対話をもとに前へ進める",
    desc: "開発メンバーだけでなく、教職員や実行委員など立場が異なる関係者とも丁寧にすり合わせ、納得感のある形で開発を進めます。",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-28 sm:py-36 px-6 sm:px-10 lg:px-14 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Decorative background index number */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-4 sm:right-8 lg:right-12 top-10 sm:top-14 text-[8rem] sm:text-[12rem] lg:text-[16rem] font-black leading-none tracking-tighter text-white/[0.025] z-0"
      >
        01
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto space-y-24">
        {/* Section Header */}
        <ScrollReveal>
          <div className="space-y-5">
            <div className="inline-flex items-center gap-4 text-[11px] sm:text-xs font-mono tracking-[0.22em] text-zinc-400 uppercase">
              <span
                aria-hidden="true"
                className="h-px w-8 sm:w-10 bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400"
              />
              <span className="text-cyan-400 font-bold">01</span>
              <span>About Me</span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <h2 className="font-black uppercase leading-[0.92] tracking-[-0.035em] text-[clamp(2.6rem,6.5vw,5.4rem)]">
                <span className="text-white">About </span>
                <span className="text-outline">Me</span>
                <span
                  aria-hidden="true"
                  className="inline-block ml-2 w-[clamp(0.45rem,1vw,0.95rem)] h-[clamp(0.45rem,1vw,0.95rem)] rounded-[3px] bg-gradient-to-br from-blue-500 via-indigo-500 to-cyan-400 align-baseline"
                />
              </h2>
              <p className="text-zinc-400 text-sm sm:text-[15px] max-w-md leading-relaxed font-light lg:text-right">
                これまでの活動と、開発において大切にしている考え方。
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Profile & Philosophy Grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Identity Card */}
          <div className="lg:col-span-5">
            <ScrollReveal delay={100}>
              <div className="editorial-card p-7 sm:p-9 space-y-7 relative overflow-hidden">
                <div className="absolute -top-16 -right-16 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-center gap-5 relative z-10">
                  <Image
                    src={profileIcon}
                    alt="松岡 奏磨"
                    width={80}
                    height={80}
                    className="w-20 h-20 rounded-2xl object-cover ring-1 ring-white/15 shadow-lg shrink-0"
                  />
                  <div className="space-y-1.5">
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                      松岡 奏磨
                    </h3>
                    <p className="text-[11px] font-mono tracking-[0.16em] text-zinc-400 uppercase">
                      Soma Matsuoka <span className="text-zinc-600">/ 17 y.o.</span>
                    </p>
                    <span className="inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      Full-Stack Web &amp; Tech Lead
                    </span>
                  </div>
                </div>

                <div className="space-y-4 text-zinc-300 text-sm leading-relaxed border-t border-white/[0.07] pt-6 font-light relative z-10">
                  <p>
                    2009年愛知県生まれ、高校2年生。滝学園 先進技術研究部 部長。
                  </p>
                  <p>
                    中学時代のドローン空撮制御や航空法規の研究を経て、高校からWebソフトウェアへ本格シフト。
                    AI・データサイエンス・サイバーセキュリティなどの探究も進めながら、モダンWeb開発に注力しています。
                  </p>
                  <p>
                    「実際に使う人にとって快適か」「予期せぬトラブルでも止まらないか」を意識し、UI設計から裏側の仕組みまで一貫して手掛けています。
                  </p>
                </div>

                {/* Quick Info Grid */}
                <div className="pt-5 border-t border-white/[0.07] grid grid-cols-2 gap-3 relative z-10">
                  <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                    <div className="text-zinc-500 font-mono text-[10px] tracking-[0.14em] uppercase">
                      Affiliation
                    </div>
                    <div className="text-white font-semibold text-sm mt-1">滝学園 高校2年</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                    <div className="text-zinc-500 font-mono text-[10px] tracking-[0.14em] uppercase">
                      Position
                    </div>
                    <div className="text-cyan-400 font-semibold text-sm mt-1">
                      先進技術研究部 部長
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                    <div className="text-zinc-500 font-mono text-[10px] tracking-[0.14em] uppercase">
                      Location
                    </div>
                    <div className="text-white font-semibold text-sm mt-1">Aichi, Japan</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                    <div className="text-zinc-500 font-mono text-[10px] tracking-[0.14em] uppercase">
                      Core Tech
                    </div>
                    <div className="text-indigo-300 font-semibold text-sm mt-1">
                      React 19 / Next.js
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Philosophy Cards */}
          <div className="lg:col-span-7 space-y-5">
            <ScrollReveal delay={150}>
              <div className="space-y-1.5 pb-1">
                <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-[0.22em]">
                  Philosophy &amp; Core Values
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  開発で大切にしている3つの原則
                </h3>
              </div>
            </ScrollReveal>

            <div className="space-y-4">
              {philosophy.map((item, idx) => (
                <ScrollReveal key={item.number} delay={200 + idx * 80}>
                  <div className="editorial-card group p-6 sm:p-7 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
                    <span className="font-mono text-xl sm:text-2xl font-black text-cyan-400/70 group-hover:text-cyan-300 transition-colors shrink-0">
                      {item.number}
                    </span>
                    <div className="space-y-1.5">
                      <h4 className="text-white font-bold text-lg sm:text-xl tracking-tight group-hover:text-cyan-300 transition-colors">
                        {item.jpTitle}
                      </h4>
                      <div className="text-[11px] font-mono tracking-[0.12em] uppercase text-zinc-500">
                        {item.title}
                      </div>
                      <p className="text-zinc-400 text-sm leading-relaxed font-light pt-1">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline: Journey & Growth */}
        <div className="space-y-10 pt-10 border-t border-white/[0.06]">
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono text-cyan-400 tracking-[0.22em] uppercase">
                  Growth Journey
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  活動と開発の歩み
                </h3>
              </div>
              <span className="text-xs font-mono tracking-[0.18em] text-zinc-500">
                2009 — 2026
              </span>
            </div>
          </ScrollReveal>

          <div className="relative pl-7 sm:pl-9 border-l border-white/10 space-y-6">
            {timelineEvents.map((event, idx) => (
              <ScrollReveal key={event.period} delay={idx * 80}>
                <div className="relative group">
                  {/* Timeline dot */}
                  <div className="absolute -left-[35px] sm:-left-[43px] top-7 w-3.5 h-3.5 rounded-full bg-[#0a0a0f] border-2 border-indigo-400 group-hover:border-cyan-400 group-hover:scale-125 transition-all duration-300" />

                  <div className="editorial-card p-6 sm:p-7 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono text-zinc-400 tracking-[0.12em] font-semibold">
                        {event.period}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${event.accent}`}
                      >
                        {event.badge}
                      </span>
                    </div>

                    <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                      {event.title}
                    </h4>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light">
                      {event.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.06]">
                      {event.highlights.map((h) => (
                        <span
                          key={h}
                          className="text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-zinc-400"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
