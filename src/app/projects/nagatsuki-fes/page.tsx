import type { Metadata } from "next";
import ParticleBackground from "@/components/ParticleBackground";
import Header from "@/components/Header";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import NagatsukiProjectDetail from "@/components/NagatsukiProjectDetail";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "滝学園 長月祭2026 公式Webアプリ | 松岡奏磨 / SOMA MATSUOKA",
  description:
    "滝学園 創立100周年記念 文化祭公式アプリ「Next Prologue」の構想・設計から実装・当日運用までの完全ケーススタディ。",
};

export default function NagatsukiFesProjectPage() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-[#e8e8ed] overflow-x-hidden selection:bg-cyan-500/30 selection:text-white">
      <ScrollProgressBar />
      <ParticleBackground />
      <Header />
      <main className="relative z-10">
        <NagatsukiProjectDetail />
        <ContactSection />
      </main>
    </div>
  );
}
