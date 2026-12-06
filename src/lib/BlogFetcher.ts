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
  "tech-blog.voicy.jp": "hatena",
};

export async function blogFetcher(url: string): Promise<Article[]> {
  const hostname = new URL(url).hostname;
  const feed = await parser.parseURL(url);
  const items = extractMyPosts(hostname, feed?.items ?? []);

  return items
    .filter((item) => item.link && item.pubDate)
    .map((item) => ({
      title: item.title ?? "タイトル不明",
      url: item.link!,
      pubDate: new Date(item.pubDate!),
      isMySite: false,
      source: sourceByHostname[hostname] ?? "other",
    }));
}

const extractMyPosts = (hostname: string, items: Parser.Item[]) => {
  if (hostname === "tech-blog.voicy.jp") {
    return items.filter((item) => {
      const guid = item.guid?.match(/hatenablog:\/\/entry\/(\d+$)/)?.[1];
      return guid !== undefined && !excludeHatenaGuidList.includes(guid);
    });
  }
  return items;
};
