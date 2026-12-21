import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faqSchema = z.object({
  q: z.string().min(1),
  a: z.string().min(1),
});

const essays = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/essays' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    topic: z.enum(['person', 'trend', 'relation', 'achievement', 'media', 'recovery']),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    readingMinutes: z.number().int().positive(),
    summaryLines: z.array(z.string().min(1)).default([]),
    takeaways: z.array(z.string().min(1)).default([]),
    faqs: z.array(faqSchema).default([]),
    ogImage: z.string().min(1).optional(),
    postId: z.string().min(1).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { essays };
