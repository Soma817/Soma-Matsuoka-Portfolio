import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import { formatNoteDate, getNoteArticles, stripHtml } from "@/lib/note";

export default async function BlogPreviewSection() {
  const articles = (await getNoteArticles()).slice(0, 3);

  return (
    <section
      id="blog"
      className="relative px-6 sm:px-10 lg:px-14 py-28 sm:py-36 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Decorative background index number */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-4 sm:right-8 lg:right-12 top-10 sm:top-14 text-[8rem] sm:text-[12rem] lg:text-[16rem] font-black leading-none tracking-tighter text-white/[0.025] z-0"
      >
        03
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] space-y-14">
        <ScrollReveal>
          <div className="space-y-5">
            <div className="inline-flex items-center gap-4 text-[11px] sm:text-xs font-mono tracking-[0.22em] text-zinc-400 uppercase">
              <span
                aria-hidden="true"
                className="h-px w-8 sm:w-10 bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400"
              />
              <span className="text-cyan-400 font-bold">03</span>
              <span>Journal</span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <h2 className="font-black uppercase leading-[0.92] tracking-[-0.035em] text-[clamp(2.6rem,6.5vw,5.4rem)]">
                <span className="text-white">Latest </span>
                <span className="text-outline">Notes</span>
                <span
                  aria-hidden="true"
                  className="inline-block ml-2 w-[clamp(0.45rem,1vw,0.95rem)] h-[clamp(0.45rem,1vw,0.95rem)] rounded-[3px] bg-gradient-to-br from-blue-500 via-indigo-500 to-cyan-400 align-baseline"
                />
              </h2>
              <Link
                href="/blog"
                className="group inline-flex items-center gap-4 rounded-xl border border-cyan-400/25 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-cyan-400/55 hover:bg-cyan-500/10 hover:shadow-[0_0_25px_rgba(34,211,238,0.16)] self-start lg:self-end"
              >
                <span>すべての記事を見る</span>
                <span className="text-cyan-400 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {articles.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {articles.map((article, index) => (
              <ScrollReveal key={article.link} delay={index * 90}>
                <a
                  href={article.link}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-card group flex h-full flex-col p-7 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
                    <p className="text-xs font-mono text-zinc-500">
                      {formatNoteDate(article.pubDate)}
                    </p>
                    <span className="text-xs font-mono font-bold text-cyan-400/60 group-hover:text-cyan-400 transition-colors">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 line-clamp-2 text-lg sm:text-xl font-bold leading-snug text-white transition-colors group-hover:text-cyan-300">
                    {article.title}
                  </h3>
                  {article.description && (
                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-zinc-400 font-light">
                      {stripHtml(article.description)}
                    </p>
                  )}
                  <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400">
                    <span>noteで読む</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </span>
                </a>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="editorial-card p-8 text-zinc-400">
            <p className="text-sm">最新の記事を準備中です。</p>
            <p className="mt-2 text-xs text-zinc-500">
              記事一覧から、noteでの発信をご覧いただけます。
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
