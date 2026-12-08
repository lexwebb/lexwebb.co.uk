import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { WRITING_TAGS } from './data/writing-tags';

const writingTag = z.enum(WRITING_TAGS);

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    repo: z.string().optional(),
    tags: z.array(writingTag).max(2).default([]),
    featured: z.boolean().default(false),
    commits: z
      .array(
        z.object({
          sha: z.string(),
          message: z.string(),
          url: z.string().url().optional(),
        }),
      )
      .default([]),
    work: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    name: z.string(),
    summary: z.string(),
    tag: z.string(),
    repo: z.string().optional(),
    externalHref: z.string().url().optional(),
    externalLabel: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { writing, projects };
