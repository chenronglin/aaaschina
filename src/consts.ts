// Site-wide constants. Edit here to change branding, copy, and global config.

export const SITE_TITLE = "AaaS Insight";
export const SITE_DESCRIPTION =
	"软件正在隐退，数字劳动力时代已来。专注 AaaS（智能体即服务）的技术、商业与安全洞察。";
// TODO: replace with the real production domain when ready.
export const SITE_URL = "https://aaas-insight.example.com";

export const NAV_LINKS = [
	{ href: "/", label: "首页" },
	{ href: "/blogs", label: "行业博客" },
	{ href: "/about", label: "关于我们" },
] as const;

// Pinned hero card on the home page. Falls back to the most recent post if the slug isn't found.
export const FEATURED_POST_SLUG = "from-saas-to-aaas";

export const BUSINESS_EMAIL = "hello@aaas-insight.example.com";
export const WECHAT_QR_PATH = "/wechat-qr-placeholder.svg";
export const ICP_PLACEHOLDER = "ICP备案号待补充";

export interface StatTile {
	value: string;
	label: string;
	source: string;
	sourceUrl?: string;
}

export const STATS_BOARD: readonly StatTile[] = [
	{
		value: "$471B",
		label: "2030 年 AaaS 全球市场规模预测",
		source: "Grand View Research, 2026",
	},
	{
		value: "40%",
		label: "2026 年具备原生智能体能力的企业软件占比",
		source: "Gartner Predicts, 2026",
	},
	{
		value: "$0.99",
		label: "Intercom Fin AI 单次成功解决付费基准",
		source: "Intercom 公开定价页",
	},
	{
		value: "5 年",
		label: "MaaS → AaaS 范式跃迁的全链条重写周期",
		source: "AaaS Insight 行业观察",
	},
] as const;

export interface FriendLink {
	href: string;
	label: string;
}

export const FRIEND_LINKS: readonly FriendLink[] = [
	{ href: "https://owasp.org/www-project-agentic-security-initiative/", label: "OWASP 智能体安全倡议" },
	{ href: "https://www.langchain.com/", label: "LangChain" },
	{ href: "https://modelcontextprotocol.io/", label: "Model Context Protocol" },
	{ href: "https://www.anthropic.com/", label: "Anthropic" },
] as const;

export interface ServiceTile {
	title: string;
	description: string;
}

export const SERVICE_TILES: readonly ServiceTile[] = [
	{
		title: "企业 AaaS 选型咨询",
		description: "面向 CIO / CTO 的智能体平台选型、PoC 设计与商业化路径评估。",
	},
	{
		title: "厂商产品深度测评",
		description: "为 AI / Agent 厂商撰写客观技术评测、白皮书与公关稿件。",
	},
	{
		title: "闭门研讨会邀约",
		description: "组织 AaaS 行业从业者闭门会，主题涵盖技术、定价与合规。",
	},
] as const;

export const WHITEPAPER = {
	title: "《2026 企业级 AaaS 落地与定价白皮书》",
	subtitle: "从 SaaS 席位制走向结果即服务，CIO 必读的 60 页深度指南",
	fileName: "aaas-whitepaper-2026.pdf",
} as const;

export const NEWSLETTER = {
	title: "订阅 AaaS Insight 行业早报",
	subtitle: "每周一封，覆盖范式、协议、定价与安全治理的高密度信息。",
} as const;
