import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import { getNoteArticles } from "@/lib/note";

function formatDate(value: string) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("ja-JP", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(date);
}

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

export default async function BlogPreviewSection() {
  const articles = (await getNoteArticles()).slice(0, 3);

  return (
    <section id="blog" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl space-y-12">
        <ScrollReveal>
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono font-bold tracking-widest text-cyan-400">03</span>
            <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
              Latest <span className="gradient-text">Notes</span>
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/20 via-white/10 to-transparent" />
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            開発や制作、学びについて発信しています。
          </p>
        </ScrollReveal>

        {articles.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-3">
            {articles.map((article, index) => (
              <ScrollReveal key={article.link} delay={index * 100}>
                <a
                  href={article.link}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card group flex h-full flex-col rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <p className="text-xs text-zinc-500">{formatDate(article.pubDate)}</p>
                  <h3 className="mt-3 line-clamp-2 text-lg font-bold leading-8 text-white transition-colors group-hover:text-cyan-300">
                    {article.title}
                  </h3>
                  {article.description && (
                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-zinc-400">
                      {stripHtml(article.description)}
                    </p>
                  )}
                  <span className="mt-auto pt-6 text-sm font-medium text-cyan-400">noteで読む →</span>
                </a>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-6 text-zinc-400">
            <p>最新の記事を準備中です。</p>
            <p className="mt-2 text-sm">記事一覧から、noteでの発信をご覧いただけます。</p>
          </div>
        )}

        <ScrollReveal>
          <div className="text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 text-sm font-bold text-white transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/10"
            >
              すべての記事を見る <span className="text-cyan-400">→</span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
