# FormiqStudio — SEO & GEO phase 2 report (Europe-first)

- **Site:** https://www.formiqstudio.in
- **Date:** 2026-12-29
- **Markets:** Europe first (GB, IE, DE, NL, FR, SE + wider EU), plus US, UAE and India
- **Scope:** Europe landing pages, service/company/portfolio page copy, case-study structure, 4 new editorial posts, taxonomy copy, sitemap, robots.txt, llms.txt, blog metadata and structured data

## 1. What changed

### Metadata and shared SEO helpers (`lib/seo.ts`)
- `HOME_HREFLANG_LANGUAGES` (en, en-GB, en-IE, en-US, en-AE, en-IN, x-default) applied to the homepage.
- `buildPageMetadata()` gives every page its own self-referencing canonical and matching Open Graph / Twitter tags, so the homepage canonical no longer leaks to other routes.
- `fitTitleWithBrand()` and `fitMetaDescription()` clamp titles to 30–60 characters and descriptions to 120–160 at word boundaries.
- JSON-LD generators for FAQPage, Service and BreadcrumbList.

### Europe market landing pages (new)
| Page | Title (chars) | Description (chars) | Words | JSON-LD |
| --- | --- | --- | --- | --- |
| `/europe` | Web Design & Shopify for Europe \| FormiqStudio (46) | 135 | 1,466 | Service, FAQPage, BreadcrumbList |
| `/web-design-uk` | Web Design Agency UK — Fixed-Price Websites \| FormiqStudio (58) | 143 | 1,217 | Service, FAQPage, BreadcrumbList |
| `/shopify-agency-germany` | Shopify Agency Germany — Fixed-Price Stores \| FormiqStudio (58) | 152 | 1,544 | Service, FAQPage, BreadcrumbList |

Each page has a defined H1, answer-first lead, facts strip (starting prices, timeline, currency, call window), five to six question-style H2 sections, tables in EUR and GBP, six FAQs and a related-links rail. Legal and tax notes (UK VAT reverse charge, German VAT 19%, Kleinunternehmer thresholds, One Stop Shop, Impressum, Datenschutz, Widerrufsrecht, TDDDG consent) are presented as general information, not advice. All prices come from `lib/pricing.ts`.

### Service, company and portfolio pages (18 paths)
`components/seo/PageSeoContent.tsx` renders `content/seo/page-content.ts` below the existing page bodies. Each block adds question-style H2 sections, bullets, pricing tables, an FAQ (H2 → H3) and a related-links rail, plus server-rendered FAQPage and Service JSON-LD. Applied to `/services`, `/web`, `/shopify`, `/mobile`, `/marketing`, `/agents`, `/ecommerce-marketplace`, `/team`, `/contact`, `/portfolio`, `/about`, the five `/portfolio/*` hubs and `/work/*` pages.

- Hub pages (`/portfolio/websites`, `/applications`, `/creatives`, `/ads-seo`, `/design`) were expanded to 620–664 words each (all over the 600-word target) with a fourth section covering post-launch handover, application tech stack, creative briefing, first-month campaign setup and the brand identity process.
- `/portfolio` (637 words) and `/team` (626 words) were topped up to the same target.
- `/careers` now uses `buildPageMetadata()` with a 52-character title and Open Graph tags.

### Case studies
- `CaseBody` labels are `<h2>` so the heading order runs H1 → H2 → H3 cleanly.
- `CaseStudyTemplate` renders `CaseStudySeoSections` (generated copy + FAQ) and emits `FAQPage` JSON-LD alongside the existing `CreativeWork` and `BreadcrumbList` blocks.
- `CaseRoute` fits titles to 30–60 characters and descriptions to 120–160; short one-line summaries are expanded with the project name and section rather than repeating a padding phrase.

### Blog
- **Four new editorial posts** in `content/blog/posts.ts` (author Shivay Sharma, each with visible FAQs mirrored as FAQPage JSON-LD, 5+ internal links, updated date):
  - `/blog/shopify-agency-cost-uk-2026` — 2026-12-29 — 1,742 words
  - `/blog/web-design-agency-cost-europe-2026` — 2026-12-28 — 1,757 words
  - `/blog/shopify-store-setup-germany-2026` — 2026-12-27 — 1,778 words
  - `/blog/get-found-in-ai-search-geo-guide-2026` — 2026-12-26 — 1,902 words
- `lib/blog.ts` merges local posts with Supabase posts (Supabase wins on slug collision, sorted by `updated || date`), adds `updated_at` mapping, `BlogFaq` and `getIndexableTags()`.
- **Blog hub** `/blog`: added two editorial H2 sections, an FAQ (3 questions, FAQPage JSON-LD), a related-links rail and live category navigation; description fitted to 154 characters.
- **Category archives** (3): 690–1,164 words each, CollectionPage + ItemList + BreadcrumbList JSON-LD.
- **Tag archives** (19 indexable): bespoke intro and an answer-first section for each of the 19 tags with two or more posts. Tags with fewer than two posts are `noindex, follow` and excluded from the sitemap; their pages remain reachable and link to `/blog`.
- Post pages use fitted titles/descriptions, `en_GB` dates, `<time>` tags, a visible "Updated" line when the update date differs, `author.url = /team`, and FAQPage JSON-LD.

### Sitemap, robots.txt, llms.txt
- **`app/sitemap.ts`** — 72 URLs, every entry with `<lastmod>`:
  - 25 static (home, about, services, portfolio, 3 `/work/*`, 3 Europe pages, careers, 5 portfolio hubs, blog, contact, web, mobile, marketing, shopify, ecommerce-marketplace, agents, team)
  - 6 case studies, 3 categories, 19 posts, 19 indexable tags
  - Order: static → cases → roles → categories → posts → tags
  - Removed: `/privacy`, `/terms` (still crawlable and linked in the footer) and the 7 single-post tags (`united-kingdom`, `europe`, `germany`, `vat`, `geo`, `ai-search`, `content-marketing`). Old sitemap had 107 URLs, 78 of them under `/blog`.
- **`app/robots.txt`** — added `Allow: /europe`, `/web-design-uk`, `/shopify-agency-germany` to the public pages block. All AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, etc.) remain in one shared group with `Allow: /`.
- **`public/llms.txt`** — rewritten: 10,842 characters, 11 `##` sections, 41 markdown links. Adds the three Europe pages, the four new guides, published starting prices, real timelines (4–6 weeks for websites, 5–8 for Shopify stores, 3–4 for brand identity — replacing the stale "around 15 days" claim), named team and the Europe-focused market section.

## 2. Local QA (production build, `next start`)

43 routes checked with an audit-equivalent script (title 30–60, description 120–160, one H1, heading order, canonical, indexability, JSON-LD, Open Graph, internal links, word count):

- 43/43 routes pass metadata, H1, heading order, canonical, OG and schema checks after the case-study fixes (37/43 on the first pass; the only failures were the six case pages — a decorative `alt=""` image counted as missing alt in the script and one 101-character design-case description, both resolved/re-classified).
- Homepage: hreflang `en, en-GB, en-IE, en-US, en-AE, en-IN, x-default`; mentions European markets; shows EUR/GBP signals; `Organization`, `WebSite` and `FAQPage` JSON-LD.
- Single-post tags serve `noindex, follow` (verified `/blog/tag/germany`, `/blog/tag/geo`).
- `sitemap.xml`: 72 URLs / 72 `<lastmod>`; Europe pages present; single-post tags, `/privacy` and `/terms` absent.
- All 19 blog posts, 3 categories and the blog hub return 200 with clean heading order.

## 3. Live audits (after deploy)

Deployed to production on 2026-12-29 (`agency-formiq-l7dz7ydiq-shivays-projects-96988755.vercel.app`, aliased to `https://www.formiqstudio.in`).

### Live QA sweep — 43/43 routes pass

- 43 live routes checked (all static pages, 3 Europe pages, 3 categories, 4 new posts, 2 older posts, 3 tags, 6 case studies): every one returns 200 and passes title 30–60, description 120–160, one H1, clean heading order, self-canonical, Open Graph, JSON-LD and 5+ internal links.
- Homepage hreflang: `en, en-GB, en-IE, en-US, en-AE, en-IN, x-default`; mentions European markets; shows EUR/GBP signals.
- `robots.txt` serves the three new `Allow` lines; `/llms.txt` serves 10,842 bytes; `/sitemap.xml` serves 72 URLs, all with `<lastmod>` (`/privacy`, `/terms` and the 7 single-post tags absent).
- Single-post tags serve `noindex, follow`; indexable tags do not.

### GEO / AI-search readiness — 100/100 (Grade A, up from 86/100)

| Area | Score | Result |
| --- | --- | --- |
| AI crawler access | 20/20 | All 12 key AI/search crawlers allowed |
| llms.txt guidance | 15/15 | Found (10,789 chars), title + summary, 11 sections, 41 markdown links, Europe mentioned |
| Entity & structured data | 15/15 | Organization, LocalBusiness, WebSite, FAQPage on the homepage; 8 sameAs profiles; contact details |
| Content citability for AI answers | 20/20 | 71 question headings across 9 pages; FAQPage schema on 8 pages; 9/9 pages use lists or tables; 9/9 have 300+ words; 9/9 have one H1 + 3+ H2 |
| Freshness & authorship | 10/10 | Publish/update dates, named author, sitemap `lastmod` |
| Europe market readiness | 15/15 | 3 Europe market pages in sitemap; 7 hreflang links; homepage states European markets + EUR/GBP signals; 3 Europe-focused content URLs (was 5/15) |
| Discovery & indexing | 5/5 | 72-URL sitemap; sitemap declared in robots.txt |
| **Total** | **100/100** | 0 priority fixes |

### On-page crawl audit — 40 pages, average 100/100 (Grade A)

- 34 of 40 pages clean at 100/100 (including all 5 portfolio hubs, /portfolio, /team, /services, all service pages, the 3 Europe pages and the work pages).
- 5 pages at 99/100: `/`, `/blog`, `/blog/category/digital-marketing`, `/blog/web-design-agency-cost-europe-2026`, `/blog/get-found-in-ai-search-geo-guide-2026` — info-level "Heavy HTML or slow response" only.
- 2 case studies at 97/100 (`/portfolio/websites/66577d4f…` 574 words, `/portfolio/websites/75cbcdea…` 587 words) and 2 tag archives at 97 and 94 (`/blog/tag/shopify` 372 words, `/blog/tag/marketing` 290 words) — thin content warnings only.
- 9 issue occurrences in total: 4 thin content, 5 info-level payload. No critical issues; no title, description, H1, heading-order, canonical, schema or internal-link failures.
- Baseline on 2026-12-28: 94/100 across 20 pages with 26 issue occurrences led by very thin content and heading order.

### Europe landing pages (per-page audit)

| Page | Score | Title | Description | Words | H1 | Heading order | Schema |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/europe` | 99/100 | 46 ch | 135 ch | 1,466 | 1 | 19 headings, clean | Service, FAQPage, BreadcrumbList |
| `/web-design-uk` | 100/100 | 58 ch | 143 ch | 1,217 | 1 | 18 headings, clean | Service, FAQPage, BreadcrumbList |
| `/shopify-agency-germany` | 99/100 | 58 ch | 152 ch | 1,544 | 1 | 19 headings, clean | Service, FAQPage, BreadcrumbList |

The two 99/100 scores lose one point on the info-level payload check (149 KB and 159 KB of HTML against the 150 KB target).

### Search Console and IndexNow

- Sitemap `https://www.formiqstudio.in/sitemap.xml` re-submitted to `sc-domain:formiqstudio.in` on 2026-12-29. Google fetches it in its own time.
- `list_sitemaps` could not be run: the Search Console MCP free monthly data-pull limit was reached (20/20, resets 2027-01-01). Check the submitted sitemap status after the reset.
- IndexNow: 72 URLs submitted to `api.indexnow.org` (key file `/4bed84091c8992cb3a218a52b0383d03.txt`), HTTP 200, "URLs submitted successfully".
- A note recording the deployment, submitted sitemap and pending `list_sitemaps` check was saved to the Search Console account (note #3184).

### Refreshed baseline report (`npm run seo:report`)

`docs/seo-mcp-baseline-report.md` was regenerated against production on 2026-12-29 (13:13 UTC):

- On-page SEO: 100/100 (Grade A) across 20 crawled pages; 3 issues, all "Heavy HTML or slow response" (info).
- GEO / AI-search readiness: 100/100 (Grade A); all sections passed.
- Europe market readiness: 15/15.
- llms.txt: live (10,789 chars), mentions European markets.
- Europe keyword signals: 240 keywords across 9 markets, 224 commercial/transactional, 0 failed autocomplete requests.

### Remaining follow-ups (low priority)

1. **Thin tag archives** — `/blog/tag/shopify` (372 words) and `/blog/tag/marketing` (290 words) are the only indexable tags under 600 words; adding one more section to the shorter tag templates would lift them to 100.
2. **Two short case studies** — 574 and 587 words; expanding `CaseStudySeoSections` by a paragraph would clear the 600-word threshold.
3. **HTML payload** — the homepage, blog hub, one category and two long posts exceed 150 KB of HTML (all score 99, info-level). Not a ranking problem; worth revisiting if Core Web Vitals slip.
4. **Search Console** — run `list_sitemaps` after 2027-01-01 to confirm Google has processed the 72-URL sitemap, and request indexing for the 3 Europe pages and 4 new posts if they are not picked up within a week.
