# AaaS Insight Blog · Claude Code Guidance

> This file mirrors `AGENTS.md` — keep them in sync. AaaS-specific guidance is at the top; upstream Cloudflare Workers notes are at the bottom.

## What this project is

A Chinese-language deep-dive content site about **AaaS (Agent-as-a-Service)**, built with **Astro 5 SSR + Cloudflare Workers**. Editorial design follows `DESIGN.md` (Claude.com cream + coral + dark navy, Cormorant Garamond serif + Inter sans).

## Information architecture

- **5 categories** (`src/data/taxonomy.ts` → `CATEGORIES`): `paradigm-shift`, `tech-protocols`, `use-cases`, `business-raas`, `security-governance`. Every post must declare exactly one via frontmatter `category`.
- **3 tag groups** (`TAG_GROUPS`): 技术、商业、行业. Posts may list any number of tag slugs. **Slugs are ASCII**; Chinese labels live in `taxonomy.ts` and are never embedded in URLs.
- **Routes**: `/`, `/blogs`, `/blogs/[...slug]`, `/categories/[slug]`, `/tags/[slug]`, `/about`. Legacy `/blog/*` → `/blogs/:splat` 301 via `public/_redirects`.

## Schema (`src/content.config.ts`)

```ts
schema: z.object({
  title: z.string(),
  description: z.string().max(200),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  heroImage: z.string().optional(),
  category: z.enum([...5 slugs]),  // REQUIRED
  tags: z.array(z.string()).default([]),
  readingTime: z.number().int().positive().optional(),
  draft: z.boolean().default(false),
})
```

## Footguns (read before changing things)

1. **Schema changes invalidate `.astro/` type cache.** Always `rm -rf .astro` after editing `content.config.ts`.
2. **`category` is required.** Posts without a `category` fail the build; backfill in the same commit as any schema change.
3. **`passthroughImageService()` is mandatory** — Workers runtime has no Sharp.
4. **KaTeX CSS is conditional.** `BaseHead.astro` only injects `/katex/katex.min.css` when `withKatex={true}`. Don't load it globally.
5. **Rehype plugin order:** `rehype-slug` → `rehype-autolink-headings` → `rehype-katex` (and `remark-math` must precede `rehype-katex`).
6. **MDX + KaTeX:** in `.mdx`, `{` and `}` inside math must be escaped. See `src/content/blog/mcp-and-a2a-architecture.mdx`.
7. **Tag slug churn is a footgun.** Once `/tags/[slug]` is indexed, renaming 404s. Lock slugs in `TAG_GROUPS`; only edit `zhLabel` freely.
8. **`astro dev` ≠ `wrangler dev`** — `_redirects`, image behavior, routing only behave like prod under `npm run preview`.
9. **No KV/D1 bindings.** Newsletter/whitepaper are front-end stubs; don't wire backends without updating `wrangler.json` and running `npx wrangler types`.

## Featured post selection

`FEATURED_POST_SLUG` in `src/consts.ts`. If unmatched, `getFeaturedPost()` falls back to the latest post + warns. Update the slug, don't add a `featured: true` frontmatter field.

## Adding a new post

1. Pick the category slug from `CATEGORIES`.
2. `src/content/blog/<slug>.md` or `.mdx` (the latter if you need KaTeX / JSX).
3. Set all required frontmatter; `draft: true` to hide.
4. Tags use ASCII slugs from `TAG_GROUPS`.

## Adding a new category

1. Add the slug to `z.enum([...])` in `src/content.config.ts`.
2. Add a matching `Category` entry in `src/data/taxonomy.ts` `CATEGORIES`.
3. `rm -rf .astro && npm run build` to verify.

---

# Cloudflare Workers (upstream guidance)

STOP. Your knowledge of Cloudflare Workers APIs and limits may be outdated. Always retrieve current documentation before any Workers, KV, R2, D1, Durable Objects, Queues, Vectorize, AI, or Agents SDK task.

## Docs

- https://developers.cloudflare.com/workers/
- MCP: `https://docs.mcp.cloudflare.com/mcp`

For all limits and quotas, retrieve from the product's `/platform/limits/` page. eg. `/workers/platform/limits`

## Commands

| Command | Purpose |
|---------|---------|
| `npx wrangler dev` | Local development (Workers runtime) |
| `npm run dev` | Astro dev server (faster iteration; no Workers runtime) |
| `npm run build` | Production build → `dist/_worker.js` + static assets |
| `npm run preview` | Local production preview via Wrangler |
| `npx wrangler deploy` | Deploy to Cloudflare |
| `npx wrangler types` | Regenerate TypeScript types (run after editing `wrangler.json` bindings) |

## Node.js Compatibility

https://developers.cloudflare.com/workers/runtime-apis/nodejs/

## Errors

- **Error 1102** (CPU/Memory exceeded): Retrieve limits from `/workers/platform/limits/`
- **All errors**: https://developers.cloudflare.com/workers/observability/errors/

## Product Docs

Retrieve API references and limits from:
`/kv/` · `/r2/` · `/d1/` · `/durable-objects/` · `/queues/` · `/vectorize/` · `/workers-ai/` · `/agents/`

## Best Practices (conditional)

- Durable Objects: https://developers.cloudflare.com/durable-objects/best-practices/rules-of-durable-objects/
- Workflows: https://developers.cloudflare.com/workflows/build/rules-of-workflows/
