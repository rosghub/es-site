import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

export const collections = {
  help: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./docs" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      draft: z.boolean().optional(),
    }),
  }),
};
