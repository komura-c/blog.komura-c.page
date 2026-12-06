import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { BLOG_SITE_TITLE, BLOG_SITE_DESCRIPTION } from "../config";
import { getPublishedPosts } from "../lib/posts";

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: BLOG_SITE_TITLE,
    description: BLOG_SITE_DESCRIPTION,
    site: context.site!,
    customData: "<language>ja</language>",
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      categories: post.data.tags,
      link: `/posts/${post.id}/`,
    })),
  });
}
