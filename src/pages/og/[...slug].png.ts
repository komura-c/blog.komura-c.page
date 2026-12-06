import type { APIRoute, GetStaticPaths } from "astro";
import { BLOG_SITE_DESCRIPTION } from "../../config";
import { renderOgImage } from "../../lib/og";
import { getPublishedPosts } from "../../lib/posts";

export const getStaticPaths = (async () => {
  const posts = await getPublishedPosts();
  return [
    { params: { slug: "index" }, props: { title: BLOG_SITE_DESCRIPTION, label: undefined } },
    { params: { slug: "talks" }, props: { title: "登壇・イベント", label: undefined } },
    ...posts.map((post) => ({
      params: { slug: `posts/${post.id}` },
      props: { title: post.data.title, label: post.data.tags[0] },
    })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgImage(props as { title: string; label?: string });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
