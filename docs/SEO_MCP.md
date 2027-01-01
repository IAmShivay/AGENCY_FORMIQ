# FormiqStudio SEO + GEO MCP Server

A production-ready **Model Context Protocol (MCP)** server that lives inside this Next.js app and ships with the same Vercel deployment as `https://www.formiqstudio.in`.

It audits and improves classic SEO plus **GEO (Generative Engine Optimisation)** — getting FormiqStudio cited by ChatGPT, Perplexity, Gemini, Claude and Copilot — with a **European market focus** (UK, Ireland, Germany, Netherlands, France, Sweden and wider Europe).

- **Hosted MCP endpoint:** `https://www.formiqstudio.in/api/mcp/seo`
- **Local stdio entry:** `lib/seo-mcp/stdio.ts` (registered in OpenCode as `formiq-seo`)
- **Server name / version:** `formiq-seo` `1.0.0`
- **Baseline report:** [`docs/seo-mcp-baseline-report.md`](./seo-mcp-baseline-report.md)

---

## 1. What's included

| File | Purpose |
| --- | --- |
| `app/api/mcp/seo/route.ts` | Next.js App Router endpoint (`POST` only for MCP; `GET`/`DELETE` return HTTP 405 JSON-RPC error). Protected by a bearer token. |
| `lib/seo-mcp/server.ts` | Builds a fresh MCP server with 8 tools and the `europe_traffic_sprint` prompt. |
| `lib/seo-mcp/http-handler.ts` | Constant-time bearer auth check + stateless Streamable HTTP MCP handling (plain JSON responses, no sessions). |
| `lib/seo-mcp/stdio.ts` | Local stdio MCP entry point. Loads `.env`, logs to stderr only. |
| `lib/seo-mcp/seo-audit.ts` | 15-point on-page SEO audit (1 page) and site-wide rollup. |
| `lib/seo-mcp/crawl.ts` | Sitemap parsing, representative page sampling, crawling, robots/llms fetching, orchestrators. |
| `lib/seo-mcp/geo-audit.ts` | GEO / AI-search readiness + Europe market readiness audit. |
| `lib/seo-mcp/suggest.ts` | Live Google Autocomplete research per European market + intent classification. |
| `lib/seo-mcp/content-brief.ts` | Europe-targeted content brief generator (Groq free tier preferred, optional Gemini, deterministic template fallback). |
| `lib/seo-mcp/jsonld.ts` | JSON-LD builders for Organization, WebSite, ProfessionalService, Service, FAQPage, Article, BreadcrumbList. |
| `lib/seo-mcp/llms.ts` | llms.txt classifier, drafter (live sitemap) and local writer. |
| `lib/seo-mcp/indexnow.ts` | IndexNow payload validation and submission. |
| `lib/seo-mcp/site.ts`, `countries.ts`, `config.ts`, `html.ts`, `http.ts`, `format.ts` | Shared facts, 20 target markets (16 European markets + US, UAE, India, Australia), env config, Cheerio page parsing, fetch helper, formatting. |
| `scripts/seo-mcp-report.ts` | `npm run seo:report` — full baseline report generator. |
| `scripts/write-llms-txt.ts` | `npm run seo:llms` — regenerates Europe-first `public/llms.txt` from the live sitemap. |
| `lib/seo-mcp/__tests__/` | 11 Vitest files, 110 tests (unit + in-memory MCP client + HTTP handler). |
| `public/<INDEXNOW_KEY>.txt` | IndexNow key verification file. |

---

## 2. MCP tools

| Tool | What it does | Key inputs |
| --- | --- | --- |
| `seo_audit_page` | Fetches a live page and runs a 15-point on-page audit. Returns a 0–100 score, letter grade, check table and prioritised fixes. | `url` (path or absolute URL; default homepage) |
| `crawl_site_audit` | Reads `/sitemap.xml`, samples a spread of pages (services, work, blog, company, home) and audits up to 40 pages. Returns per-page scores, common issues ranked by severity and fixes. | `maxPages` (1–40), `includeDetails` |
| `geo_audit` | Audits AI-search readiness: robots.txt access for 12 AI/search crawlers, llms.txt quality, entity JSON-LD + `sameAs`, content citability, freshness/authorship, Europe market readiness, discovery. | `samplePages` (1–12) |
| `europe_keyword_ideas` | Pulls live Google Autocomplete suggestions per target market (UK, Ireland, Germany, Netherlands, France, Sweden, US, UAE, India and Australia by default; country/city-qualified seeds + “for <adjective> businesses”), classifies intent and flags local signals. | `seeds` (1–8), `countries` (20 supported), `maxKeywords` (10–300) |
| `europe_content_brief` | Generates a market-specific brief for a European market, the US, UAE, India or Australia: SEO title, meta description, H1, URL, target keywords, answer-first outline, FAQs, schema recommendations, real internal links, local signals and CTA. Uses a free AI model when configured — Groq first (`GROQ_API_KEY`, default `openai/gpt-oss-120b`) or Gemini (`GEMINI_API_KEY`) — otherwise returns a solid template brief and says which was used. | `topic`, `country` (default GB; GB, IE, DE, NL, FR, SE, US, AE, IN, AU and 10 more European markets), `service`, `audience`, `angle`, `useAi` |
| `generate_jsonld` | Generates schema.org JSON-LD as ready-to-paste `<script type="application/ld+json">` tags. `areaServed` defaults to the configured target markets (`SEO_TARGET_COUNTRIES`: UK, Ireland, Germany, Netherlands, France, Sweden, US, UAE, India, Australia); every schema references `https://www.formiqstudio.in/#organization`. | `type` (`organization`, `professional-service`, `service`, `faq`, `article`, `breadcrumbs`, `website`), `serviceName`, `faqs`, `article`, `breadcrumbs`, `areaServed`, `siteUrl` |
| `draft_llms_txt` | Crawls the live sitemap, summarises real pages (deduplicating boilerplate metadata) and drafts a Europe-first `/llms.txt`. Optional `write: true` writes `public/llms.txt` locally; refused on Vercel. | `focus` (`europe` default, `global`), `write`, `maxPages` (5–50) |
| `indexnow_submit` | Validates and submits URLs to IndexNow (Bing, Yandex, Seznam, Naver, etc.) at `https://api.indexnow.org/indexnow`. Rejects URLs outside the site host. | `urls`, `dryRun` |

**Prompt:** `europe_traffic_sprint` (`country`, `service`) — a step-by-step 30-day playbook that chains every tool in order.

**Notes**
- `europe_keyword_ideas` returns live query-demand signals from Google Autocomplete plus country-qualified patterns — **not search volumes**. Validate volume and position in Google Search Console / Google Ads.
- `draft_llms_txt` writes files only in a local/runtime filesystem; Vercel’s serverless filesystem is read-only, so generate the draft locally (or via stdio) and commit `public/llms.txt`.
- JSON-LD strings escape `<` as `\u003c` so a closing `</script>` inside an answer cannot break the tag.

---

## 3. Environment variables

| Variable | Required | Default | Notes |
| --- | --- | --- | --- |
| `SEO_MCP_TOKEN` | Yes for hosted `/api/mcp/seo` | — | Bearer token. Without it the HTTP endpoint returns **503**. Generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. Never commit the real value. |
| `SEO_MCP_SITE_URL` | No | `https://www.formiqstudio.in` | Target site for audits, llms.txt and JSON-LD. |
| `SEO_TARGET_COUNTRIES` | No | `GB,IE,DE,NL,FR,SE,US,AE,IN,AU` | Default markets for keyword research and JSON-LD `areaServed`. Supports 20 markets: the 16 European countries plus `US`, `AE` (UAE), `IN` (India) and `AU` (Australia); codes or names, e.g. `GB,IE,DE,NL,FR,SE,US,AE,IN,AU`. |
| `GROQ_API_KEY` | No | — | Free Groq API key from https://console.groq.com/keys (no card required). When set, `europe_content_brief` uses Groq's free tier. |
| `GROQ_MODEL` | No | `openai/gpt-oss-120b` | Groq chat model for briefs. Other free options: `openai/gpt-oss-20b`, `qwen/qwen3.8-27b` (preview). Llama 3.3/3.1 are no longer on Groq's free tier. |
| `SEO_MCP_AI_PROVIDER` | No | `auto` | `auto` = Groq if `GROQ_API_KEY` is set, else Gemini; `groq` or `gemini` forces one provider (no silent switch to the other). |
| `GEMINI_API_KEY` | No | — | Optional fallback/alternative provider, already used elsewhere in the app. Only used for briefs when `GROQ_API_KEY` is unset (and `auto`) or `SEO_MCP_AI_PROVIDER=gemini`. |
| `GEMINI_MODEL` | No | `gemini-2.5-flash` | Gemini model when Gemini is selected. |
| `INDEXNOW_KEY` | For `indexnow_submit` | — | 8–128 letters, digits or dashes. Also publish `public/<INDEXNOW_KEY>.txt` containing exactly the key. |
| `SEO_MCP_TIMEOUT_MS` | No | `12000` | Fetch timeout for audits/crawls. |
| `SEO_MCP_SITE_NAME` | No | `FormiqStudio` | Brand name in generated content. |
| `SEO_MCP_USER_AGENT` | No | `FormiqSEO-MCP/1.0 (...)` | UA sent to the audited site and autocomplete. |
| `SEO_MCP_PROJECT_ROOT` | Local stdio only | auto-detected | Repo root used by `writeLlmsTxtFile` for `public/llms.txt`. |

The repository already contains:
- `.env` (local, gitignored) with `SEO_MCP_TOKEN`, `INDEXNOW_KEY`, `SEO_MCP_SITE_URL`, `SEO_TARGET_COUNTRIES` and `GEMINI_API_KEY`. Add `GROQ_API_KEY` to move content briefs to Groq's free tier (see 4.3).
- `public/4bed84091c8992cb3a218a52b0383d03.txt` matching the local `INDEXNOW_KEY`.
- `.env.example` with placeholder entries for the MCP and AI provider variables.

---

## 4. Running locally

### 4.1 HTTP endpoint via Next.js

```bash
npm run dev
```

The endpoint is available at `http://localhost:3000/api/mcp/seo`. Smoke tests:

```bash
# Missing/wrong token -> 401 with WWW-Authenticate: Bearer realm="formiq-seo-mcp"
curl -i -X POST http://localhost:3000/api/mcp/seo \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'

# With token -> plain JSON (no Mcp-Session-Id)
curl -s -X POST http://localhost:3000/api/mcp/seo \
  -H "Authorization: Bearer $SEO_MCP_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'

# GET/DELETE -> 405, Allow: POST
curl -i -H "Authorization: Bearer $SEO_MCP_TOKEN" http://localhost:3000/api/mcp/seo
```

### 4.2 Local stdio server (OpenCode, Claude Desktop, etc.)

```bash
npm run seo:mcp
```

The process logs to stderr (`stdio` is reserved for the MCP protocol). It loads the repo `.env` based on the script location or `SEO_MCP_PROJECT_ROOT`.

OpenCode config (`C:\Users\shiva\.config\opencode\opencode.jsonc` on Windows):

```jsonc
"formiq-seo": {
  "type": "local",
  "command": [
    "C:/nvm4w/nodejs/node.exe",
    "D:/PERSONAL/PROJECTS/AGENCY_FORMIQ/node_modules/tsx/dist/cli.mjs",
    "D:/PERSONAL/PROJECTS/AGENCY_FORMIQ/lib/seo-mcp/stdio.ts"
  ],
  "environment": {
    "SEO_MCP_PROJECT_ROOT": "D:/PERSONAL/PROJECTS/AGENCY_FORMIQ"
  },
  "timeout": { "startup": 60000, "catalog": 60000 }
}
```

On macOS/Linux use absolute paths to your repo and `node` binary, or run `npm run seo:mcp` from the repo as the command.

### 4.3 Free AI content briefs with Groq (recommended over Gemini)

`europe_content_brief` writes the brief with a free LLM when one is configured and falls back to the deterministic template otherwise.

1. Create a free API key at https://console.groq.com/keys (no card required).
2. Add it to `.env` locally and to Vercel (Production + Preview):
   ```bash
   GROQ_API_KEY=gsk_...
   GROQ_MODEL=openai/gpt-oss-120b
   ```
3. Reconnect the MCP server (restart OpenCode, then `opencode mcp list`) or redeploy on Vercel. The stdio startup line reports `AI groq (openai/gpt-oss-120b)`.

How the provider is chosen:

| `SEO_MCP_AI_PROVIDER` | `GROQ_API_KEY` | `GEMINI_API_KEY` | Provider used |
| --- | --- | --- | --- |
| `auto` (default) | set | any | Groq |
| `auto` | missing | set | Gemini |
| `auto` | missing | missing | template fallback |
| `groq` | set | any | Groq |
| `gemini` | any | set | Gemini |
| forced provider whose key is missing | — | — | template fallback |

- **Free tier (checked 28 Dec 2026):** per model, 10 requests/minute, 100 requests/day, 8,000 tokens/minute, 200,000 tokens/day. A brief uses roughly 2,000–3,500 tokens including `reasoning_effort: "low"`, so the daily budget is dozens of briefs.
- **Default model:** `openai/gpt-oss-120b` (Groq's production GPT-OSS model on the free tier). `openai/gpt-oss-20b` is faster and lighter; `qwen/qwen3.8-27b` is a preview option. Groq retired `llama-3.3-70b-versatile` and `llama-3.1-8b-instant` for free/developer tiers in August 2026 — ignore older tutorials that point at them.
- **Request shape:** OpenAI-compatible `POST https://api.groq.com/openai/v1/chat/completions` with `response_format: { type: "json_object" }`, `max_completion_tokens: 4096`, and `reasoning_effort: "low"` for reasoning-capable models. The reply is validated and normalised field by field (`normaliseBrief`), with any missing fields filled from the template.
- **Failures:** bad key (401), rate limit (429) and invalid JSON all fall back to the template brief; the output note names the provider, HTTP status and Groq's message. `useAi: false` skips the model entirely.
- **Gemini stays optional:** leave `GEMINI_API_KEY` in place for the rest of the app. Set `SEO_MCP_AI_PROVIDER=gemini` if you ever prefer Gemini for briefs. Without `GROQ_API_KEY`, `auto` keeps using Gemini exactly as before.
- **Scope:** this provider switch applies to `europe_content_brief` in the SEO MCP server. The separate proposal generator (`lib/gemini.ts`, `/api/proposals/generate`) still calls Gemini directly.

---

## 5. Deploying to Vercel

The MCP endpoint ships in the same deployment as the website — no separate service or project.

1. **Add Vercel environment variables** (Project → Settings → Environment Variables, Production + Preview):
   - `SEO_MCP_TOKEN` = the generated bearer token (required — endpoint returns 503 without it).
   - `INDEXNOW_KEY` = the IndexNow key (required for `indexnow_submit`).
   - Optionally `SEO_MCP_SITE_URL=https://www.formiqstudio.in`, `SEO_TARGET_COUNTRIES=GB,IE,DE,NL,FR,SE,US,AE,IN,AU`, and for AI content briefs `GROQ_API_KEY` + `GROQ_MODEL=openai/gpt-oss-120b` (free; preferred). Without a Groq key, `auto` uses `GEMINI_API_KEY` if present; otherwise briefs use the template. `SEO_MCP_AI_PROVIDER=gemini` forces Gemini.
2. **Confirm the IndexNow key file is deployed:** `https://www.formiqstudio.in/4bed84091c8992cb3a218a52b0383d03.txt` (or whatever `<INDEXNOW_KEY>.txt` you use) must return the key with HTTP 200.
3. **Commit and push** the changes, then redeploy (or let the push trigger a deployment).
4. **Verify the live endpoint:**

```bash
curl -s -X POST https://www.formiqstudio.in/api/mcp/seo \
  -H "Authorization: Bearer $SEO_MCP_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"1.0.0"}}}'
```

Expected: HTTP 200, `"serverInfo":{"name":"formiq-seo","version":"1.0.0"}`, plain JSON, no session header.

5. **Connect OpenCode (remote):** switch the `formiq-seo` entry in `opencode.jsonc` from `local` to:

```jsonc
"formiq-seo": {
  "type": "remote",
  "url": "https://www.formiqstudio.in/api/mcp/seo",
  "headers": {
    "Authorization": "Bearer <SEO_MCP_TOKEN>"
  }
}
```

The local stdio entry can stay alongside it under another name (e.g. `formiq-seo-local`) while developing.

### Security model

- One shared bearer token; compared in constant time via SHA-256 + `timingSafeEqual`.
- Missing `SEO_MCP_TOKEN` → **503** (fail closed). Missing/wrong bearer → **401** with `WWW-Authenticate: Bearer realm="formiq-seo-mcp"`.
- `POST` is the only MCP method; transport requires `Accept: application/json, text/event-stream`.
- **Stateless** per request: a new MCP server + transport pair is created and closed in `finally`, so it is safe on Vercel serverless and horizontal scaling.
- Tool calls fetch live pages, Google Autocomplete and IndexNow from the server — `maxDuration = 60` is set on the route.
- Rotate `SEO_MCP_TOKEN` immediately if it leaks (update Vercel + any client config), and regular users should call Google Autocomplete sparingly (tool caps seeds at 8 and markets at 16).
- `indexnow_submit` only accepts URLs on the configured site host and strips fragments.

---

## 6. Search Console data (separate MCP)

Search performance and query data come from the hosted Search Console MCP:

```jsonc
"search-console": {
  "type": "remote",
  "url": "https://mcpsearchconsole.com/mcp"
}
```

It requires interactive Google authentication: open OpenCode’s `/mcps` screen and sign in there (do not run `opencode mcp auth` manually in a shell). Until authenticated it shows `search-console needs authentication`.

---

## 7. European traffic playbook

Use the `europe_traffic_sprint` prompt in OpenCode with `country` (e.g. `GB`, `DE`, `NL`, `FR`, `SE`, `IE`, `US`, `AE`, `IN`, `AU`) and `service`. The prompt runs the tools in order and returns a 30-day plan.

Target markets: `SEO_TARGET_COUNTRIES` defaults to `GB,IE,DE,NL,FR,SE,US,AE,IN,AU`. Keyword research, content briefs and JSON-LD `areaServed` cover all ten markets; the GEO audit, `llms.txt` (`focus: europe`) and the Europe playbook keep their Europe-first positioning. The other European markets (`DK, CH, BE, AT, ES, IT, NO, FI, PL, PT`) remain available per call or via `SEO_TARGET_COUNTRIES`.

Recommended sequence:

1. **Baseline:** run `geo_audit` and `crawl_site_audit` (or `npm run seo:report` from the CLI).
2. **Demand:** run `europe_keyword_ideas` for 2–3 commercial seeds per priority market; validate in GSC/Google Ads.
3. **Content plan:** run `europe_content_brief` for the top opportunities. Build pages with:
   - local proof/case studies, fixed pricing in GBP/EUR, British spelling for UK/EU audiences;
   - one H1, question-style H2/H3s, short answer-first paragraphs, lists/tables and genuine FAQs;
   - a self-referencing canonical, unique title/meta, Open Graph/Twitter tags, descriptive alt text.
4. **Structured data:** generate with `generate_jsonld`:
   - Homepage: `organization` + `website` (and optionally `professional-service`).
   - Service pages: `service` + `breadcrumbs`.
   - Pages with visible FAQs: `faq` (FAQ content must be visible on the page).
   - Articles: `article` with ISO dates and author.
   - Validate with Google Rich Results Test and `validator.schema.org`.
5. **AI guidance:** keep `public/llms.txt` Europe-first. Regenerate it locally from the live sitemap with either:
   - OpenCode: `draft_llms_txt` with `{ "focus": "europe", "write": true }` using the local stdio server, or
   - CLI: `npm run seo:llms` (writes `public/llms.txt`, then review the diff before committing).

   `public/llms.txt` in this repo has already been regenerated Europe-first (7,602 bytes) and needs deploying.
6. **Deploy, then index:**
   - `indexnow_submit` with the new/changed URLs (`dryRun: true` first to preview), or submit via Bing Webmaster Tools.
   - Request indexing in Google Search Console.
   - Check `https://www.formiqstudio.in/llms.txt` and `https://www.formiqstudio.in/sitemap.xml` after deploy.
7. **Measure:** Search Console MCP for country-filtered impressions/clicks (UK, Ireland, Germany, Netherlands, France, Sweden), queries and indexed pages; re-run `geo_audit` monthly.

### Baseline snapshot (26 Dec 2026)

From `docs/seo-mcp-baseline-report.md` against the live site:

- **On-page SEO:** 82/100 average (Grade B) across 20 crawled pages; 65 issue occurrences.
- **GEO / AI-search readiness:** 65/100 (Grade D) — losing points on llms.txt structure/Europe focus, entity JSON-LD, FAQ schema, answer-first depth, and Europe landing pages/hreflang/content.
- **Europe market readiness:** 5/15. No Europe/country landing pages, no hreflang, no Europe-focused articles/case studies in the sitemap. The homepage already mentions European markets and EUR/GBP signals.
- **Keyword signals:** 240 ideas across 6 markets (UK, Ireland, Germany, Netherlands, France, Sweden), 224 commercial/transactional; 0 failed autocomplete requests.
- **Biggest on-page bug found:** 10 audited static pages (`/services`, `/portfolio`, `/about`, `/web`, `/contact`, `/mobile`, `/team`, `/marketing`, `/shopify`, `/ecommerce-marketplace`) inherit the homepage `<title>`, meta description and canonical `https://www.formiqstudio.in` instead of their own metadata. Fixing per-page metadata/canonical is the highest-impact next step.
- **llms.txt:** live file is India-first with bare URLs and no markdown links; the repo copy has been regenerated Europe-first and needs deployment.
- **IndexNow key file:** present in `public/`, deploy will make it live.
- **robots.txt / sitemap:** all 12 AI/search crawlers allowed; 107 sitemap URLs with `lastmod`; sitemap declared in robots.txt.

---

## 8. Tests and verification

```bash
npm run seo:mcp:test      # Vitest: 11 files, 110 tests
npx tsc --noEmit          # typecheck whole repo
npm run build             # production build (includes /api/mcp/seo)
npm run seo:report        # baseline report -> docs/seo-mcp-baseline-report.md
npm run seo:llms          # regenerate Europe-first public/llms.txt from live sitemap
```

Verified during implementation:
- 110/110 unit + MCP protocol tests pass (Groq and Gemini request/response paths covered with mocked `fetch`; a live Groq call requires a real `GROQ_API_KEY`).
- `tsc --noEmit` exits 0.
- `npm run build` completes with `/api/mcp/seo` as a dynamic route.
- Local HTTP smoke test: 16/16 checks (401 without/wrong token, 405 on GET/DELETE, initialize/tools list/tool call over plain JSON, 202 notifications).
- Local stdio smoke test with real `StdioClientTransport`: 8 tools + 1 prompt listed, tool call returned content.
- OpenCode MCP list: `formiq-seo connected` (local stdio).

---

## 9. Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| Hosted endpoint returns **503** `SEO MCP server is not configured` | `SEO_MCP_TOKEN` is missing in that environment (Vercel env vars not set or deployment not redeployed after adding). |
| **401** with `WWW-Authenticate: Bearer realm="formiq-seo-mcp"` | Missing/invalid `Authorization: Bearer <SEO_MCP_TOKEN>` header. Check for extra spaces/newlines. |
| **406** on POST | MCP Streamable HTTP requires `Accept: application/json, text/event-stream` (send both). |
| **405** `only accepts POST` | Use `POST` for JSON-RPC (this stateless server does not expose standalone SSE GET streams). |
| `draft_llms_txt` says “Not written” on Vercel | Expected — Vercel filesystem is read-only. Run locally with `write: true`, commit `public/llms.txt`, redeploy. |
| `indexnow_submit` returns 403/422 | Confirm `INDEXNOW_KEY` matches the live `https://www.formiqstudio.in/<key>.txt` and URLs belong to the configured host. Use `dryRun: true` to inspect payload. |
| `europe_content_brief` says template fallback | No AI key configured (`GROQ_API_KEY` / `GEMINI_API_KEY`), `SEO_MCP_AI_PROVIDER` is forced to a provider whose key is missing, or the model call failed (bad key, rate limit, invalid JSON — the note includes provider, HTTP status and message). Template brief is still complete. |
| Groq returns **HTTP 429** | Free tier allows 10 requests/min, 100 requests/day, 8K tokens/min and 200K tokens/day per model. Wait for the reset (Groq's message says how long) or set `GROQ_MODEL=openai/gpt-oss-20b` to use a separate per-model bucket. |
| Groq returns **HTTP 401** | `GROQ_API_KEY` is wrong, revoked or has stray whitespace. Create a new key at https://console.groq.com/keys and update `.env` / Vercel. |
| Local stdio server starts but env vars are missing | Set `SEO_MCP_PROJECT_ROOT` to the repo path in the MCP server config, or launch `npm run seo:mcp` from the repo. |
| OpenCode shows old tool output after code changes | Restart/reconnect the `formiq-seo` local server (close and reopen OpenCode or run `opencode mcp list` again) so the stdio process reloads the updated code. |

