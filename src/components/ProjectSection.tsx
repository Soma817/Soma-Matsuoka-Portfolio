"use client";

import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import logo100th from "@/app/logo-100th.svg";

interface ProjectItem {
  slug: string;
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
    slug: "nagatsuki-fes",
    badge: "滝学園 創立100周年記念 文化祭公式アプリ",
    title: "滝学園 長月祭2026 公式Webアプリ",
    subtitle: "テーマ: 「Next Prologue」",
    description:
      "React 19 × Vite × PWA による14画面構成の文化祭公式Webアプリ。多段フォールバック設計とGAS連携リアルタイム配信（混雑度投票・緊急お知らせ・落とし物速報など）を備え、7名体制の開発責任者として構想・設計から当日運用まで主導。",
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
    <section id="project" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-cyan-400 tracking-widest font-bold">
              02
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/20 via-white/10 to-transparent" />
          </div>
          <p className="text-zinc-400 text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
            構想・設計から実装・運用まで手掛けた主なプロジェクト一覧です。各カードをタップすると詳細なケーススタディをご覧いただけます。
          </p>
        </ScrollReveal>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 gap-8">
          {projects.map((project, index) => (
            <ScrollReveal key={project.slug} delay={index * 100}>
              <Link
                href={`/projects/${project.slug}`}
                className="group block glass-card rounded-3xl p-6 sm:p-10 border border-white/10 hover:border-cyan-400/40 relative overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/10"
              >
                {/* Background glow */}
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-blue-600/15 via-purple-600/10 to-transparent rounded-full blur-3xl pointer-events-none group-hover:from-cyan-500/20 transition-colors duration-300" />

                <div className="relative z-10 space-y-6">
                  {/* Top Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                      {project.badge}
                    </div>
                    <div className="text-xs font-mono text-zinc-400 bg-white/[0.03] px-3 py-1 rounded-full border border-white/5">
                      {project.role}
                    </div>
                  </div>

                  {/* Main Info */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-start sm:items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.icon}
                        alt={project.title}
                        className="w-14 h-14 sm:w-16 sm:h-16 object-contain shrink-0 p-1.5 rounded-2xl bg-white/[0.04] border border-white/10 shadow-lg"
                      />
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-zinc-300 font-medium mt-1">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.05] border border-white/10 group-hover:bg-cyan-500/20 group-hover:border-cyan-400/40 text-sm font-bold text-white transition-all shrink-0 self-start md:self-center">
                      <span>詳細を見る</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-4xl">
                    {project.description}
                  </p>

                  {/* Metrics & Tech Tags */}
                  <div className="pt-4 border-t border-white/5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                      {project.metrics.map((metric) => (
                        <div key={metric.label} className="flex items-baseline gap-2">
                          <span className="text-xs text-zinc-500">{metric.label}:</span>
                          <span className="text-sm font-bold text-cyan-400 font-mono">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300"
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
