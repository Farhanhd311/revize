import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// { id, en } pair: the Work section also renders on the English home page.
const l = z.object({ id: z.string(), en: z.string() });

// Frontmatter follows PRD 6.3. `cover` is a full-page screenshot (1440px wide): the browser frame scrolls through it.
const portfolio = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/portfolio" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string().optional(), // empty for concept projects
      concept: z.boolean(),
      category: l,
      year: z.number(),
      order: z.number(), // lower comes first
      cover: image(),
      coverAlt: l,
      url: z.string().url().optional(),
      featured: z.boolean().default(false),
      summary: l,
      highlights: z.array(l),
      // Case study lives in frontmatter (not the Markdown body) so it can be bilingual.
      need: z.array(l), // paragraphs: "Kebutuhan"
      built: z.array(l), // bullets: "Yang kami buat"
    }),
});

export const collections = { portfolio };
