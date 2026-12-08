import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import remarkLinkCard from "remark-link-card-plus";
import remarkLinkCardExtras from "./src/lib/remarkLinkCardExtras";
import rehypeExternalLinks from "./src/lib/rehypeExternalLinks";
import { readdirSync, readFileSync } from "node:fs";
import { MIN_OWN_POSTS_TO_INDEX_TAG } from "./src/config";

// The config runs before the content layer, so astro:content is not available here; dates and
// tags are read straight from each post's frontmatter instead.
const posts = readdirSync("./src/content/posts")
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const frontmatter = readFileSync(`./src/content/posts/${file}`, "utf8").split("---")[1];
    const field = (key: string) => frontmatter.match(new RegExp(`^${key}:\\s*"?([^"\\n]+)`, "m"))?.[1];
    return {
      path: `/posts/${file.replace(/\.md$/, "")}/`,
      lastmod: new Date(field("updatedDate") ?? field("pubDate")!),
      tags: (field("tags") ?? "").split(",").map((tag) => tag.trim()).filter(Boolean),
      draft: field("draft") === "true",
    };
  })
  .filter(({ draft }) => !draft);
const postLastmod = new Map(posts.map(({ path, lastmod }) => [path, lastmod]));
const newestPost = new Date(Math.max(...posts.map(({ lastmod }) => Number(lastmod))));
// Tag pages below the threshold are noindex (see src/pages/tags/[tag].astro), so they are left
// out of the sitemap too: a sitemap should list only pages meant to be indexed.
const ownPostsPerTag = new Map<string, number>();
for (const tag of posts.flatMap(({ tags }) => tags)) ownPostsPerTag.set(tag, (ownPostsPerTag.get(tag) ?? 0) + 1);
const indexedTagPaths = new Set(
  [...ownPostsPerTag].filter(([, count]) => count >= MIN_OWN_POSTS_TO_INDEX_TAG).map(([tag]) => `/tags/${encodeURIComponent(tag)}/`),
);

// https://astro.build/config
export default defineConfig({
  site: "https://blog.komura-c.page",
  trailingSlash: "always",
  build: {
    // The site stylesheet is about 7 KB; inlining it saves a render-blocking request on the first
    // view, which matters more here than caching it across pages.
    inlineStylesheets: "always",
  },
  prefetch: {
    prefetchAll: true,
    // "viewport" would prefetch every card on the top page as it scrolls in, which
    // costs mobile readers data for posts they never open.
    defaultStrategy: "hover",
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        if (pathname === "/search/") return false;
        if (pathname.startsWith("/tags/") && pathname !== "/tags/") return indexedTagPaths.has(pathname);
        return true;
      },
      serialize: (item) => {
        const { pathname } = new URL(item.url);
        const lastmod = pathname === "/" ? newestPost : postLastmod.get(pathname);
        return lastmod ? { ...item, lastmod: lastmod.toISOString() } : item;
      },
    }),
  ],
  markdown: {
    processor: unified({
      // A URL alone on its own line becomes a card with the page's OGP; links written inside
      // a sentence or as [title](url) stay plain links.
      // cache saves the OGP images and favicons into public/ at build time, so readers' browsers
      // fetch them from this site instead of from the linked site and Google's favicon service.
      remarkPlugins: [[remarkLinkCard, { cache: true }], remarkLinkCardExtras],
      rehypePlugins: [rehypeExternalLinks],
    }),
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
    },
  },
});
