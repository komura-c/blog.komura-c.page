import type { APIContext } from "astro";
import { AUTHOR_NAME, BLOG_SITE_DESCRIPTION, BLOG_SITE_TITLE } from "../config";
import { getAllOuterPosts } from "../lib/GetAllOuterPosts";
import { getPublishedPosts } from "../lib/posts";

// https://llmstxt.org/: a Markdown index of the site for language models and agents.
export async function GET(context: APIContext) {
  const site = context.site!;
  const [posts, outerPosts] = await Promise.all([getPublishedPosts(), getAllOuterPosts()]);
  const link = (title: string, url: string, note?: string) =>
    `- [${title.replace(/[[\]]/g, "\\$&")}](${new URL(url, site)})${note ? `: ${note}` : ""}`;

  const body = [
    `# ${BLOG_SITE_TITLE}`,
    "",
    `> ${BLOG_SITE_DESCRIPTION}。${AUTHOR_NAME} が Web フロントエンド（主に Angular）や開発の記録を書いています。`,
    "",
    "記事は日本語です。このサイトの記事のほか、Zenn・Qiita・Hatena Blog に書いた記事もトップページにまとめています。",
    "",
    "## このサイトの記事",
    "",
    // Many older posts reuse the title as the description, which would just repeat it.
    ...posts.map(({ id, data }) =>
      link(data.title, `/posts/${id}/`, data.description !== data.title ? data.description : undefined),
    ),
    "",
    "## ページ",
    "",
    link("記事一覧", "/", "このサイトと外部サイトの記事を新しい順に並べたトップページ"),
    link("タグ一覧", "/tags/"),
    link("登壇・イベント", "/talks/", "登壇資料と主催・運営しているイベント"),
    link("RSS フィード", "/rss.xml"),
    "",
    "## Optional",
    "",
    ...outerPosts
      .sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf())
      .map((post) => link(post.title, post.url)),
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
