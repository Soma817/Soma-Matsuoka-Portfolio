import type { Metadata } from "next";
import Header from "@/components/Header";
import { getNoteArticles } from "@/lib/note";

export const metadata: Metadata = {
  title: "Blog",
  description: "松岡奏磨 / SOMA MATSUOKAのnote記事一覧",
};

function formatDate(value: string) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("ja-JP", { year: "numeric", month: "long", day: "numeric" }).format(date);
}

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

export default async function BlogPage() {
  const articles = await getNoteArticles();

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#e8e8ed]">
      <Header />
      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-36">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">Blog / note</p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">発信していること</h1>
          <p className="mt-5 leading-8 text-zinc-400">開発、制作、学びなど、日々考えていることをnoteで発信しています。</p>
        </div>

        {articles.length === 0 ? (
          <div className="glass-card rounded-2xl p-8 text-zinc-400">
            <p>記事を準備中です。</p>
            <p className="mt-2 text-sm">noteのRSS URLを環境変数 NOTE_RSS_URL に設定すると、最新記事がここに表示されます。</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {articles.map((article) => (
              <a key={article.link} href={article.link} target="_blank" rel="noreferrer" className="glass-card group rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                <p className="text-sm text-zinc-500">{formatDate(article.pubDate)}</p>
                <h2 className="mt-3 text-xl font-semibold leading-8 text-white transition-colors group-hover:text-cyan-300">{article.title}</h2>
                {article.description && <p className="mt-3 line-clamp-3 leading-7 text-zinc-400">{stripHtml(article.description)}</p>}
                <span className="mt-6 inline-block text-sm font-medium text-cyan-400">noteで読む →</span>
              </a>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

