import type { CollectionEntry } from "astro:content";
import { getCollection } from "astro:content";
import type { CategorySlug } from "../content.config";

export type Post = CollectionEntry<"blog">;

export interface Category {
	slug: CategorySlug;
	zhLabel: string;
	shortLabel: string;
	description: string;
	accent: "coral" | "teal" | "amber" | "ink" | "sand";
}

export const CATEGORIES: readonly Category[] = [
	{
		slug: "paradigm-shift",
		zhLabel: "行业前沿与代际变革",
		shortLabel: "行业前沿",
		description: "宏观趋势、技术史演进、巨头战略与范式跃迁。",
		accent: "coral",
	},
	{
		slug: "tech-protocols",
		zhLabel: "技术架构与协议底座",
		shortLabel: "技术架构",
		description: "AaaS 四层一体架构、MCP/A2A 协议、推理大脑与流程编排。",
		accent: "ink",
	},
	{
		slug: "use-cases",
		zhLabel: "落地场景与数字员工",
		shortLabel: "落地场景",
		description: "客服、内容生成、自动化流程的实战案例与 ROI 分析。",
		accent: "teal",
	},
	{
		slug: "business-raas",
		zhLabel: "商业模式与 RaaS 增长",
		shortLabel: "商业增长",
		description: "结果即服务、按价值计费、SaaS 转型与定价博弈。",
		accent: "amber",
	},
	{
		slug: "security-governance",
		zhLabel: "安全合规与可信治理",
		shortLabel: "安全治理",
		description: "智能体威胁、Shadow AI 治理、OWASP 安全倡议与零信任。",
		accent: "sand",
	},
] as const;

export interface TagDef {
	slug: string;
	zhLabel: string;
}

export interface TagGroup {
	slug: string;
	zhLabel: string;
	tags: readonly TagDef[];
}

export const TAG_GROUPS: readonly TagGroup[] = [
	{
		slug: "tech",
		zhLabel: "技术与架构",
		tags: [
			{ slug: "multi-agent", zhLabel: "多智能体协同" },
			{ slug: "mcp-protocol", zhLabel: "MCP协议" },
			{ slug: "apaas", zhLabel: "APaaS" },
			{ slug: "memory", zhLabel: "短期与长期记忆" },
			{ slug: "sandbox", zhLabel: "容器沙箱隔离" },
			{ slug: "edge-cloud", zhLabel: "端边云融合" },
		],
	},
	{
		slug: "business",
		zhLabel: "商业与产品",
		tags: [
			{ slug: "outcome-pricing", zhLabel: "按结果付费" },
			{ slug: "raas", zhLabel: "RaaS" },
			{ slug: "digital-employee", zhLabel: "数字员工" },
			{ slug: "saas-transition", zhLabel: "SaaS转型" },
			{ slug: "seat-license-end", zhLabel: "席位制终结" },
			{ slug: "value-sharing", zhLabel: "价值分享计费" },
		],
	},
	{
		slug: "industry",
		zhLabel: "垂直行业",
		tags: [
			{ slug: "customer-service", zhLabel: "智能客服" },
			{ slug: "marketing-automation", zhLabel: "营销自动化" },
			{ slug: "supply-chain-finance", zhLabel: "供应链金融" },
			{ slug: "industrial-mfg", zhLabel: "工业制造" },
			{ slug: "materials-informatics", zhLabel: "材料信息学" },
			{ slug: "healthcare-hipaa", zhLabel: "医疗HIPAA合规" },
		],
	},
] as const;

const TAG_INDEX: ReadonlyMap<string, TagDef> = new Map(
	TAG_GROUPS.flatMap((g) => g.tags.map((t) => [t.slug, t] as const))
);

const CATEGORY_INDEX: ReadonlyMap<CategorySlug, Category> = new Map(
	CATEGORIES.map((c) => [c.slug, c] as const)
);

export function getCategoryBySlug(slug: string): Category | undefined {
	return CATEGORY_INDEX.get(slug as CategorySlug);
}

export function getTagBySlug(slug: string): TagDef | undefined {
	return TAG_INDEX.get(slug);
}

export function getTagLabel(slug: string): string {
	return TAG_INDEX.get(slug)?.zhLabel ?? slug;
}

async function loadPublishedPosts(): Promise<Post[]> {
	const all = await getCollection("blog", ({ data }) => data.draft !== true);
	return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getAllPosts(): Promise<Post[]> {
	return loadPublishedPosts();
}

export async function getPostsByCategory(slug: CategorySlug): Promise<Post[]> {
	const all = await loadPublishedPosts();
	return all.filter((p) => p.data.category === slug);
}

export async function getPostsByTag(tagSlug: string): Promise<Post[]> {
	const all = await loadPublishedPosts();
	return all.filter((p) => p.data.tags.includes(tagSlug));
}

export interface TagCount {
	slug: string;
	zhLabel: string;
	count: number;
}

export async function getAllTagsWithCount(): Promise<TagCount[]> {
	const all = await loadPublishedPosts();
	const counts = new Map<string, number>();
	for (const post of all) {
		for (const tag of post.data.tags) {
			counts.set(tag, (counts.get(tag) ?? 0) + 1);
		}
	}
	return Array.from(counts.entries())
		.map(([slug, count]) => ({ slug, zhLabel: getTagLabel(slug), count }))
		.sort((a, b) => b.count - a.count || a.slug.localeCompare(b.slug));
}

export async function getRelatedPosts(post: Post, n = 3): Promise<Post[]> {
	const all = await loadPublishedPosts();
	const scored = all
		.filter((p) => p.id !== post.id)
		.map((p) => {
			let score = 0;
			if (p.data.category === post.data.category) score += 2;
			const sharedTags = p.data.tags.filter((t) => post.data.tags.includes(t)).length;
			score += sharedTags;
			return { post: p, score };
		})
		.filter((entry) => entry.score > 0)
		.sort((a, b) => {
			if (b.score !== a.score) return b.score - a.score;
			return b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf();
		});
	return scored.slice(0, n).map((entry) => entry.post);
}

export interface AdjacentPosts {
	prev?: Post;
	next?: Post;
}

export async function getAdjacentPosts(post: Post): Promise<AdjacentPosts> {
	const all = await loadPublishedPosts();
	const idx = all.findIndex((p) => p.id === post.id);
	if (idx === -1) return {};
	// `all` is newest-first; "上一篇" = older = next index, "下一篇" = newer = previous index.
	return {
		prev: all[idx + 1],
		next: all[idx - 1],
	};
}

const CHINESE_CHAR_RE = /[一-龥]/g;
const WORD_RE = /[A-Za-z0-9]+/g;

export function getReadingTime(body: string | undefined, override?: number): number {
	if (override && override > 0) return override;
	if (!body) return 1;
	const cn = (body.match(CHINESE_CHAR_RE) ?? []).length;
	const en = (body.match(WORD_RE) ?? []).length;
	const minutes = cn / 500 + en / 200;
	return Math.max(1, Math.round(minutes));
}

export async function getFeaturedPost(featuredSlug?: string): Promise<Post | undefined> {
	const all = await loadPublishedPosts();
	if (featuredSlug) {
		const hit = all.find((p) => p.id === featuredSlug);
		if (hit) return hit;
		// eslint-disable-next-line no-console
		console.warn(`[taxonomy] FEATURED_POST_SLUG="${featuredSlug}" not found; falling back to latest post.`);
	}
	return all[0];
}
