import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE_TITLE, SITE_DESCRIPTION } from "../consts";
import { CATEGORIES } from "../data/taxonomy";

const CATEGORY_LABELS = new Map(CATEGORIES.map((c) => [c.slug, c.zhLabel]));

export async function GET(context) {
	const posts = (await getCollection("blog", ({ data }) => data.draft !== true)).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
	);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			title: post.data.title,
			pubDate: post.data.pubDate,
			description: post.data.description,
			link: `/blogs/${post.id}/`,
			categories: [
				CATEGORY_LABELS.get(post.data.category) ?? post.data.category,
				...post.data.tags,
			],
		})),
	});
}
