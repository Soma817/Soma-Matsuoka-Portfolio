export type NoteArticle = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  image?: string;
};

const RSS_URL = process.env.NOTE_RSS_URL ?? "https://note.com/sm_tech_log17/rss";

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function getTag(item: string, tag: string) {
  const match = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
  return match ? decodeXml(match[1]) : "";
}

export function formatNoteDate(value: string) {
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

export function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

export async function getNoteArticles(): Promise<NoteArticle[]> {
  if (!RSS_URL) return [];

  try {
    const response = await fetch(RSS_URL, {
      next: { revalidate: 3600 },
      headers: { Accept: "application/rss+xml, application/xml" },
    });

    if (!response.ok) return [];

    const xml = await response.text();
    return [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)]
      .map((match) => {
        const item = match[1];
        const imageMatch = item.match(/<enclosure[^>]+url=["']([^"']+)["']/i);
        return {
          title: getTag(item, "title"),
          link: getTag(item, "link"),
          description: getTag(item, "description"),
          pubDate: getTag(item, "pubDate"),
          image: imageMatch?.[1],
        };
      })
      .filter((article) => article.title && article.link);
  } catch {
    return [];
  }
}

