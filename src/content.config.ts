import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
  // Archived version sidebars written by starlight-versions, with the plugin's schema. Its loader
  // export would pull the plugin's TypeScript sources into the strict typecheck.
  versions: defineCollection({
    loader: glob({ base: 'src/content/versions', pattern: '**/[^_]*.{json,yml,yaml}' }),
    schema: z.object({
      sidebar: z.array(z.unknown()).optional(),
      excluded: z.array(z.string()).default([]),
    }),
  }),
};
