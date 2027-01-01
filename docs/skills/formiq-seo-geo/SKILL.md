---
name: formiq-seo-geo
description: Use when working on search visibility for FormiqStudio (formiqstudio.in) — SEO audits, GEO/AI-search readiness (ChatGPT, Perplexity, Gemini, Google AI Overviews), keyword and market research, content briefs, human-first blog and landing page writing, metadata, JSON-LD schema, internal linking, sitemaps, llms.txt, IndexNow and Google Search Console verification. Covers the Europe-first strategy plus US, UAE, India and Australia.
---

# FormiqStudio SEO + GEO playbook

This skill turns an SEO/GEO request into shipped, verified work on
`https://www.formiqstudio.in` (repo `AGENCY_FORMIQ`, Next.js 15 App Router on Vercel).
It pairs the `formiq-seo` MCP tools (remote), `formiq-seo-local` (stdio) and the
OpenCode `search-console` MCP with the code conventions in this repo.

## Non-negotiables

- **Europe first.** The primary commercial market is Europe + the UK. US, UAE, India and Australia are additional markets (20 countries in `lib/seo-mcp/countries.ts`, defaults in `SEO_TARGET_COUNTRIES`: `GB,IE,DE,NL,FR,SE,US,AE,IN,AU`).
- **Two audiences at once:** classic Google/Bing rankings and AI answer engines (ChatGPT, Perplexity, Gemini, Claude, Google AI Overviews, Copilot). Every page must be readable by a crawler, extractable by an LLM and useful to a human.
- **Never reveal secret values.** Report env var names only (`SEO_MCP_TOKEN`, `GROQ_API_KEY`, `NEXT_PUBLIC_SUPABASE_*`, etc.).
- **Git:** `main` is protected — signed commits only, always through a pull request (`git -c commit.gpgsign=true commit`, push via SSH, PR link `https://github.com/IAmShivay/AGENCY_FORMIQ/pull/new/<branch>`).
- **No invented proof.** Only use facts already in the repo/DB (pricing from `lib/pricing.ts`, team from `components/Team.tsx`, work from `lib/work.ts`, case study results from Supabase). If a number is not known, say so or omit it.
- **Don't break the design.** New content uses the studio tokens/components (`components/studio/ui.ts`, `PageHeader`, `PageSeoContent`, `PageCTA`) — no raw ad-hoc styling.

## Tools

| Need | Tool |
| --- | --- |
| Whole-site on-page audit (up to 40 pages) | `formiq-seo.crawl_site_audit({ maxPages: 40, includeDetails: true })` |
| GEO / AI-search + Europe readiness score | `formiq-seo.geo_audit({ samplePages: 8 })` |
| Keywords by market (Google autocomplete + patterns) | `formiq-seo.europe_keyword_ideas({ seeds, countries, maxKeywords: 300 })` |
| Content brief (uses Groq `openai/gpt-oss-120b`, deterministic fallback) | `formiq-seo.europe_content_brief(...)` |
| llms.txt draft | `formiq-seo.draft_llms_txt({ focus: "europe" })` (never writes on Vercel) |
| JSON-LD block | `formiq-seo.generate_jsonld(...)` |
| IndexNow push | `formiq-seo.indexnow_submit(...)` after deploy |
| Single page check | `formiq-seo.seo_audit_page({ url })` |
| Sitemap submit / status / URL inspection / performance | `search-console` MCP (`submit_sitemap`, `list_sitemaps`, `inspect_url`, `search_analytics`, …) |
| Local refresh of baseline report | `npm run seo:report` → `docs/seo-mcp-baseline-report.md` |
| Local llms.txt refresh | `npm run seo:llms` (writes `public/llms.txt`; curate by hand afterwards) |

Search Console data pulls are quota-limited on the free plan (20 pulls per month).
Batch dimensions in one `search_analytics` call and prefer `list_sitemaps` over many
individual `inspect_url` calls.

## Score thresholds the audit tools enforce

Use these as the writing brief — they are exactly what `lib/seo-mcp/seo-audit.ts` and
`geo-audit.ts` check.

| Check | Target |
| --- | --- |
| `<title>` | **30–60 characters** (includes the ` \| FormiqStudio` suffix unless the title is absolute) |
| Meta description | **120–160 characters**, unique, with offer + audience + reason to click |
| H1 | exactly **one**, plain-language, matches search intent |
| Heading order | **H1 → H2 → H3**, never skip a level (no H1 → H3) |
| Word count | **300+ minimum, 600+ ideal** for every indexable page (body text incl. nav) |
| H2 outline | **3+ descriptive H2s** per page; at least 2 pages on the site with **2+ question-style H2s** |
| FAQ | Genuine Q&A block + **FAQPage JSON-LD** on service, landing and article pages |
| Lists / tables | Bullets or a comparison/pricing table on most pages (LLMs extract these) |
| Canonical | self-referencing absolute URL (`buildPageMetadata`) |
| JSON-LD | valid `Organization`/`Service`/`FAQPage`/`BreadcrumbList`/`BlogPosting`, server-rendered in plain `<script type="application/ld+json">` |
| Internal links | 5+ relevant internal links with descriptive anchors |
| Images | every meaningful image has descriptive alt text |
| hreflang | homepage carries `en`, `en-GB`, `en-IE`, `en-US`, `en-AE`, `en-IN`, `en-AU`, `x-default` |
| Europe landing pages | **2+** dedicated market pages in the sitemap whose path contains a Europe token (`/europe`, `/web-design-uk`, `/shopify-agency-germany`) |
| Europe content | **1+** blog/case/portfolio URL containing a Europe token (`uk`, `europe`, `germany`, `ireland`, …) |
| llms.txt | `/llms.txt` at root with `# title`, `> summary`, 4+ `##` sections, 8+ markdown links |
| robots.txt | one group allowing AI crawlers (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-Web`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`…) + `Sitemap:` line |
| Sitemap | `<lastmod>` on URLs, no dead routes, no thin/noindexed taxonomy pages |

## Workflow

### 1. Measure (before touching code)

1. `git status` — never start on a dirty tree without checking what is already changed.
2. Run `formiq-seo.crawl_site_audit({ maxPages: 40, includeDetails: true })` and save the issue list by page.
3. Run `formiq-seo.geo_audit({ samplePages: 8 })` and note every non-full check.
4. Run `formiq-seo.europe_keyword_ideas` with service seeds + priority markets; pick 1–3 primary intents per new page.
5. Check `search-console.list_sitemaps` + a few `search_analytics` calls (or the `content-opportunities` skill) before choosing what to prioritise. Read the relevant `search-console` skill first when doing GSC analysis.
6. Record the baseline numbers — they go in the audit report.

### 2. Decide what to build

Priority order that moves rankings and AI citations fastest:

1. **Thin pages** (<300 words) → add answer-first sections + FAQ + schema via `PageSeoContent` or page-specific copy.
2. **Metadata failures** (title outside 30–60, description outside 120–160) → fix at source with the helpers in `lib/seo.ts`.
3. **Heading order** → convert visual eyebrows to real H2s or add a missing H2 before H3 groups.
4. **Europe landing pages** → `/europe`, `/web-design-uk`, `/shopify-agency-germany` (GBP/EUR pricing, local FAQs, Service + FAQ + Breadcrumb schema).
5. **Europe editorial** → 1+ post/case per target market with `uk`/`europe`/`germany` as a hyphen-delimited slug token.
6. **Taxonomy hygiene** → real intros for category pages; `noindex` + remove from sitemap tags with fewer than 2 posts.
7. **llms.txt, sitemap lastmod, IndexNow, GSC submit** after deploy.

### 3. Write like a senior practitioner (human-first rules)

This is what "fully humanoid" means here — an editor would believe a person who has
actually built the thing wrote it.

**Structure (for AI extraction)**
- **Answer first.** Open with a 40–70 word direct answer to the page's title question, including a number or a concrete fact. No "In today's fast-paced digital world…".
- **Question headings.** Use real buyer questions as H2/H3s ("How much does a Shopify agency cost in the UK?"). Answer immediately underneath.
- **Chunkable blocks.** 1–3 sentence paragraphs, bullets for criteria/steps, a table for any comparison of prices, timelines or options.
- **End with FAQs** taken from real sales questions. Each answer 1–3 sentences, specific and numeric where possible. Mirror them in FAQPage JSON-LD.
- **Internal links** in body copy with descriptive anchors (not "click here"): 3–6 per article to service, market, work and related article URLs. Never link to dead routes (`lib/route-config.ts`).

**Voice (for credibility)**
- Write as FormiqStudio: first person plural ("we"), occasionally "you" for the reader. Calm, precise, opinionated, a little dry.
- **Be specific.** Prices in GBP/EUR (from `lib/pricing.ts`), timelines ("4–6 weeks"), named tools (Next.js, Liquid, Klaviyo, WhatsApp Cloud API, Claude), real limitations. Round numbers honestly ("from £5,600").
- **Vary sentence length.** Short sentence. Then a longer one that explains the trade-off. Read it aloud mentally; if it sounds like a brochure, rewrite it.
- **Take a position.** "A £499 template is fine until you need it to rank or take EU VAT correctly" beats neutrality.
- **British English** for Europe/UK pages and articles (`optimise`, `colour`, `organise`, `whilst` sparingly, `e-commerce`, `£` before numbers). Keep `ecommerce-marketplace` URL and product names as-is.
- **No AI tells.** Never use: delve, elevate, unleash, unlock, seamless(ly), game-changer, cutting-edge, robust, holistic, leverage (as verb), tapestry, landscape (as metaphor), "in today's …", "it's important to note", "in conclusion", "navigate the complexities", "at the end of the day", "not just X, but Y" repeated in every paragraph, em-dash pile-ups, three-item lists in every sentence, rhetorical questions as openers. No emoji in body copy.
- **Honest about what we are.** Small remote studio in Durgapur, India; senior team; fixed quotes; 50% to start / 50% at launch; 30 min free call. Don't pretend to have a London or Berlin office.

**Content minimums**
- Service / market landing pages: 500–900 words of new visible copy, 4–6 H2s, 4–6 FAQs, pricing table, 5+ internal links, Service + FAQ JSON-LD.
- Blog posts: 1,300–1,800 words, ≥6 H2s, at least one table or numbered checklist, 5+ internal links to live pages, 4–6 FAQs in HTML *and* `faqs` field, 1,300+ words of HTML. Excerpt 120–160 chars. Slug ≤ 60 chars, lower-case, hyphenated.
- No filler intros. If a paragraph can be deleted without losing information, delete it.

### 4. Publish inside this repo

**Metadata** — use `buildPageMetadata()` from `lib/seo.ts` with a title (30–60 final chars incl. suffix), a 120–160 char description, and `path`. For lists/clamped text use `fitMetaDescription()` / `fitTitleWithBrand()`. Root layout only provides the `| FormiqStudio` template.

**Reusable SEO content block** — `components/seo/PageSeoContent.tsx` reads
`content/seo/page-content.ts` (`PAGE_SEO_CONTENT[path]`): `eyebrow`, `sections[]`
(`heading`, `lead`, `body[]` with inline `<a href>`, `bullets[]`, `table`), `faqs[]`,
optional `service` (renders `Service` JSON-LD), `related[]`. It is a server component
and renders plain JSON-LD scripts. Add it to a page file:

```tsx
import PageSeoContent from '@/components/seo/PageSeoContent';
export default function Page() { return (<><ExistingClientComponent /><PageSeoContent path="/web" /></>); }
```

**Europe landing pages** — data in `content/seo/market-pages.ts`, rendered by
`components/seo/MarketLandingPage.tsx` from `app/(routes)/europe/page.tsx`,
`app/(routes)/web-design-uk/page.tsx`, `app/(routes)/shopify-agency-germany/page.tsx`.
Every market page needs: H1 with market keyword, GBP/EUR pricing, local proof or
process, market-specific FAQs (VAT, shipping, language, time zone), Service + FAQPage
+ BreadcrumbList JSON-LD, and links between the three pages.

**Local editorial blog posts** — when Supabase write access is unavailable, edit
`content/blog/posts.ts` (typed `BlogPost`s with optional `faqs`, `updated`) and merge
into `getBlogPosts` / `getBlogPost` / `getBlogPostsPaginated` / `getRelatedPosts` /
`searchBlogPosts` in `lib/blog.ts` (dedupe by slug, Supabase wins if same slug). Cover
images must be on an allowed domain (`*.unsplash.com` works) — reuse verified URLs.

**Taxonomy** — category/tag intros live in `content/seo/taxonomy-content.ts`.
Tags with <2 posts get `robots: { index: false, follow: true }` and are excluded from
the sitemap via `getIndexableTags()`.

**Sitemap / robots / llms** — add new routes to `app/sitemap.ts` (bump
`STATIC_PAGES_LAST_MODIFIED`), allow them in `app/robots.txt`, and add titles + URLs to
`public/llms.txt` under the right `##` section. Keep `#` + `>` + 4 sections + 8 links.

**Schema** — plain `<script type="application/ld+json" dangerouslySetInnerHTML>` with
`.replace(/</g, '\\u003c')`. Never `next/script` (excluded from SSR HTML).

### 5. QA before deploy

```bash
npx tsc --noEmit
npm run build
npx next start -p 3111   # then curl the changed routes
```

For each changed page check: HTTP 200, `<title>` length 30–60, description 120–160,
one H1, H2/H3 order, visible word count, JSON-LD types, canonical, hreflang (homepage),
internal links. Scripted check example:

```bash
curl -sL http://localhost:3111/web | node -e "let h='';process.stdin.on('data',d=>h+=d).on('end',()=>{const t=(h.match(/<title>([^<]*)</)||[])[1]||'';const d=(h.match(/<meta name=\"description\" content=\"([^\"]*)\"/)||[])[1]||'';const hs=[...h.matchAll(/<h([1-6])[^>]*>/g)].map(m=>'h'+m[1]).join(' ');console.log(t.length,t,'|',d.length,'|',hs);})"
```

### 6. Deploy + verify live

1. `vercel --prod --yes` in `D:/PERSONAL/PROJECTS/AGENCY_FORMIQ` (CLI already logged in).
2. Wait for the deployment URL, then verify `https://www.formiqstudio.in/...` returns the new content.
3. Re-run `formiq-seo.crawl_site_audit({ maxPages: 40, includeDetails: true })` and `formiq-seo.geo_audit({ samplePages: 8 })`.
4. `npm run seo:report` to refresh `docs/seo-mcp-baseline-report.md`.
5. `formiq-seo.indexnow_submit` for changed/new URLs (new pages + updated pages); if the tool takes a URL list, pass only URLs that changed.
6. `search-console.submit_sitemap` for `https://www.formiqstudio.in/sitemap.xml`; then `list_sitemaps` to confirm URL count, lastDownloaded, 0 errors/warnings.
7. Write/refresh the dated audit report in `docs/seo-geo-audit-YYYY-MM-DD.md` with before/after scores, issues closed, pages shipped, keyword targets, the next backlog and the mandatory performance analysis (keywords, rankings, locations, pages, visitors) below.

### 7. Ship the code

```bash
git checkout -b feat/<scope>
git add -A
git -c commit.gpgsign=true commit -m "feat(seo): <what changed>"
git push -u origin feat/<scope>
```

Then give the PR link: `https://github.com/IAmShivay/AGENCY_FORMIQ/pull/new/feat/<scope>`.

## Reporting every session (mandatory)

Every final user-facing report — and the dated log in `docs/seo-daily/YYYY-MM-DD.md` —
must include a **Performance analysis** section answering each row below with real
Search Console numbers, or an explicit "no rows" / "not available". Never skip the
section because the numbers look empty.

| Question | How to answer |
| --- | --- |
| **Which keywords?** | `search-console.search_analytics` with `dimensions: ['query']` — list every query with clicks, impressions, CTR and average position. If it returns no rows, say "no query rows in this window". |
| **Which rankings?** | Average position per query and per page from the same pull; call out striking-distance queries (positions 11–30) and the pages ranking for them. |
| **Which locations?** | `dimensions: ['query', 'country']` (or `['country']`) — map ISO-3 codes to country names (`npl` Nepal, `gbr` United Kingdom, `ind` India, `aus` Australia, …) and state where the impressions and clicks actually came from. |
| **Which pages?** | `dimensions: ['page']` — top landing pages by clicks and impressions. Mention new URLs whose `inspect_url` verdict is still "URL is unknown to Google". |
| **How many visitors?** | Search Console only reports Google organic clicks — use total clicks as the organic-visitor proxy and label it as such. Total site visitors need GA4, Vercel Analytics or Plausible; if no analytics is installed or connected, state "total visitors not measurable — no analytics tool connected" instead of guessing. |
| **Which window?** | Report the last 28 days, the previous 28 days for comparison, and a 90-day view with exact dates. Remember Search Console data lags 2–3 days. |
| **Devices / appearance** | Add `device` or `searchAppearance` only when it changes the conclusion. |

- Batch dimensions (`['query', 'country', 'page']`) to save quota — the free Search Console plan includes 20 data pulls per month.
- Never invent or estimate rankings, traffic or visitor counts. Empty data is reported as "no rows" with the window dates.
- Record the same numbers in the dated daily log so the next session can compare.

## Copy bank (facts you may state)

- Studio: FormiqStudio, founded by Shivay Sharma, Arrah Kalinagar, Durgapur, West Bengal 713212, India. Remote-first. Clients in the UK, Europe, US, UAE, India; serves businesses in Australia too.
- Team: Shivay Sharma (founder, full-stack developer), Swagata Mahtree (lead developer), Vishal Rajbhar (UX designer), K Chakraborty (project manager).
- Hours: Mon–Sat 10:00–19:00 IST (04:30–13:30 UTC) — overlaps European mornings and Australian afternoons (14:30–19:00 AEST; 15:30–20:00 on the clock in Sydney/Melbourne during daylight saving; 12:30–21:30 in Perth).
- Pricing (from `lib/pricing.ts`, hand-set per currency, not FX-derived):
  - Brand identity: from £3,000 / €3,500 / $3,800 / AED 14,000 / A$5,800 / ₹60,000 — 3–4 weeks.
  - Website: from £4,300 / €5,000 / $5,400 / AED 20,000 / A$8,200 / ₹90,000 — 4–6 weeks.
  - Shopify / e-commerce: from £5,600 / €6,500 / $7,000 / AED 26,000 / A$10,700 / ₹1,20,000 — 5–8 weeks.
  - Partner plan: £1,550 / €1,800 / $1,950 / AED 7,000 / A$2,950 / ₹35,000 per month, cancel with 30 days' notice.
  - Terms: 50% to start, 50% at launch. Invoiced in EUR, GBP, AED, USD, AUD or INR (Indian invoices include 18% GST). Fixed quote after a free 30-minute call (`https://meet.brevo.com/mr-shivay`).
  - Australia: invoices to Australian businesses do not include Australian GST (Indian studio); registered businesses should ask their accountant about reverse charge. Market page: `/web-design-australia`.
- Work: NULLFORGE (studio e-commerce brand, Next.js/Three.js/AR), LuxeHouse (concept furniture storefront + configurator + admin, React/Express/MongoDB), ClearCRM (client SaaS CRM with WhatsApp Cloud API + Claude; 80% faster first response, 15+ hrs saved per team per week, 12 weeks). Case studies live in Supabase (`lib/portfolio.ts`).
- Email hello@formiqstudio.in · Phone +91-8918349445 · WhatsApp https://wa.me/919832078313.

## Traps to avoid

- Adding copy only to client components — crawlers need it in server HTML (put `PageSeoContent` in the server `page.tsx`, not inside `'use client'` files).
- `title` with the brand twice (`Thing | FormiqStudio | FormiqStudio`) — use `absoluteTitle`/`absolute` when the title already contains the brand.
- Meta descriptions that are excerpts of 170+ chars — clamp with `fitMetaDescription`.
- Putting `FAQPage` JSON-LD on a page with no visible FAQ, or FAQs that are not visible.
- Tag/category pages with 1 post and no intro — they trigger thin-content and meta-length issues.
- Forgetting to add new routes to `app/sitemap.ts` (the audit and Google both read the sitemap).
- Editing `public/llms.txt` without keeping the `#` title, `>` summary, ≥4 `##` sections and ≥8 markdown links (GEO checks count them).
- Deploying without checking `/api/mcp/seo` still returns 401 without a token.
- Committing on `main` or unsigned commits.
