import { getCollection, type CollectionEntry } from "astro:content";
import type { Article } from "../types/Article";
import { getAllOuterPosts } from "./GetAllOuterPosts";
import { externalPostTags } from "../data/externalPostTags";

export type Post = CollectionEntry<"posts">;

export function toArticle({ id, data }: Post): Article {
  return {
    id,
    title: data.title,
    url: `/posts/${id}/`,
    pubDate: data.pubDate,
    isMySite: true,
    source: "blog",
    description: data.description,
    tags: data.tags,
  };
}

export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection("posts", ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** This blog's posts and the external feeds together, newest first: the order of the top page. */
export async function getAllArticles(): Promise<Article[]> {
  const [posts, outerPosts] = await Promise.all([getPublishedPosts(), getAllOuterPosts()]);
  const outerUrls = new Set(outerPosts.map((post) => post.url));
  for (const url of Object.keys(externalPostTags)) {
    if (!outerUrls.has(url)) console.warn(`[tags] ${url} in src/data/externalPostTags.ts is not in any feed`);
  }
  const tagged = outerPosts.map((post) => ({ ...post, tags: withVoicyTag(post.url, externalPostTags[post.url]) }));
  return [...posts.map(toArticle), ...tagged].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
}

// Posts on Voicy's company blogs are tagged by where they live, so new ones need no entry in
// externalPostTags to be found under the tag.
const voicyPublications = ["https://tech-blog.voicy.jp/", "https://zenn.dev/voicy/"];

function withVoicyTag(url: string, tags: string[] = []): string[] {
  const isVoicy = voicyPublications.some((prefix) => url.startsWith(prefix));
  return isVoicy && !tags.includes("Voicy") ? [...tags, "Voicy"] : tags;
}

export function getAllTags(articles: Article[]): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const article of articles) {
    for (const tag of article.tags ?? []) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "ja"));
}

/** Other articles sharing the most tags with `article`, newest first among ties. */
export function getRelatedArticles(articles: Article[], article: Article, limit = 3): Article[] {
  const tags = new Set(article.tags ?? []);
  return articles
    .filter((other) => other.url !== article.url)
    .map((other) => ({ other, shared: (other.tags ?? []).filter((tag) => tags.has(tag)).length }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared || b.other.pubDate.valueOf() - a.other.pubDate.valueOf())
    .slice(0, limit)
    .map(({ other }) => other);
}

// Japanese prose has no word boundaries, so count characters instead of words.
const CHARS_PER_MINUTE = 500;

export function readingMinutes(body = ""): number {
  const text = body
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~\-|]/g, "")
    .replace(/\s+/g, "");
  return Math.max(1, Math.round(text.length / CHARS_PER_MINUTE));
}
