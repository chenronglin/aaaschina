// @ts-check
import { defineConfig, passthroughImageService } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";

import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

// https://astro.build/config
export default defineConfig({
	// TODO: replace with the real production domain before launch.
	site: "https://aaas-insight.example.com",
	integrations: [mdx(), sitemap()],
	adapter: cloudflare({
		platformProxy: {
			enabled: true,
		},
	}),
	// Sharp is unavailable in the Workers runtime — fall back to no-op image service.
	image: {
		service: passthroughImageService(),
	},
	markdown: {
		remarkPlugins: [remarkMath],
		rehypePlugins: [
			rehypeSlug,
			[
				rehypeAutolinkHeadings,
				{
					behavior: "append",
					properties: { className: ["heading-anchor"], ariaLabel: "锚点链接" },
					content: { type: "text", value: "#" },
				},
			],
			rehypeKatex,
		],
		shikiConfig: {
			theme: "github-light",
		},
	},
});
