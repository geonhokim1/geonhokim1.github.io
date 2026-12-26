import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// News: one Markdown file per item in src/content/news/.
// Body = the news text (Markdown, links allowed).
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    date: z.coerce.date(),            // e.g. 2025-12-01 → shown as Dec. 2025
    draft: z.boolean().default(false) // true → hidden from the site
  }),
});

// Projects: one Markdown file per project in src/content/projects/.
// Body = the description.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    affiliation: z.string(),          // e.g. "UIRP, UNIST"
    period: z.string(),               // shown as-is, e.g. "Mar. 2025 to Sep. 2025"
    start: z.coerce.date(),           // used for sorting (newest first)
    context: z.string().optional(),   // e.g. funding program or collaborators
    awards: z.string().optional(),
    links: z
      .array(z.object({ label: z.string(), href: z.string().url() }))
      .default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news, projects };
