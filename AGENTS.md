# AaaS Insight Blog · Agent Guidance

## What this project is

A Chinese-language deep-dive content site about **AaaS (Agent-as-a-Service)**, built with **Astro 5 SSR + Cloudflare Workers**. Editorial design follows `DESIGN.md` (Claude.com cream + coral + dark navy, Cormorant Garamond serif + Inter sans).

## Information architecture

- **5 categories** (`src/data/taxonomy.ts` → `CATEGORIES`): `paradigm-shift`, `tech-protocols`, `use-cases`, `business-raas`, `security-governance`. Every post must declare exactly one via frontmatter `category`.
- **3 tag groups** (`TAG_GROUPS`): 技术、商业、行业. Posts may list any number of tag slugs. **Slugs are ASCII**; Chinese labels live in `taxonomy.ts` and are never embedded in URLs.
- **Routes**:
  - `/` — home (hero, stats board, featured post, latest 6, newsletter CTA)
  - `/blogs` — full list with `<CategoryTabs>` + `<TagCloud>` sidebar
  - `/categories/[slug]` — per-category list (5 routes from `CATEGORIES`)
  - `/tags/[slug]` — per-tag list (built from `getAllTagsWithCount()`)
  - `/blogs/[...slug]` — post detail with TOC, KaTeX, related posts, prev/next
  - `/about` — mission / persona / contact / services / whitepaper widget
  - Legacy `/blog/*` → `/blogs/:splat` 301 via `public/_redirects`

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

1. **Schema changes invalidate `.astro/` type cache.** Always `rm -rf .astro` after editing `content.config.ts`, otherwise builds will surface stale type errors that look like real bugs.
2. **`category` is required.** Adding a post without a `category` field will fail the build. Backfill old posts in the same commit as any schema change.
3. **`passthroughImageService()` is mandatory.** The Workers runtime has no Sharp; `astro.config.mjs` must keep `image.service` set to `passthroughImageService()`. Pre-size hero images in source.
4. **KaTeX CSS is conditional.** `BaseHead.astro` only injects `/katex/katex.min.css` when `withKatex={true}` is passed (post detail page only). Don't load it globally — it's ~25KB per page.
5. **Rehype plugin order matters.** In `astro.config.mjs`: `rehype-slug` MUST run before `rehype-autolink-headings`, and `rehype-katex` MUST run after `remark-math`.
6. **MDX + KaTeX:** in `.mdx` files, `{` and `}` inside math must be escaped; use `$inline$` and `$$display$$`. See `src/content/blog/mcp-and-a2a-architecture.mdx` for a working example.
7. **Tag slug churn is a footgun.** Once `/tags/[slug]` is indexed, renaming a slug 404s. Lock slugs in `TAG_GROUPS` early; only edit the `zhLabel` field freely.
8. **`astro dev` ≠ `wrangler dev`.** `_redirects`, image behavior, and routing under the Workers runtime only behave identically under `npm run preview` (which uses Wrangler). Use `astro dev` for style iteration but always smoke-test under `preview` before pushing.
9. **No KV/D1 bindings are configured.** The newsletter and whitepaper forms are front-end stubs (console.log + toast). Don't add backend wiring without first updating `wrangler.json` and running `npx wrangler types`.

## Featured post selection

The home page hero pulls from `FEATURED_POST_SLUG` in `src/consts.ts`. If the slug doesn't match any published post, `getFeaturedPost()` falls back to the most recent post and logs a warning. Update the slug, don't add a `featured: true` frontmatter field.

## Adding a new post

1. Pick the category slug from `CATEGORIES`.
2. Create `src/content/blog/<your-slug>.md` (or `.mdx` if you need KaTeX / JSX).
3. Set all required frontmatter (especially `category`).
4. If the post is a draft, set `draft: true` — it won't appear in lists or RSS.
5. Tags use ASCII slugs from `TAG_GROUPS`; the UI auto-resolves the Chinese label.

## Adding a new category

1. Add the slug to the `z.enum([...])` list in `src/content.config.ts`.
2. Add a matching `Category` entry in `src/data/taxonomy.ts` `CATEGORIES`.
3. `rm -rf .astro && npm run build` to verify.
4. The `/categories/[slug]` route picks up the new entry automatically via `getStaticPaths`.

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
