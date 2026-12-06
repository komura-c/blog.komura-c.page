# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

This is an Astro-based blog site. Use pnpm as the package manager.

- `pnpm dev` - Start development server
- `pnpm build` - Build for production (runs `astro build`, then `pagefind --site dist` to build the search index)
- `pnpm check` - Type-check with `astro check`
- `pnpm preview` - Preview production build

## Architecture Overview

This is a personal blog that aggregates content from multiple sources:

### Content Sources
- **Internal posts**: Markdown files in `src/content/posts/`, loaded by the `glob()` loader defined in `src/content.config.ts` (Content Layer API). `tags` is a comma-separated string in frontmatter that the schema splits into an array
- **External feeds**: RSS feeds from Hatena Blog, Voicy, Zenn, and Qiita fetched at build time

### Key Components
- **BlogFetcher.ts**: RSS parser that fetches external articles with hostname-specific filtering
- **GetAllOuterPosts.ts**: Manages external feed aggregation with caching and promise coordination
- **posts.ts**: `getPublishedPosts()` (drafts excluded, newest first), tag aggregation, and reading-time estimate
- **Article type**: Unified interface for both internal and external posts with `isMySite` flag and a `source` key (`blog` / `zenn` / `qiita` / `hatena`)
- **og.ts / `src/pages/og/[...slug].png.ts`**: Build-time OG images rendered with Satori + resvg using the Noto Sans JP "japanese" subset from `@fontsource/noto-sans-jp`
- **Search**: `/search/` loads the Pagefind UI from `/pagefind/` at runtime; only elements marked `data-pagefind-body` (post bodies) are indexed, so search does not work under `pnpm dev`

### Content Flow
1. Index page combines internal posts (from content collections) and external posts (from RSS feeds)
2. All posts are sorted by publication date in descending order
3. External posts display with platform-specific icons (Zenn, Qiita, Hatena) and can be filtered by source with CSS `:has()` (no JS)
4. Navigation uses `<ClientRouter />`; client scripts must initialise on `astro:page-load`, and the theme class is re-applied on `astro:after-swap`
5. Tag pages live under `/tags/`

### Styling
- Uses SCSS with mixins in `src/styles/_mixins.scss`
- Design tokens and base styles in `src/styles/global.scss`; Markdown body styles scoped under `.prose` in `src/styles/prose.scss`
- Light/dark theming via CSS custom properties toggled by `html.dark`; Shiki renders dual themes and switches with the same class
- Responsive grid layout with hover animations
- Avoid CSS that is GPU-heavy or renders differently across browsers (e.g. `backdrop-filter`). Progressive enhancement behind `@supports` that is simply hidden when unsupported, like the reading progress bar, is fine. `backdrop-filter` on every post card made cards on the top page render blank while scrolling

The site is deployed at `https://blog.komura-c.page` with sitemap generation enabled.