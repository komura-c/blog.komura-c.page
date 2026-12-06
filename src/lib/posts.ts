import { getCollection, type CollectionEntry } from "astro:content";
import type { Article } from "../types/Article";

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

export function getAllTags(posts: Post[]): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "ja"));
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
