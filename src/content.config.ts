import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Guides are the editorial layer: informational content that can rank before
 * there is inventory in an area. Location hire pages come later, at launch.
 *
 * `faqs` lives in frontmatter so the visible FAQ and the FAQPage JSON-LD are
 * rendered from the same array. They cannot fall out of sync.
 */
const guides = defineCollection({
  loader: glob({ base: './src/content/guides', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().max(160),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),

    // E-E-A-T signals
    author: z.string().default('Paddlme'),
    authorNote: z.string().optional(),

    ogImage: z.string().default('/og-image.jpg'),
    intent: z.enum(['informational', 'commercial', 'transactional']).default('informational'),

    // Kept for internal planning and to keep each page focused on one topic
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()).default([]),

    /** Rendered into both the page and FAQPage structured data. */
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),

    /** Drafts appear in dev but are excluded from production builds. */
    draft: z.boolean().default(true),
  }),
});

export const collections = { guides };
