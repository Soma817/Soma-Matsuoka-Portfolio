"use client";

import ScrollReveal from "./ScrollReveal";

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    handle: "@Soma817",
    href: "https://github.com/Soma817",
    desc: "オープンソース活動 & リポジトリ",
    ariaLabel: "松岡奏磨 (SOMA MATSUOKA) の GitHub プロフィール (@Soma817)",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
      </svg>
    ),
    accentHover: "hover:border-zinc-400/40 hover:bg-zinc-800/30",
  },
  {
    name: "X (Twitter)",
    handle: "@sm_tech_log17",
    href: "https://x.com/sm_tech_log17",
    desc: "技術ログ・日々の学びの発信",
    ariaLabel: "松岡奏磨 (SOMA MATSUOKA) の X (Twitter) アカウント (@sm_tech_log17)",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    accentHover: "hover:border-cyan-400/40 hover:bg-cyan-500/[0.06]",
  },
  {
    name: "Instagram",
    handle: "@sm.tech_log17",
    href: "https://www.instagram.com/sm.tech_log17",
    desc: "制作風景 & カルチャー",
    ariaLabel: "松岡奏磨 (SOMA MATSUOKA) の Instagram アカウント (@sm.tech_log17)",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
      </svg>
    ),
    accentHover: "hover:border-pink-400/40 hover:bg-pink-500/[0.06]",
  },
  {
    name: "LinkedIn",
    handle: "soma-matsuoka",
    href: "https://www.linkedin.com/in/soma-matsuoka",
    desc: "プロフェッショナルネットワーク",
    ariaLabel: "松岡奏磨 (SOMA MATSUOKA) の LinkedIn プロフィール",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
    accentHover: "hover:border-blue-400/40 hover:bg-blue-500/[0.06]",
  },
  {
    name: "YouTube",
    handle: "@Soma.M-Log",
    href: "https://www.youtube.com/@Soma.M-Log",
    desc: "動画・開発ログの発信",
    ariaLabel: "松岡奏磨 (SOMA MATSUOKA) の YouTube チャンネル (@Soma.M-Log)",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
    accentHover: "hover:border-red-400/40 hover:bg-red-500/[0.06]",
  },
  {
    name: "note",
    handle: "@sm_tech_log17",
    href: "https://note.com/sm_tech_log17",
    desc: "記事・制作の振り返り",
    ariaLabel: "松岡奏磨 (SOMA MATSUOKA) の note アカウント (sm_tech_log17)",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 3h9.5c3.59 0 5.5 2.09 5.5 5.66V21h-4.5V9.19c0-1.41-.56-2.19-2.06-2.19H9.5V21H5V3z" />
      </svg>
    ),
    accentHover: "hover:border-emerald-400/40 hover:bg-emerald-500/[0.06]",
  },
];

export default function ContactSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="contact"
      className="relative py-28 sm:py-36 px-6 sm:px-10 lg:px-14 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[380px] bg-gradient-to-t from-purple-600/15 via-blue-600/10 to-transparent rounded-full blur-[150px] pointer-events-none" />

      {/* Decorative background index number */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-4 sm:left-8 lg:left-12 top-10 sm:top-14 text-[8rem] sm:text-[12rem] lg:text-[16rem] font-black leading-none tracking-tighter text-white/[0.025] z-0"
      >
        04
      </div>

      <div className="max-w-[1440px] mx-auto space-y-14 relative z-10">
        <ScrollReveal>
          <div className="space-y-5">
            <div className="inline-flex items-center gap-4 text-[11px] sm:text-xs font-mono tracking-[0.22em] text-zinc-400 uppercase">
              <span
                aria-hidden="true"
                className="h-px w-8 sm:w-10 bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400"
              />
              <span className="text-cyan-400 font-bold">04</span>
              <span>Get in Touch</span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <h2 className="font-black uppercase leading-[0.92] tracking-[-0.035em] text-[clamp(2.6rem,6.5vw,5.4rem)]">
                <span className="text-white">Let&apos;s Create </span>
                <span className="text-outline">Together</span>
                <span
                  aria-hidden="true"
                  className="inline-block ml-2 w-[clamp(0.45rem,1vw,0.95rem)] h-[clamp(0.45rem,1vw,0.95rem)] rounded-[3px] bg-gradient-to-br from-blue-500 via-indigo-500 to-cyan-400 align-baseline"
                />
              </h2>
              <p className="text-sm sm:text-[15px] text-zinc-400 max-w-md leading-relaxed font-light lg:text-right">
                制作のご相談や技術交流、プロジェクトのお誘いなど、各SNSからお気軽にご連絡ください。
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.ariaLabel}
                className={`editorial-card group flex items-center gap-4 p-5 sm:p-6 hover:-translate-y-0.5 ${item.accentHover}`}
              >
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white shrink-0 group-hover:scale-105 transition-transform duration-300">
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <div className="text-sm sm:text-base font-bold text-white flex items-center justify-between gap-2">
                    <span>{item.name}</span>
                    <span className="text-zinc-500 group-hover:text-cyan-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-sm">
                      ↗
                    </span>
                  </div>
                  <div className="text-xs font-mono text-zinc-400 truncate mt-0.5">
                    {item.handle}
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-1 font-light">
                    {item.desc}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </ScrollReveal>

        {/* Footer Area */}
        <ScrollReveal delay={200}>
          <div className="pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
            <div>
              &copy; 2026 SOMA MATSUOKA. Crafted with Next.js 16 &amp; React 19.
            </div>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-zinc-400 hover:text-cyan-400 transition-colors cursor-pointer group"
            >
              <span>Back to Top</span>
              <span className="group-hover:-translate-y-0.5 transition-transform">↑</span>
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
