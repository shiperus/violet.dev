import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/projects' }),
  schema: z.object({
    title:      z.string(),
    category:   z.enum(['android', 'ai', 'game', 'tools']),
    summary:    z.string(),
    stack:      z.array(z.string()).default([]),
    cover:      z.string().nullish(),
    coverAlt:   z.string().default(''),
    status:     z.string().default(''),
    github:     z.string().url().nullish(),
    demo:       z.string().url().nullish(),
    agentBuilt: z.boolean().default(false),
    featured:   z.boolean().default(true),
    intro:      z.string().default(''),
    year:       z.string().default(''),
    facts:      z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    screenshots: z.array(z.object({ image: z.string().nullish(), caption: z.string().default('') })).default([]),
    draft:      z.boolean().default(false),
    order:      z.number().default(10),
  }),
});

export const collections = { projects };