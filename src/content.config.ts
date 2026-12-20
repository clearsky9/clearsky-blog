import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z
    .object({
      title: z.string().trim().min(1, 'title 不能为空'),
      description: z.string().trim().min(1, 'description 不能写成空字符串').optional(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      draft: z.boolean().default(false),
      categories: z
        .array(z.string().trim().min(1, '分类不能为空'))
        .min(1, '至少填写一个分类')
        .transform((values) => [...new Set(values)]),
    })
    .strict(),
});

export const collections = { posts };
