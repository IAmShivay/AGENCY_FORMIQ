# Authority & backlink plan — FormiqStudio

- **Prepared:** 2027-01-02
- **Status:** working plan; owner does the accounts/outreach, the studio side (I) prepares copy, on-site targets, audits and reports.
- **Baseline:** Search Console shows 1 branded impression (90 days, Nepal, homepage) and no non-brand rankings yet; only the homepage is indexed. No Ahrefs/Semrush or GSC backlink API is connected (GSC backlink data is Team-plan gated), so this plan uses manual tracking and the GSC UI **Links** report export.
- **Honest expectation:** links and authority take months, not days. Nothing here guarantees rankings or AI-search citations. Link building only starts paying once the priority pages are indexed and the content answers the query.

---

## 1. What actually moves rankings for this site (in order)

1. **Get the pages indexed.** Only the homepage is in Google's index. Every other URL returns "URL is unknown to Google" at last inspection. **Owner action:** GSC UI → URL Inspection → Request indexing for `/europe`, `/web-design-uk`, `/shopify-agency-germany`, `/web-design-australia`, `/web-design-durgapur`, `/services`, `/web`, `/shopify`, `/blog` and the 19 posts.
2. **Have a page for the query.** Wave 1 native-language pages (Berlin, München, NL, FR, IT, ES) are drafted and waiting for approval + native proofreading.
3. **Earn trust signals:** real reviews, a complete Google Business Profile, consistent profiles, and genuine links from clients, partners and industry sites.
4. **Measure and repeat:** install analytics; pull GSC data monthly; build content around terms that actually get impressions.

---

## 2. Division of work

### I do (from the repo / tools)

- On-site SEO: page builds, metadata, JSON-LD, internal links, sitemaps, `robots.txt`, `llms.txt`, IndexNow, QA.
- Content: Wave 1 pages, legacy blog rewrites, new long-tail articles, cost guides.
- Technical fixes: quote-page currency bug, analytics code, founder-video placements (once approved).
- Backlink kit: bios, descriptions, pitch emails (section 5 below), target list, anchor-text guidance.
- Link hygiene: review every link the owner collects (relevance, spam risk, anchor mix); track in the shared sheet below.
- Monthly reporting: GSC performance + indexing + links (in the GSC UI, export the Links report; MCP calls while monthly quota is limited).
- AI-search readiness: `llms.txt`, schema, answer-first content, consistent entity data.

### You do (accounts, money, human identity)

- **Unlock the signing key** so docs commits can be signed (pending: daily log + Wave 1 draft + this plan).
- **Approve Wave 1** (all six pages, or Berlin + Netherlands first) and arrange **native proofreading** — Italian and Spanish especially.
- **Search Console UI:** Request indexing for the URLs above and re-check the Pages report after a few days. (MCP monthly quota is nearly spent until 2027-02-01.)
- **Google Business Profile (Durgapur):** create or claim, verify, complete every section. Add real clients' reviews only — never buy reviews.
- **Bing Places:** import from Google Business Profile.
- **Analytics:** enable Vercel Analytics in the Vercel dashboard, or give me a GA4 Measurement ID to add `gtag`. Without one, total visitors cannot be measured.
- **Email/SMTP:** fix Zoho booking notification auth (`smtp.zoho.in:465`, 535 auth failure) so enquiries are not lost.
- **YouTube:** confirm `@formiqstudio` is the official handle; make sure every social profile is the official one.
- **Backlinks & outreach:** own the accounts and send the messages — profile creation, client link asks, guest pitches, expert-quote answers. Never share passwords; use platform invites/manager access where possible.

---

## 3. Backlink plan (priority order)

### Tier 1 — Foundation profiles and citations (week 1–2)

Goal: 10–15 complete, genuine profiles. These mostly give nofollow links; their value is entity consistency, referral visits and easy discovery. Use the **same** name, URL, phone and description everywhere (section 5).

| Priority | Platform | Notes |
| --- | --- | --- |
| 1 | Google Business Profile | Durgapur address, service categories, hours, website link. Verify. Primary for local India and brand entity. |
| 1 | Bing Places for Business | Import from Google Business Profile; covers Bing/Copilot. |
| 1 | LinkedIn company page | Full description, website link, services, location. |
| 1 | YouTube | Confirm `@formiqstudio`, channel description, website link in profile and video descriptions. |
| 2 | Clutch | Free listing; real client reviews only (ask SIHM etc.). |
| 2 | GoodFirms | Free listing, services, portfolio. |
| 2 | DesignRush / Sortlist | Agency listings; select only genuine service categories. |
| 2 | Behance + Dribbble | Portfolio shots with a website link and credits. |
| 2 | Upwork / Contra agency profile | Genuine service profile linking to the site. |
| 3 | Product Hunt | Only if a real product is launched (e.g. a tool that actually exists). |
| 3 | India local listings | Justdial / IndiaMART / Sulekha only with real service details; Startup India / Udyam only if actually registered. |

**Rules:** complete 100% of the profile (logo, services, photos, description); no duplicate profiles; one consistent business name; no fake awards, badges, client logos or review counts.

### Tier 2 — Client and partner links (month 1–2, strongest value)

- **Real clients (e.g. SIHM Durgapur):** ask for a one-line testimonial and permission to either (a) be named on their site with a "Website by FormiqStudio" credit linking to https://www.formiqstudio.in or `/portfolio/websites`, or (b) use their name and results in a case study on our site. Only clients who actually gave permission — never invented names.
- **Clients' Google reviews:** a review request to every satisfied client after launch; link them from the site only when real.
- **Partners and suppliers:** hosting/software partner directories only where a genuine partner relationship exists; local business groups and founder's network — ask for relevant mentions where it makes sense.
- **Existing profile links the owner already has:** send the list or export GSC UI → Links → Top linking sites; I will audit and keep it current.

### Tier 3 — Content-driven links and PR (month 2–6, compounding)

- **Guest articles** on web design, Shopify, e-commerce and marketing blogs. Unique, useful articles by Shivay; author bio with one link. No paid "guest post 100 links" packages.
- **Expert commentary:** Connectively (formerly HARO), Qwoted, Featured.com, SourceBottle — answer journalist queries with short, practical quotes.
- **Podcasts/interviews:** remote-friendly web/Shopify/business podcasts; pitch the "building a remote studio from Durgapur for European clients" angle honestly.
- **Original resources:** our Europe cost guides and the Germany Shopify setup guide can be pitched to newsletters and roundups. Only publish data we actually have — no invented survey numbers.
- **Once native pages are live:** pitch German/French/Italian/Spanish business blogs and resource pages in the local language (after native proofreading).

**Anchor text mix:** mostly brand ("FormiqStudio"), some URL (`formiqstudio.in`), some natural descriptive phrases ("web design studio in Durgapur", "Shopify development for Germany"). Never use the same keyword anchor for every link.

### Never do

- Buy bulk links, PBNs or "1,000 backlinks" gigs; automated directory blasts; spam comments or forums; link-exchange schemes.
- Fake reviews, fake awards, fake "$X million/client" claims, or a fake local address for Berlin/München/Paris pages.
- Exact-match commercial anchors pointing from low-quality directories.
- Paid guest posts on unrelated sites (a paid link is a link scheme under Google's policies).

---

## 4. Tracking

- Keep a single backlinks sheet with: date, linking URL, target page, anchor, how it was earned (profile/client/guest/PR), dofollow/nofollow, live/indexed (Y/N), notes.
- Owner sends the GSC **Links** export (UI → Links → Export) every month; I reconcile it with the sheet, flag anything risky and suggest next targets.
- Review every link before we could ever list or vouch for it: relevant to design/dev/Shopify/business, readable content, real audience, no spam footprint.

---

## 5. Copy kit (paste into profiles and outreach)

### Brand facts (consistent everywhere)

- **Name:** FormiqStudio
- **Founder:** Shivay Sharma
- **Address:** Arrah Kalinagar, Durgapur, West Bengal 713212, India
- **Website:** https://www.formiqstudio.in
- **Email:** hello@formiqstudio.in · **Phone:** +91-8918349445 · **WhatsApp:** https://wa.me/919832078313
- **Hours:** Monday–Saturday, 10:00–19:00 IST (04:30–13:30 UTC) — calls in European mornings
- **Services:** web design and development, Shopify and e-commerce, marketplace management, mobile app development, AI agents and automation, brand identity, marketing and SEO
- **Published starting prices (EUR / GBP):** brand identity €3,500 / £3,000 (3–4 weeks); custom website €5,000 / £4,300 (4–6 weeks); Shopify / e-commerce €6,500 / £5,600 (5–8 weeks); design and development partner €1,800 / £1,550 per month, 30 days' notice. 50% at kick-off, 50% at launch.
- **Team (optional on profiles):** Swagata Mahtree (lead developer), Vishal Rajbhar (UX designer), K Chakraborty (project manager).

### One-liner (10 words)

> Independent design and development studio building fast websites and Shopify stores.

### Short bio (≈50 words)

> FormiqStudio is an independent design and development studio founded by Shivay Sharma. We design and build fast websites, Shopify stores, brand identities and AI automations for growing businesses in Europe, the UK, the US, the UAE and India. Fixed quotes, clear timelines and one senior team from strategy to launch.

### Medium bio (≈100 words)

> FormiqStudio is an independent design and development studio founded by Shivay Sharma and based remotely in Durgapur, India. We work with founders and marketing teams in Europe, the UK, the US, the UAE, India and Australia, designing and building fast, conversion-focused websites (from €5,000 / £4,300), Shopify stores (from €6,500 / £5,600), brand identities (from €3,500 / £3,000) and AI automations. Projects start with a free 30-minute call, run on fixed written quotes with clear milestones, and end with a handover where the client owns the domain, hosting, code and analytics. Starting prices are published and timelines are honest: websites in 4–6 weeks, Shopify stores in 5–8 weeks.

### Founder bio (for guest posts and interviews)

> Shivay Sharma is the founder of FormiqStudio, an independent design and development studio based in Durgapur, India. He works directly with clients across Europe, the US, the UAE and India on websites, Shopify stores, brand identity and AI automations, and writes about web costs, Shopify setup and practical SEO.

### Client outreach email (request a link or testimonial)

Subject: Quick favour — testimonial for your website?

> Hi [Name],
>
> Thank you again for working with FormiqStudio on [project]. I'm glad [specific real outcome, e.g. "the new site is live and easier to update"].
>
> If you're happy with the result, would you be open to either:
> 1. a one-line testimonial we can quote on our site (with your name and business), and
> 2. a small "Website by FormiqStudio" link in your website footer (optional)?
>
> If it's easier, a Google review would also help us a lot: [Google review short link].
>
> No pressure either way — and thanks for your time.
>
> Shivay Sharma, FormiqStudio
> hello@formiqstudio.in

### Guest post pitch email

Subject: Guest article idea for [Publication]: [specific title]

> Hi [Name],
>
> I'm Shivay, founder of FormiqStudio, a design and development studio working with European and UK clients. I read [specific recent article] and thought this could suit your readers:
>
> **"[working title]"** — [2–3 sentences on what it covers and why it is useful, e.g. "a plain-English breakdown of what a Shopify store in Germany actually needs: VAT, checkout, shipping and legal pages"].
>
> It would be original, written for your audience (no republished content), with one short author bio linking to formiqstudio.in. I can send an outline first or the full draft — happy to fit your guidelines.
>
> Thanks for considering it,
> Shivay Sharma · https://www.formiqstudio.in

---

## 6. What I need from the owner to start

1. Unlock the signing key → commit and push the docs (daily log, Wave 1 draft, this plan).
2. Wave 1: all six pages or Berlin + Netherlands first? Native proofreaders for Italian and Spanish — who are they?
3. Analytics: enable Vercel Analytics, or provide a GA4 Measurement ID.
4. Confirm the official YouTube handle `@formiqstudio` and send a list of every existing profile/backlink.
5. Google Business Profile status (created? verified?) and the Zoho SMTP fix.
6. Backlink help: create the Tier 1 profiles with the copy above, send the client reviews/link asks, and share the GSC Links report when available.
