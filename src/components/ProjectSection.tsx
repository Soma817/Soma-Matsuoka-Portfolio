"use client";

import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import logo100th from "@/app/logo-100th.svg";

interface ProjectItem {
  slug: string;
  index: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  icon: string;
  tags: string[];
  metrics: { label: string; value: string }[];
}

const projects: ProjectItem[] = [
  {
    slug: "26nagatsuki-fes",
    index: "01",
    badge: "滝学園 創立100周年記念 文化祭公式アプリ",
    title: "滝学園 長月祭2026 公式Webアプリ",
    subtitle: "テーマ: 「Next Prologue」",
    description:
      "React 19 × Vite × PWA による14画面構成の文化祭公式Webアプリ。混雑度投票・緊急お知らせ・落とし物速報などのGAS連携リアルタイム配信と、回線不安定時に備えたフォールバック設計を実装。7名体制の開発責任者として設計から当日運用まで統括。",
    role: "開発責任者 / 先進技術研究部 部長 (7名体制)",
    icon: logo100th.src,
    tags: ["React 19", "Vite", "TypeScript", "PWA", "GAS API", "Tailwind CSS"],
    metrics: [
      { label: "構成画面数", value: "14画面" },
      { label: "開発体制", value: "7名" },
      { label: "アーキテクチャ", value: "多段フォールバック" },
    ],
  },
];

export default function ProjectSection() {
  return (
    <section
      id="project"
      className="relative py-20 sm:py-24 px-6 sm:px-10 lg:px-14 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Decorative background index number */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-4 sm:left-8 lg:left-12 top-10 sm:top-14 text-[8rem] sm:text-[12rem] lg:text-[16rem] font-black leading-none tracking-tighter text-white/[0.025] z-0"
      >
        02
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto space-y-7">
        {/* Section Header */}
        <ScrollReveal>
          <div className="space-y-5">
            <div className="inline-flex items-center gap-4 text-[11px] sm:text-xs font-mono tracking-[0.22em] text-zinc-400 uppercase">
              <span
                aria-hidden="true"
                className="h-px w-8 sm:w-10 bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400"
              />
              <span className="text-cyan-400 font-bold">02</span>
              <span>Selected Works</span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <h2 className="font-black uppercase leading-[0.92] tracking-[-0.035em] text-[clamp(2.6rem,6.5vw,5.4rem)]">
                <span className="text-white">Featured </span>
                <span className="text-outline">Projects</span>
                <span
                  aria-hidden="true"
                  className="inline-block ml-2 w-[clamp(0.45rem,1vw,0.95rem)] h-[clamp(0.45rem,1vw,0.95rem)] rounded-[3px] bg-gradient-to-br from-blue-500 via-indigo-500 to-cyan-400 align-baseline"
                />
              </h2>
              <p className="text-zinc-400 text-sm sm:text-[15px] max-w-md leading-relaxed font-light lg:text-right">
                設計から実装・運用まで手掛けた主なプロジェクト。各カードから詳細なケーススタディをご覧いただけます。
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-8">
          {projects.map((project, index) => (
            <ScrollReveal key={project.slug} delay={index * 100}>
              <Link
                href={`/projects/${project.slug}`}
                className="group block editorial-card p-7 sm:p-10 lg:p-12 relative overflow-hidden hover:-translate-y-1"
              >
                {/* Ambient glow */}
                <div className="absolute -top-24 -right-24 w-[420px] h-[420px] bg-gradient-to-bl from-blue-600/15 via-indigo-600/10 to-transparent rounded-full blur-3xl pointer-events-none opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 space-y-8">
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      <span>{project.badge}</span>
                    </div>
                    <div className="text-xs font-mono text-zinc-400 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">
                      {project.role}
                    </div>
                  </div>

                  {/* Main Row */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.icon}
                        alt={project.title}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0 p-2 rounded-2xl bg-white/[0.04] border border-white/10 shadow-lg"
                      />
                      <div className="space-y-1.5">
                        <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm sm:text-base text-zinc-400 font-medium">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-4 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold text-sm transition-all duration-300 group-hover:shadow-[0_0_32px_rgba(99,102,241,0.45)] self-start lg:self-center shrink-0">
                      <span>詳細を見る</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-4xl font-light">
                    {project.description}
                  </p>

                  {/* Metrics & Tech Stack */}
                  <div className="pt-6 border-t border-white/[0.07] flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                    <div className="flex flex-wrap items-center gap-3">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="px-4 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06]"
                        >
                          <div className="text-[10px] font-mono tracking-[0.12em] uppercase text-zinc-500">
                            {metric.label}
                          </div>
                          <div className="text-sm font-bold text-cyan-400 font-mono mt-0.5">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
