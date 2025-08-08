import { NextResponse } from "next/server";
import { fetchNews } from "@/lib/news";
import type { SourceKey } from "@/lib/feeds";

export const runtime = "nodejs"; // rss-parser needs Node, not Edge
export const revalidate = 300;    // cache for 5 minutes

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const source = searchParams.get("source") as SourceKey | null;
  const items = await fetchNews(source || undefined);
  return NextResponse.json({ items });
}
