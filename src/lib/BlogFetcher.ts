import Parser from "rss-parser";
import type { Article, ArticleSource } from "../types/Article";

const excludeHatenaGuidList = [
  "4207112889932952200",
  "4207112889933743643",
  "4207112889935683885",
  "4207112889940526141",
  "4207112889940907890",
  "820878482956325029",
];

const parser: Parser = new Parser({
  maxRedirects: 5,
  timeout: 1000 * 10,
});

const sourceByHostname: Record<string, ArticleSource> = {
  "zenn.dev": "zenn",
  "qiita.com": "qiita",
  "komura-c.hatenablog.com": "hatena",
  // Hosted on Hatena Blog, but to readers it is Voicy's own blog.
  "tech-blog.voicy.jp": "voicy",
};

export async function blogFetcher(url: string): Promise<Article[]> {
  const hostname = new URL(url).hostname;
  const feed = await parser.parseURL(url);
  const items = extractMyPosts(hostname, feed?.items ?? []);

  return items.flatMap((item) => {
    // An unparseable date would make toISOString() throw while rendering and fail
    // the whole build, so such items are dropped here instead.
    const pubDate = new Date(item.isoDate ?? item.pubDate ?? "");
    if (!item.link || Number.isNaN(pubDate.valueOf())) return [];
    return [
      {
        title: item.title ?? "タイトル不明",
        url: item.link,
        pubDate,
        isMySite: false,
        source: sourceByHostname[hostname] ?? "other",
        description: summarise(item.contentSnippet ?? item.summary),
      },
    ];
  });
}

// Some feeds put the whole article in the content, so only the opening is kept; the card
// shows two lines of it.
const summarise = (text?: string) => text?.replace(/\s+/g, " ").trim().slice(0, 140) || undefined;

const extractMyPosts = (hostname: string, items: Parser.Item[]) => {
  if (hostname === "tech-blog.voicy.jp") {
    return items.filter((item) => {
      const guid = item.guid?.match(/hatenablog:\/\/entry\/(\d+$)/)?.[1];
      return guid !== undefined && !excludeHatenaGuidList.includes(guid);
    });
  }
  return items;
};
