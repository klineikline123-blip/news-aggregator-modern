import Parser from "rss-parser";
import type { SourceKey } from "@/lib/feeds";
import { FEEDS } from "@/lib/feeds";

export type Article = {
  id: string;
  source: SourceKey;
  title: string;
  link: string;
  summary?: string;
  image?: string;
  publishedAt: string; // ISO
  categories?: string[];
};

const parser: Parser<any> = new Parser({
  timeout: 15000
});

function pickImage(item: any): string | undefined {
  return item?.enclosure?.url || item?.['media:content']?.$?.url || item?.image || undefined;
}

function norm(item: any, source: SourceKey): Article {
  const link: string = item.link || "";
  const id = link || `${source}-${item.title}-${item.isoDate || item.pubDate || Date.now()}`;
  const publishedAt = item.isoDate || item.pubDate || new Date().toISOString();
  const summary: string | undefined = (item.contentSnippet || item.content || "")
    ?.toString()
    ?.replace(/<[^>]+>/g, " ")
    ?.slice(0, 1000);

  return {
    id,
    source,
    title: (item.title || "").trim(),
    link,
    summary,
    image: pickImage(item),
    publishedAt: new Date(publishedAt).toISOString(),
    categories: item.categories || []
  };
}

export async function fetchNews(source?: SourceKey) {
  const targets = source ? { [source]: FEEDS[source] } : FEEDS;

  const results: Article[] = [];
  for (const [src, urls] of Object.entries(targets) as [SourceKey, string[]][]) {
    for (const url of urls) {
      try {
        const feed = await parser.parseURL(url);
        const items = (feed.items || []).map((i: any) => norm(i, src));
        results.push(...items);
      } catch (e) {
        console.error("Feed error", src, url, e);
      }
    }
  }

  // de-dupe by link
  const seen = new Set<string>();
  const deduped = results.filter(a => {
    if (!a.link) return false;
    if (seen.has(a.link)) return false;
    seen.add(a.link);
    return true;
  });

  // sort by published date desc
  deduped.sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));

  return deduped;
}
