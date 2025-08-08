export const FEEDS = {
  fox: [
    "https://moxie.foxnews.com/google-publisher/latest.xml",
    "https://moxie.foxnews.com/google-publisher/politics.xml",
    "https://moxie.foxnews.com/google-publisher/us.xml"
  ],
  dailywire: [
    "https://www.dailywire.com/feeds/rss.xml"
  ],
  yahoosports: [
    "https://sports.yahoo.com/top/rss.xml",
    "https://sports.yahoo.com/nba/rss",
    "https://sports.yahoo.com/soccer/rss"
  ]
} as const;

export type SourceKey = keyof typeof FEEDS;
export const SOURCE_LABELS: Record<SourceKey, string> = {
  fox: "Fox News",
  dailywire: "Daily Wire",
  yahoosports: "Yahoo Sports"
};
