import type { Article } from "../types/Article";
import { blogFetcher } from "./BlogFetcher";

const allOuterFeedList = [
  "https://komura-c.hatenablog.com/rss",
  "https://tech-blog.voicy.jp/rss/author/komura_c",
  "https://zenn.dev/komura_c/feed",
  "https://qiita.com/komura_c/feed",
];

let cache: Promise<Article[]> | undefined;

// One flaky feed should not fail the whole deploy, so failures are logged and skipped.
export function getAllOuterPosts(): Promise<Article[]> {
  cache ??= Promise.allSettled(allOuterFeedList.map(blogFetcher)).then((results) =>
    results.flatMap((result, i) => {
      if (result.status === "fulfilled") return result.value;
      console.warn(`[feed] failed to fetch ${allOuterFeedList[i]}:`, result.reason);
      return [];
    }),
  );
  return cache;
}
