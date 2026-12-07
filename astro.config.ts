import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import rehypeExternalLinks from "./src/lib/rehypeExternalLinks";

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
      filter: (page) => !page.includes("/search/"),
    }),
  ],
  markdown: {
    processor: unified({ rehypePlugins: [rehypeExternalLinks] }),
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
    },
  },
});
