import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Kept as a comma-separated string in frontmatter so existing posts need no rewrite.
    tags: z
      .string()
      .transform((value) =>
        value
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      ),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    createdDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
