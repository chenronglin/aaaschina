import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const CATEGORY_SLUGS = [
	"paradigm-shift",
	"tech-protocols",
	"use-cases",
	"business-raas",
	"security-governance",
] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

const blog = defineCollection({
	loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
	schema: z.object({
		title: z.string(),
		description: z.string().max(200),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
		category: z.enum(CATEGORY_SLUGS),
		tags: z.array(z.string()).default([]),
		readingTime: z.number().int().positive().optional(),
		draft: z.boolean().default(false),
	}),
});

export const collections = { blog };
