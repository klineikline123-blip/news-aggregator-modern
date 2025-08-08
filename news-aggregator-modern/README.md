# Pulse — Modern News Aggregator

An Apple News–style aggregator that pulls updates from **Fox News**, **The Daily Wire**, and **Yahoo Sports**. Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind** with a modern, responsive UI.

## Features
- Server-rendered feed with 5‑minute caching
- Source filters (All, Fox, Daily Wire, Yahoo Sports)
- Instant search (client-side, debounced)
- Dark mode (system-aware + toggle)
- Modern card UI, images via `next/image`

## Feeds
- Fox News: `moxie.foxnews.com/google-publisher/*`
- Daily Wire: `https://www.dailywire.com/feeds/rss.xml`
- Yahoo Sports: `https://sports.yahoo.com/top/rss.xml` plus categories (NBA, Soccer)

> **Note:** Respect each publisher’s terms. Always link to the original articles (this app does).

## Getting Started

```bash
# 1) Install
npm install

# 2) Run
npm run dev

# 3) Open
http://localhost:3000
```

## Deploy
- One-click deploy to Vercel, then add a cron to pre-warm `/` if you want consistent cache.
- Or keep it on-demand; the page/API revalidates every 5 minutes.

## Customization
- Add or remove feeds in `lib/feeds.ts`
- Adjust caching by changing `revalidate` in `app/page.tsx` and `app/api/news/route.ts`
- Swap styles in `globals.css` / Tailwind config
