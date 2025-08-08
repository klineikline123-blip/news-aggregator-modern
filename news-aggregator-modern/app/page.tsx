import Header from "@/components/Header";
import ArticleCard from "@/components/ArticleCard";
import EmptyState from "@/components/EmptyState";
import { SourceChips } from "@/components/SourceChips";
import SearchBar from "@/components/SearchBar";
import { fetchNews, type Article } from "@/lib/news";
import type { SourceKey } from "@/lib/feeds";

export const runtime = "nodejs";
export const revalidate = 300; // cache page for 5 minutes

function filterItems(items: Article[], q: string | null) {
  if (!q) return items;
  const needle = q.toLowerCase();
  return items.filter(i =>
    i.title.toLowerCase().includes(needle) ||
    (i.summary || "").toLowerCase().includes(needle)
  );
}

export default async function Page({
  searchParams
}: {
  searchParams: { source?: SourceKey; q?: string }
}) {
  const source = searchParams?.source || undefined;
  const q = searchParams?.q || null;
  const items = filterItems(await fetchNews(source), q);

  return (
    <main>
      <Header />
      <section className="mx-auto max-w-6xl p-4 md:p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Your Feed</h1>
          <div className="w-full md:w-96"><SearchBar /></div>
        </div>
        <SourceChips />
        {items.length === 0 ? <EmptyState /> : (
          <ul className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {items.slice(0, 60).map((a) => (
              <li key={a.id}><ArticleCard a={a} /></li>
            ))}
          </ul>
        )}
        <p className="text-xs opacity-60 pt-4">
          Links open the original articles. Content belongs to the publishers.
        </p>
      </section>
    </main>
  );
}
