// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.
import { CONNPASS_URL, SPEAKERDECK_URL } from "./data/talks";

export const BLOG_SITE_TITLE = "blog.komura-c.page";
// Added to the top page's <title>; the domain alone says nothing about the site in search results.
export const BLOG_SITE_TAGLINE = "komura-cの技術ブログ";
export const BLOG_SITE_DESCRIPTION =
  "komura-cの技術ブログ。Angular・Firebase・Astroでの開発記録やAIを使った開発の話と、Zenn・Qiita・Voicy Tech Blogなどに書いた記事をまとめています。";
// A tag page that lists fewer of this blog's own posts is mostly links to other sites or a copy
// of one post's card, so it is kept out of search results to avoid thin pages.
export const MIN_OWN_POSTS_TO_INDEX_TAG = 2;
export const AUTHOR_NAME = "komura-c";
export const AUTHOR_URL = "https://github.com/komura-c";
// The author's own profile site, the page that says who they are; the byline and the structured
// data's Person point here rather than at GitHub.
export const AUTHOR_HOMEPAGE = "https://komura-c.page/";
export const AUTHOR_JOB_TITLE = "Software Engineer";
// As listed under Interests on AUTHOR_HOMEPAGE.
export const AUTHOR_KNOWS_ABOUT = ["Web Frontend", "音楽", "音声"];
// The author's other profiles, given to search engines as sameAs so they are known to be one person.
export const AUTHOR_SAME_AS = [
  AUTHOR_URL,
  "https://twitter.com/komura_c",
  "https://zenn.dev/komura_c",
  "https://qiita.com/komura_c",
  "https://komura-c.hatenablog.com/",
  SPEAKERDECK_URL,
  CONNPASS_URL,
  "https://soundcloud.com/komura_c",
];
