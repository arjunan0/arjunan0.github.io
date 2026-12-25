import { defineCollection, z } from "astro:content";

const blog = defineCollection({
	// 'content' means these are markdown/mdx files (not JSON/YAML data)
	type: "content",
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
	}),
});

export const collections = { blog };
