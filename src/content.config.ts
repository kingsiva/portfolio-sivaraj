import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    year: z.string(),
    role: z.string(),
    tags: z.array(z.string()),
    summary: z.string(),
    image: z.string(),
    accent: z.string(),
    github: z.string().url().optional(),
    demo: z.string().url().optional(),
  })
});

export const collections = { projects };
