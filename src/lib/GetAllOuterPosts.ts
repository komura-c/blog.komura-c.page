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
// Getting nothing at all, though, means the network or every feed is broken; deploying
// a top page with no external posts would go unnoticed, so that still fails the build.
export function getAllOuterPosts(): Promise<Article[]> {
  cache ??= Promise.allSettled(allOuterFeedList.map(blogFetcher)).then((results) => {
    const posts = results.flatMap((result, i) => {
      if (result.status === "fulfilled") return result.value;
      console.warn(`[feed] failed to fetch ${allOuterFeedList[i]}:`, result.reason);
      return [];
    });
    if (posts.length === 0) {
      throw new Error("[feed] no external posts could be fetched from any feed");
    }
    return posts;
  });
  return cache;
}
