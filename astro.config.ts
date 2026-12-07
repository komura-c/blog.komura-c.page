import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import rehypeExternalLinks from "./src/lib/rehypeExternalLinks";

// https://astro.build/config
export default defineConfig({
  site: "https://blog.komura-c.page",
  trailingSlash: "always",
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
    // Sätteri turned "--" into an en dash; "oldschool" keeps that instead of an em dash.
    processor: unified({ rehypePlugins: [rehypeExternalLinks], smartypants: { dashes: "oldschool" } }),
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
    },
  },
});
