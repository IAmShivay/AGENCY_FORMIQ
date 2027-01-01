/**
 * Answer-first SEO/GEO content blocks rendered by components/seo/PageSeoContent.tsx.
 * Kept separate from components so copy can be edited (and audited) without touching layout.
 *
 * House rules: British spelling, concrete numbers from lib/pricing.ts, real studio facts only,
 * question-style H2s, short paragraphs, inline internal links with descriptive anchors.
 */

export interface SeoTable {
  headers: string[];
  rows: string[][];
}

export interface SeoSection {
  heading: string;
  lead?: string;
  body?: string[];
  bullets?: string[];
  table?: SeoTable;
}

export interface SeoFaq {
  question: string;
  answer: string;
}

export interface SeoService {
  name: string;
  description: string;
  serviceType: string;
  areaServed?: string;
}

export interface SeoRelatedLink {
  href: string;
  label: string;
}

export interface SeoPageContentData {
  eyebrow: string;
  sections: SeoSection[];
  faqs: SeoFaq[];
  service?: SeoService;
  related?: SeoRelatedLink[];
}

export const PAGE_SEO_CONTENT: Record<string, SeoPageContentData> = {
  // ---------------------------------------------------------------- /services
  '/services': {
    eyebrow: '(05) Services in detail',
    sections: [
      {
        heading: 'What does FormiqStudio do?',
        lead: 'FormiqStudio is a design and development studio that plans, designs, builds and supports brands, websites, Shopify stores, mobile apps, AI agents and growth campaigns. You get one senior team from the first sketch to launch, a fixed quote before work starts, and pages built to be found in both Google and AI search.',
        body: [
          'We work with founders and marketing teams in the UK, Ireland, Germany, the Netherlands, France, Sweden, the US, Australia, the UAE and India. Most projects start with a website or a store, then grow into branding, SEO or automation as the business needs more.',
          'Because the same people design the pages, write the code and run the launch, nothing gets lost between a sales conversation and the build. You can <a href="/portfolio">see the finished work in our portfolio</a> or read how a project runs below.',
        ],
      },
      {
        heading: 'How much do your services cost?',
        lead: 'Every project is quoted as a fixed price after a free 30-minute call. The starting prices below are the same in every currency we invoice, with no exchange-rate surprises.',
        table: {
          headers: ['Service', 'From (GBP)', 'From (EUR)', 'From (AUD)', 'Typical timeline'],
          rows: [
            ['Brand identity', '£3,000', '€3,500', 'A$5,800', '3–4 weeks'],
            ['Custom website', '£4,300', '€5,000', 'A$8,200', '4–6 weeks'],
            ['Shopify / e-commerce store', '£5,600', '€6,500', 'A$10,700', '5–8 weeks'],
            ['Design & development partner', '£1,550 / month', '€1,800 / month', 'A$2,950 / month', 'Ongoing, 30 days’ notice'],
          ],
        },
        bullets: [
          '50% is due when the project starts and 50% at launch. There is no hourly billing after the quote is agreed.',
          'We invoice in GBP, EUR, USD, AED, AUD or INR. Indian invoices include 18% GST.',
          'The written quote covers scope, milestones and timeline, so you know exactly what is included before you pay anything.',
        ],
      },
      {
        heading: 'Which service should you start with?',
        lead: 'Most businesses need one of three things first. Pick the one that matches where you are now.',
        bullets: [
          'Launching or rebranding: start with a brand identity and a custom website. The identity usually takes 3–4 weeks, then the site follows in 4–6 weeks.',
          'Selling products online: start with a <a href="/shopify">Shopify store</a> built for the countries you ship to, with payments, shipping and tax set up properly. If you already sell on marketplaces, <a href="/ecommerce-marketplace">marketplace management</a> can run alongside it.',
          'Already getting enquiries but not enough: invest in <a href="/marketing">SEO, landing pages or paid campaigns</a>, or an <a href="/agents">AI agent</a> that answers enquiries when nobody is at a desk.',
          'Need an app or internal tool: a <a href="/mobile">mobile app</a> or web app such as a dashboard, booking system or CRM is scoped separately after a technical call.',
        ],
      },
      {
        heading: 'How does a project run from brief to launch?',
        lead: 'A typical website or e-commerce project has four stages. Each one ends with something you can open and approve, so there are no big reveals at the end.',
        bullets: [
          'Brief and fixed quote. Send the brief or book a call. Within 2–3 working days you get a written scope, a fixed price and a milestone plan.',
          'Design. We agree the structure and wireframes, then design the key pages. You review them in the browser, not as email attachments.',
          'Build. Development happens in weekly milestones on a staging link you can open at any time. Product data, payments and SEO are set up as we go.',
          'Launch and handover. We run the launch checklist, connect analytics and submit your sitemap. You get a walkthrough and 30 days of post-launch support.',
        ],
      },
      {
        heading: 'Who do you work with?',
        body: [
          'We are a small, senior studio based in Durgapur, India, working remotely with clients mainly in the UK, Europe, the US, Australia, the UAE and India. Calls are in English and scheduled to overlap with your working day. European mornings and Australian afternoons fit our 10:00–19:00 IST hours easily.',
          'Recent work includes <a href="/work/clearcrm">ClearCRM</a>, a WhatsApp-first CRM that cut first-response time by 80%, <a href="/work/luxehouse">LuxeHouse</a>, a furniture storefront with a live configurator, and <a href="/work/nullforge">NULLFORGE</a>, our own made-to-order desk gear brand. You can also browse <a href="/portfolio/websites">website case studies</a>, see our <a href="/europe">services for European brands</a> or read about <a href="/web-design-australia">working with Australian businesses</a>.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a custom website cost?',
        answer: 'Websites start at £4,300 (€5,000, A$8,200), which includes strategy, custom design, development, a CMS, SEO setup and 30 days of post-launch support. Shopify and e-commerce builds start at £5,600 (€6,500, A$10,700). You receive a fixed quote after a free 30-minute call.',
      },
      {
        question: 'How long does a project take?',
        answer: 'A brand identity takes 3–4 weeks, a marketing website 4–6 weeks and a Shopify store 5–8 weeks. Larger apps or multi-store rollouts are planned in milestones, with dates agreed in the proposal before work begins.',
      },
      {
        question: 'Do you work with clients in Europe and the UK?',
        answer: 'Yes. We work with businesses across the UK, Ireland, Germany, the Netherlands, France, Sweden and wider Europe, and we invoice in GBP or EUR. Our Europe page explains how we work with each market.',
      },
      {
        question: 'Do you work with clients in Australia?',
        answer: 'Yes. We work with businesses in Australia and invoice in AUD: websites from A$8,200, Shopify stores from A$10,700 and brand identity from A$5,800. Calls are booked between 14:30 and 19:00 AEST to fit Australian afternoons. Our Australia page explains local pricing and time zones.',
      },
      {
        question: 'Can you take over an existing website or Shopify store?',
        answer: 'Yes. We start with a short audit of what exists, keep what works and fix what does not. For migrations we map products, content and URLs so search rankings are protected with redirects.',
      },
      {
        question: 'How do payments work?',
        answer: '50% is due when the project starts and 50% at launch. We invoice in GBP, EUR, USD, AED, AUD or INR, and every quote is fixed in writing before work begins.',
      },
    ],
    service: {
      name: 'Design and development services',
      description: 'Brand identity, custom websites, Shopify stores, mobile apps, AI agents and growth marketing for growing businesses in Europe, the UK, the US, Australia, the UAE and India.',
      serviceType: 'Web design and development',
      areaServed: 'Europe, United Kingdom, United States, United Arab Emirates, India, Australia',
    },
    related: [
      { href: '/web', label: 'Web development' },
      { href: '/shopify', label: 'Shopify development' },
      { href: '/europe', label: 'Working with European brands' },
      { href: '/web-design-australia', label: 'Web design for Australia' },
      { href: '/portfolio', label: 'Portfolio and case studies' },
      { href: '/contact', label: 'Get a fixed quote' },
    ],
  },

  // ---------------------------------------------------------------- /web
  '/web': {
    eyebrow: '(04) Web development questions',
    sections: [
      {
        heading: 'What does a FormiqStudio website include?',
        lead: 'Every website is designed around your customers and handed over ready to rank. A standard build includes strategy and sitemap, custom page designs, front-end development in React and Next.js, a CMS your team can edit, on-page SEO, analytics and 30 days of support after launch.',
        body: [
          'We build marketing sites, corporate sites and web apps. Nothing is bought off a theme shelf: layouts are designed for your content and your buyers, then tested on real phones and slower connections before launch.',
          'If you also sell online, we usually quote a <a href="/shopify">Shopify store</a> instead, so products, tax, shipping and checkout sit on a platform built for retail.',
        ],
      },
      {
        heading: 'How much does a custom website cost?',
        lead: 'A custom marketing or corporate website starts at £4,300 (€5,000) with a typical timeline of 4–6 weeks. You get a fixed quote before work starts and pay 50% upfront, 50% at launch.',
        body: [
          'The final price depends on page count, how much content needs producing, which tools need integrating (CRM, HubSpot, booking systems, Stripe) and whether you need more than one language. You see the full breakdown in the proposal, not a vague day-rate estimate.',
        ],
        bullets: [
          'Included: strategy, wireframes, design, build, CMS, technical SEO, analytics and 30 days of post-launch support.',
          'Quoted separately: copywriting, stock or product photography, paid plugins and changes after launch.',
        ],
      },
      {
        heading: 'Which technologies do you use?',
        lead: 'We keep to a short, proven stack: React and Next.js for the front end, TypeScript throughout, a headless CMS or Supabase where it fits, and Vercel or a comparable edge host for speed.',
        body: [
          'Why that matters to you: pages load quickly, Google can read the content without waiting for client-side JavaScript, and the codebase stays easy for a small team to maintain. We also work with Webflow or WordPress when a client already runs on them and needs targeted improvements rather than a rebuild.',
        ],
      },
      {
        heading: 'Will my website rank on Google and appear in AI answers?',
        lead: 'We build the search foundations into every site instead of bolting them on at the end.',
        bullets: [
          'A self-referencing canonical, one clear H1 and an ordered H2/H3 outline on every page.',
          'JSON-LD structured data (Organization, Service, FAQ and Breadcrumb) rendered on the server.',
          'A sitemap, robots.txt rules that allow AI crawlers, and page titles and descriptions written for clicks.',
          'Core Web Vitals checked before launch and analytics that measure enquiries, not just visits.',
          'Optional llms.txt and answer-first copy when you want to be quoted by ChatGPT, Perplexity or Google AI Overviews.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long does a website take to build?',
        answer: 'Most marketing and corporate sites go live in 4–6 weeks from the kick-off call. Complex sites with several templates, integrations or translations take longer, with milestones agreed in the proposal.',
      },
      {
        question: 'Do you write the copy as well as the design?',
        answer: 'Design and development are always included. Copywriting can be included too, though many clients prefer to write product or sector copy themselves using the page structure we provide.',
      },
      {
        question: 'Will my website be mobile-friendly and fast?',
        answer: 'Yes. We design mobile-first, target Core Web Vitals scores in the green and test on real devices before launch.',
      },
      {
        question: 'Can you redesign an existing site without losing rankings?',
        answer: 'Yes. We audit your current pages, keep what already ranks, map old URLs to new ones with 301 redirects and submit the updated sitemap to Google Search Console.',
      },
    ],
    service: {
      name: 'Custom website development',
      description: 'Fast, accessible marketing websites and web apps designed and built with React, Next.js and TypeScript, with SEO and analytics from day one.',
      serviceType: 'Web design and development',
      areaServed: 'Europe, United Kingdom, United States, United Arab Emirates, India, Australia',
    },
    related: [
      { href: '/services', label: 'All services and pricing' },
      { href: '/portfolio/websites', label: 'Website case studies' },
      { href: '/web-design-uk', label: 'Web design for UK brands' },
      { href: '/europe', label: 'Working with European brands' },
      { href: '/contact', label: 'Get a fixed quote' },
    ],
  },

  // ---------------------------------------------------------------- /shopify
  '/shopify': {
    eyebrow: '(04) Shopify questions',
    sections: [
      {
        heading: 'What Shopify services does FormiqStudio provide?',
        lead: 'We build and improve Shopify stores that are ready to sell in the markets you ship to. That covers store strategy, custom theme design and development, product and collection setup, payments, shipping and tax, app integrations, speed work and conversion-focused product pages.',
        body: [
          'We work with new brands launching a first store and with established businesses moving from WooCommerce, Magento, Wix or a tangle of spreadsheets. Every build starts with a fixed scope and a free 30-minute call.',
        ],
        bullets: [
          'New Shopify store builds with a custom theme, not a bought template.',
          'Replatforming and migrations with products, customers, orders and SEO redirects.',
          'Shopify Markets setup for UK, EU and international pricing, currencies and languages.',
          'App and API integrations such as Klaviyo, reviews, subscriptions, ERP, CRM and accounting.',
          'Conversion improvements on product pages, cart and checkout.',
        ],
      },
      {
        heading: 'How much does a Shopify store cost?',
        lead: 'A custom Shopify store from FormiqStudio starts at £5,600 (€6,500), with a typical build time of 5–8 weeks. Half is due at kick-off and half at launch.',
        body: [
          'Price moves with the number of templates, the complexity of configurators or subscriptions, how much data needs migrating and how many markets or languages you need at launch. Theme edits and smaller fixes are quoted as a separate short project.',
        ],
      },
      {
        heading: 'Can you migrate my existing store to Shopify?',
        lead: 'Yes. Most migrations take 3–5 weeks depending on catalogue size.',
        bullets: [
          'We map products, variants, collections, customers and historical orders where needed.',
          'URLs are planned and redirected so your existing Google rankings survive the move.',
          'Payments, shipping zones, tax settings and email flows are checked before DNS switches over.',
        ],
      },
      {
        heading: 'Which Shopify apps and tools do you work with?',
        body: [
          'We stay deliberate about apps, because every one adds page weight and a monthly bill. Typical setups include Klaviyo or Shopify Email for email, Judge.me or Okendo for reviews, Shopify Subscriptions or Recharge for repeat orders, and Shopify Markets for multi-currency selling.',
          'For payments we configure Shopify Payments where available, plus PayPal, Klarna or local gateways such as iDEAL and SEPA for European buyers. If you sell in Germany, our <a href="/shopify-agency-germany">Shopify agency Germany</a> page covers VAT, invoices and German-language requirements in more detail.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long does a Shopify store take to launch?',
        answer: 'A custom build usually takes 5–8 weeks from kick-off, including design, development, product setup, apps, payments and testing. We agree milestones in writing before starting.',
      },
      {
        question: 'Should I use Shopify Plus?',
        answer: 'Only when the trade-offs justify the cost: high volume, custom checkout scripts, multi-store expansion or advanced B2B needs. For most growing brands, standard Shopify with Shopify Markets is enough.',
      },
      {
        question: 'Do you set up UK and EU shipping and taxes?',
        answer: 'Yes. We configure shipping zones, VAT and EU OSS-aware tax settings, and currency formatting for GBP and EUR. We recommend your accountant signs off tax registrations.',
      },
      {
        question: 'Can you improve an existing Shopify store instead of rebuilding it?',
        answer: 'Yes. We start with a short audit of speed, product pages and checkout friction, then quote the highest-impact fixes first.',
      },
    ],
    service: {
      name: 'Shopify store development',
      description: 'Custom Shopify theme design and development, migrations, app integrations, speed optimisation and conversion-focused storefronts for brands selling in Europe, the UK and beyond.',
      serviceType: 'E-commerce development',
      areaServed: 'Europe, United Kingdom, United States, United Arab Emirates, India, Australia',
    },
    related: [
      { href: '/shopify-agency-germany', label: 'Shopify agency for Germany' },
      { href: '/europe', label: 'Working with European brands' },
      { href: '/work/luxehouse', label: 'LuxeHouse storefront case study' },
      { href: '/portfolio/websites', label: 'Website and store case studies' },
      { href: '/contact', label: 'Get a fixed Shopify quote' },
    ],
  },

  // ---------------------------------------------------------------- /mobile
  '/mobile': {
    eyebrow: '(04) Mobile app questions',
    sections: [
      {
        heading: 'What kinds of mobile apps do you build?',
        lead: 'We design and build cross-platform apps for iOS and Android with React Native. Typical projects include booking and membership apps, marketplaces, field-team tools, and companion apps for Shopify stores or existing web platforms.',
        body: [
          'We handle product strategy, UX and UI design, API development, app store submission and the first round of post-launch improvements. You get one team from the first workshop to the release build.',
        ],
      },
      {
        heading: 'How long does a mobile app take to build?',
        lead: 'A focused MVP usually takes 6–10 weeks from kick-off. Every app is scoped individually because integrations drive most of the cost, and you receive a fixed milestone quote after a scoping call.',
        bullets: [
          'Discovery workshop and clickable prototype: 1–2 weeks.',
          'Core screens, API integration and analytics: 3–6 weeks.',
          'Beta testing, App Store and Google Play submission: 1–2 weeks.',
        ],
      },
      {
        heading: 'Do you handle App Store and Google Play submissions?',
        lead: 'Yes. We prepare the store listings, screenshots, privacy declarations and release builds, then manage the review submission and respond to any reviewer questions.',
        body: [
          'We recommend a short closed beta with real users before the public launch. It catches edge cases early and gives you reviews from day one instead of a silent release.',
        ],
      },
      {
        heading: 'Can you maintain the app after launch?',
        lead: 'Yes. We offer ongoing support for bug fixes, operating-system updates, performance work and new features, either as a monthly retainer or as small fixed-scope releases.',
        body: [
          'Code, design files and store accounts belong to you from the start, so you are never locked in. If you already have a development team, we can join for a specific module or add a second pair of hands for a release.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a mobile app cost?',
        answer: 'Every app is scoped individually because the backend, integrations and number of user roles drive most of the cost. After a scoping call you get a fixed milestone quote before any work begins.',
      },
      {
        question: 'Do you build for both iOS and Android?',
        answer: 'Yes. We build with React Native from one codebase, which keeps costs and maintenance lower, and test on both platforms before release.',
      },
      {
        question: 'Who owns the app code and design files?',
        answer: 'You do. Source code, design files and store accounts are transferred to you, and we hand over documentation at the end of the project.',
      },
      {
        question: 'Can you join an existing development team?',
        answer: 'Yes. We take on short engagements such as building a new feature, reviewing architecture or preparing a release, and work alongside your team in your tools.',
      },
    ],
    service: {
      name: 'Mobile app development',
      description: 'Cross-platform iOS and Android apps designed, built and launched with React Native, including UX, API integration and app store submission.',
      serviceType: 'Mobile app development',
      areaServed: 'Europe, United Kingdom, United States, United Arab Emirates, India, Australia',
    },
    related: [
      { href: '/services', label: 'All services and pricing' },
      { href: '/portfolio/applications', label: 'Application case studies' },
      { href: '/agents', label: 'AI agents and automation' },
      { href: '/contact', label: 'Scope your app' },
    ],
  },

  // ---------------------------------------------------------------- /marketing
  '/marketing': {
    eyebrow: '(04) Growth marketing questions',
    sections: [
      {
        heading: 'What digital marketing services do you offer?',
        lead: 'We run SEO, local SEO, Google Ads, Meta ads, email marketing and content strategy for small and mid-sized businesses. The aim is always the same: more qualified enquiries at a cost that makes sense, measured against revenue rather than vanity metrics.',
        body: [
          'Most clients start with an audit of their current traffic and leads, then a 90-day plan that focuses on the channels where buyers already have intent. You get one team for strategy and execution, so nobody hands you off to a junior account manager.',
        ],
      },
      {
        heading: 'How do you start with a new client?',
        lead: 'The first month is an audit and plan, not a blank retainer.',
        bullets: [
          'Week 1: analytics, Search Console, ads and website review, plus a short call with your sales team about what a good lead looks like.',
          'Week 2–3: a 90-day plan with target keywords, campaign structure, budgets and the pages that need fixing first.',
          'Week 4 onward: live work begins. You see progress in a shared dashboard and a plain-English monthly report.',
        ],
      },
      {
        heading: 'Do you optimise for AI search engines as well as Google?',
        lead: 'Yes. Our work includes generative engine optimisation (GEO): making sure AI assistants can read your site, understand your business and quote your pages accurately.',
        body: [
          'In practice that means allowing the main AI crawlers in robots.txt, publishing an llms.txt guide, adding JSON-LD for services and FAQs, writing answer-first pages and keeping your business details identical everywhere. We also follow our own advice: read our guide to <a href="/blog/get-found-in-ai-search-geo-guide-2026">getting found in AI search</a> or our <a href="/europe">European market pages</a>.',
        ],
      },
      {
        heading: 'How do you report results?',
        lead: 'One short report each month: leads and enquiries, cost per lead, organic clicks and rankings, and what we changed. No 40-slide decks.',
        body: [
          'We connect analytics, call tracking where relevant and Google Search Console to a shared dashboard. Every campaign has a primary number it is judged on, agreed in the 90-day plan so nobody moves the goalposts.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much do you charge for SEO or ads management?',
        answer: 'Retainers are scoped after the audit. A senior design and development partner plan starts at £1,550 (€1,800) per month, and marketing retainers are quoted against the channels and volume agreed in the 90-day plan.',
      },
      {
        question: 'How long before SEO shows results?',
        answer: 'Most sites see early movement in Search Console within 4–8 weeks and meaningful traffic growth after 3–6 months. Technical fixes and conversion changes usually show up faster.',
      },
      {
        question: 'Do you run paid ads as well as organic campaigns?',
        answer: 'Yes: Google Search, Shopping and Performance Max, plus Meta campaigns for demand generation. We only recommend ads when the landing page can convert and the numbers can cover the spend.',
      },
      {
        question: 'Do you work with businesses outside India?',
        answer: 'Yes. We work with businesses across the UK, Europe, the US, Australia, the UAE and India, and schedule calls to overlap with your working hours.',
      },
    ],
    service: {
      name: 'Digital marketing and SEO',
      description: 'SEO, local SEO, Google Ads, Meta ads, email marketing and content strategy for growing businesses, with transparent reporting and fixed monthly scopes.',
      serviceType: 'Digital marketing',
      areaServed: 'Europe, United Kingdom, United States, United Arab Emirates, India, Australia',
    },
    related: [
      { href: '/portfolio/ads-seo', label: 'Ads and SEO case studies' },
      { href: '/blog/get-found-in-ai-search-geo-guide-2026', label: 'Guide to AI search visibility' },
      { href: '/europe', label: 'European market services' },
      { href: '/contact', label: 'Request a marketing audit' },
    ],
  },

  // ---------------------------------------------------------------- /agents
  '/agents': {
    eyebrow: '(04) AI agent questions',
    sections: [
      {
        heading: 'What can an AI agent do for your business?',
        lead: 'An AI agent handles the repetitive conversations and paperwork that slow a team down: answering WhatsApp or website enquiries, qualifying leads, drafting quotes and support replies from your own documents, extracting order details and compiling internal reports.',
        body: [
          'We build agents that sit inside the tools you already use, such as WhatsApp Business, your CRM, email or a small internal dashboard. They are designed to save hours every week, not to impress in a demo. For an example of a WhatsApp-first sales product, see our <a href="/work/clearcrm">ClearCRM case study</a>.',
        ],
      },
      {
        heading: 'How do you build an agent that is safe to use?',
        lead: 'The model is the easy part. Most of the work goes into grounding, approvals and testing.',
        bullets: [
          'Answers are grounded in your documents and product data, with a clear fallback when the agent is unsure.',
          'Anything that commits money, stock or legal terms waits for a person to approve it in one click.',
          'Every conversation and action is logged, and we run a test set of real questions before go-live.',
          'We add guardrails for language, banned claims and escalation so the agent hands over to your team when it should.',
        ],
      },
      {
        heading: 'Which models and tools do you use?',
        body: [
          'We choose models per job rather than per trend: Claude and OpenAI models for conversation and drafting, open-source models when cost or in-house hosting matters, the WhatsApp Cloud API for messaging, and n8n, Make or custom services for workflow automation.',
          'Data lives in your accounts. We can host on your cloud or in the EU where data residency is a requirement, and we document where every piece of data goes.',
        ],
      },
      {
        heading: 'How long does an AI automation project take and what does it cost?',
        lead: 'A single workflow automation usually takes 1–2 weeks. A full agent with approvals, dashboards and testing takes 4–8 weeks. We quote a fixed price after a scoping call.',
        body: [
          'The sensible way to start is a small pilot on one workflow, such as after-hours WhatsApp replies or quote drafting. If it saves time, we expand it. If it does not, you have lost a few weeks, not a year of budget, and the workflow is still yours.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Will the AI make things up?',
        answer: 'We reduce that risk by grounding answers in your own content, routing uncertain questions to a human, requiring approval for sensitive actions and testing against real questions before launch.',
      },
      {
        question: 'Can you work with our existing WhatsApp or CRM setup?',
        answer: 'Yes. We integrate with the WhatsApp Cloud API and most common CRMs and helpdesks. If you already have a WhatsApp Business number, we can usually keep it.',
      },
      {
        question: 'Where is our data stored?',
        answer: 'In your own cloud and vendor accounts, under your control. We can discuss EU hosting and data-processing terms before the project starts.',
      },
      {
        question: 'Can we start with something small?',
        answer: 'Yes. Most clients begin with one workflow as a two-to-three-week pilot, measure the hours saved, and only then decide what to automate next.',
      },
    ],
    service: {
      name: 'AI agents and workflow automation',
      description: 'Custom AI agents for WhatsApp and web enquiries, lead qualification, document handling and internal reporting, built with human approvals and audit logs.',
      serviceType: 'AI automation',
      areaServed: 'Europe, United Kingdom, United States, United Arab Emirates, India, Australia',
    },
    related: [
      { href: '/work/clearcrm', label: 'ClearCRM case study' },
      { href: '/services', label: 'All services and pricing' },
      { href: '/web', label: 'Web applications' },
      { href: '/contact', label: 'Discuss an AI pilot' },
    ],
  },

  // ---------------------------------------------------------------- /ecommerce-marketplace
  '/ecommerce-marketplace': {
    eyebrow: '(05) Marketplace questions',
    sections: [
      {
        heading: 'Which marketplaces do you manage?',
        lead: 'We manage seller accounts on Amazon, Flipkart and Meesho, from account setup and catalogue structure to advertising, pricing and returns. It is hands-on operations work done by the same team that builds e-commerce websites.',
        body: [
          'Marketplace selling rewards tidy catalogues and quick responses. We take over the weekly routine, fix what suppresses listings and build the reporting your team needs to see which products actually make money after fees and returns.',
        ],
      },
      {
        heading: 'What does marketplace management include?',
        bullets: [
          'Account setup, brand registry support and category approvals.',
          'Product listings, variation mapping, titles, bullets, keywords and image guidelines.',
          'Catalogue hygiene: fixing suppressed listings, pricing errors and inventory mismatches.',
          'Sponsored ads and promotions, with spend reviewed against margin every week.',
          'Returns, reconciliation and review monitoring.',
          'Monthly reporting on sales, fees, returns and advertising cost.',
        ],
      },
      {
        heading: 'How is marketplace work priced?',
        lead: 'Marketplace management is a monthly retainer scoped by SKU count, order volume and the number of platforms. You get a fixed monthly scope after a short audit of your current accounts.',
        body: [
          'If you are launching from scratch, we quote a one-off setup project for listings and account configuration, then an ongoing plan once sales begin to move.',
        ],
      },
      {
        heading: 'Can you build a Shopify store to run alongside marketplaces?',
        lead: 'Yes, and it is usually the right long-term structure. Marketplaces bring volume; your own store protects margin and customer data.',
        body: [
          'We can build a <a href="/shopify">Shopify store</a> that uses the same product content and photography as your marketplace listings, with your own payments, shipping rules and email flows. One set of assets, two channels.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you help with Amazon Brand Registry?',
        answer: 'Yes. We guide you through the eligibility checks, trademark requirement and application steps, then use Brand Registry tools to protect listings and improve content.',
      },
      {
        question: 'How long does it take to launch on a marketplace?',
        answer: 'An account and first listings can be live in 1–2 weeks. A full catalogue with variations, A+ content and ads usually takes 4–6 weeks depending on product count.',
      },
      {
        question: 'Can you fix suppressed or rejected listings?',
        answer: 'Yes. We diagnose the policy or catalogue issue, correct the listing and appeal where needed. This is one of the most common reasons sellers contact us.',
      },
      {
        question: 'Do you need full access to our seller account?',
        answer: 'We work with user-level access rather than your main password, sign an NDA before access is shared, and remove our users when the engagement ends.',
      },
    ],
    service: {
      name: 'E-commerce marketplace management',
      description: 'Amazon, Flipkart and Meesho account management: catalogue setup, listing optimisation, advertising, returns and reporting.',
      serviceType: 'E-commerce marketplace management',
      areaServed: 'India, United Arab Emirates, United Kingdom',
    },
    related: [
      { href: '/shopify', label: 'Shopify store development' },
      { href: '/portfolio/ads-seo', label: 'Ads and SEO case studies' },
      { href: '/services', label: 'All services and pricing' },
      { href: '/contact', label: 'Ask for a marketplace audit' },
    ],
  },

  // ---------------------------------------------------------------- /about
  '/about': {
    eyebrow: '(07) About the studio',
    sections: [
      {
        heading: 'Where is FormiqStudio based and who do you work with?',
        lead: 'FormiqStudio is based in Durgapur, West Bengal, India, and works remotely with clients in the UK, Ireland, Germany, the Netherlands, France, Sweden, the US, Australia, the UAE and India. The studio was founded by Shivay Sharma and stays deliberately small: the people you meet on the first call are the people who do the work.',
        body: [
          'Calls are in English and scheduled to overlap with your working day; European mornings and Australian afternoons fit our 10:00–19:00 IST hours comfortably. Quotes and invoices are issued in EUR, GBP, USD, AED, AUD or INR, so you are not exposed to exchange-rate surprises.',
        ],
      },
      {
        heading: 'How is FormiqStudio different from a larger agency?',
        lead: 'A larger agency gives you a sales team, an account manager and a delivery team. We give you the delivery team directly.',
        bullets: [
          'Fixed quotes agreed before work starts, with no hourly surprises.',
          'A senior designer and developer on every project, not a handover to juniors.',
          'Weekly milestones on a staging link you can open at any time.',
          '30 days of post-launch support included on website builds.',
          'Your code, domains, ad accounts and analytics stay in your name.',
        ],
      },
      {
        heading: 'What kinds of businesses do you work with?',
        lead: 'We work with owner-led businesses and marketing teams who need a site, store or product that performs, without a six-month agency process.',
        bullets: [
          'E-commerce and D2C brands launching or replatforming a Shopify store.',
          'SaaS and service businesses that need a clearer website and steady lead flow.',
          'Professional services firms building authority in a region or niche.',
          'Education, healthcare and local businesses competing for local search and AI answers.',
        ],
      },
      {
        heading: 'Do you sign NDAs and work inside client accounts?',
        body: [
          'Yes. We sign NDAs before detailed briefs are shared and work inside your accounts wherever possible: your Shopify store, Google Ads, Meta Business Manager, Search Console and hosting. When a project ends, you keep the code, design files and every account.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Who founded FormiqStudio?',
        answer: 'Shivay Sharma founded FormiqStudio and leads the studio as a full-stack developer. You can meet the wider team on the team page.',
      },
      {
        question: 'What are your working hours?',
        answer: 'Monday to Saturday, 10:00–19:00 IST (04:30–13:30 UTC). We schedule calls to overlap with UK, European, UAE and US mornings.',
      },
      {
        question: 'Can we meet in person?',
        answer: 'We work remotely with clients in Europe, the US, the UAE and across India. If you are visiting West Bengal, we are happy to arrange a meeting in Durgapur in advance.',
      },
      {
        question: 'What happens if we need changes after launch?',
        answer: 'Website builds include 30 days of post-launch support for fixes and small tweaks. After that, changes are quoted as a short fixed project or covered by a monthly partner plan from £1,550 (€1,800).',
      },
    ],
    related: [
      { href: '/team', label: 'Meet the team' },
      { href: '/services', label: 'Services and pricing' },
      { href: '/portfolio', label: 'Portfolio' },
      { href: '/contact', label: 'Contact the studio' },
    ],
  },

  // ---------------------------------------------------------------- /team
  '/team': {
    eyebrow: '(02) The people behind the work',
    sections: [
      {
        heading: 'Who leads the work at FormiqStudio?',
        lead: 'Four people run the studio day to day. You will speak to the same people from the first call to the launch handover.',
        bullets: [
          'Shivay Sharma, founder and full-stack developer. Runs the studio, leads technical architecture and writes most of the code that ships.',
          'Swagata Mahtree, lead developer. Builds and reviews the front end and back end, from Next.js sites to Shopify themes.',
          'Vishal Rajbhar, UX designer. Turns briefs into wireframes, page layouts and design systems that developers can build without guesswork.',
          'K Chakraborty, project manager. Keeps milestones, client feedback and launch checklists moving so projects finish when we said they would.',
        ],
      },
      {
        heading: 'How does the team work together?',
        body: [
          'A project is staffed with a designer, a developer and a project manager. The designer and developer review every page together before it reaches you, which is why there are fewer rounds of feedback than you may be used to.',
          'You get a staging link updated weekly, a short written progress note and one point of contact. We do not use account managers to relay messages: if a question is technical, the developer answers it.',
          'Every project ends with a handover pack: repository access, design files, account logins and a walkthrough video, so the work never depends on one person still being available.',
        ],
      },
      {
        heading: 'Where is the team based, and which time zones do you cover?',
        body: [
          'The studio is in Durgapur, West Bengal, India. We work with businesses across the UK, Europe, the US, Australia, the UAE and India, and schedule calls inside your working hours.',
          'Our day runs 10:00–19:00 IST, which overlaps with European mornings from 04:30 UTC. For US clients we book late-afternoon slots IST, for UAE and India we can usually meet the same day, and for Australia calls are booked between 14:30 and 19:00 AEST to fit Australian afternoons.',
          'Because everyone works from one studio, questions do not cross time zones internally. When you email on a Monday morning in London or Berlin, you usually have an answer before your afternoon; when a US client sends feedback overnight, we pick it up first thing in the morning IST.',
        ],
      },
      {
        heading: 'Do you bring in specialists for larger projects?',
        body: [
          'Sometimes. For bigger builds we bring in trusted copywriters, photographers, translators and paid-media specialists. They are briefed by us and work under our project manager, so you still have one team and one invoice. For German, French or Dutch storefronts we work with native-language reviewers to check product and legal copy before launch.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I speak to the person building my project?',
        answer: 'Yes. The developer and designer working on your project join the kick-off call and the review sessions, so you are never talking through a middle layer.',
      },
      {
        question: 'Who owns the code and design files?',
        answer: 'You do, once the final invoice is paid. We transfer repositories, design files and account ownership and keep a handover document for your records.',
      },
      {
        question: 'Are you hiring?',
        answer: 'We occasionally look for designers and developers who like small teams and fixed deadlines. Open roles appear on the careers page, or you can send a short portfolio through the contact page.',
      },
      {
        question: 'How do we start working with the team?',
        answer: 'Send a brief through the contact page or book a free 30-minute call. We reply within one working day and follow up with a fixed scope and quote within 2–3 working days.',
      },
    ],
    related: [
      { href: '/about', label: 'About the studio' },
      { href: '/services', label: 'Services and pricing' },
      { href: '/careers', label: 'Careers' },
      { href: '/contact', label: 'Contact the team' },
    ],
  },

  // ---------------------------------------------------------------- /contact
  '/contact': {
    eyebrow: '(04) Before you send a brief',
    sections: [
      {
        heading: 'What happens after you send an enquiry?',
        lead: 'You get a reply from a person, not an automated sales sequence. Here is the path from first message to kick-off.',
        bullets: [
          'We reply within one working day (Monday–Saturday, 10:00–19:00 IST) with any clarifying questions.',
          'You get a free 30-minute call to talk through goals, scope and budget. No pitch deck.',
          'Within 2–3 working days you receive a written proposal with scope, timeline and a fixed price.',
          'If it looks right, we book a kick-off date and invoice the first 50%. Work starts that week.',
        ],
      },
      {
        heading: 'What should you include in your brief?',
        lead: 'The more context you share, the more useful the first reply will be. A short paragraph is enough to start.',
        bullets: [
          'What you sell or do, and who buys from you.',
          'The countries you sell in and the currency you invoice in.',
          'Links to your current website, store or social profiles, plus two or three sites you like.',
          'Must-have integrations (CRM, payments, ERP, booking system, email tool).',
          'Your target launch date and a realistic budget range.',
        ],
      },
      {
        heading: 'How do quotes and payments work?',
        lead: 'Every quote is fixed for the agreed scope. You pay 50% at kick-off and 50% at launch, with no hourly billing after the quote is signed.',
        body: [
          'We invoice in GBP, EUR, USD, AED, AUD or INR. Indian invoices include 18% GST. Domains, hosting, third-party licences and ad spend are billed separately at cost, and we tell you about them upfront so there are no surprises.',
        ],
      },
      {
        heading: 'Where do you work with clients?',
        body: [
          'We work with businesses across the UK, Ireland, Germany, the Netherlands, France, Sweden and wider Europe, plus the US, Australia, the UAE and India. Calls are scheduled to overlap with your working day.',
          'If you are in Europe, our <a href="/europe">Europe page</a>, <a href="/web-design-uk">UK web design page</a> and <a href="/shopify-agency-germany">Germany Shopify page</a> explain local pricing, VAT and market specifics. For Australia, see our <a href="/web-design-australia">Australia web design page</a>.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How quickly will I hear back?',
        answer: 'Within one working day, Monday to Saturday, 10:00–19:00 IST. If you send a brief on Sunday, expect a reply on Monday.',
      },
      {
        question: 'Is the first call really free?',
        answer: 'Yes. It is a 30-minute call to understand your goals and decide whether we are a good fit. You leave with a clear view of scope and budget even if you do not choose us.',
      },
      {
        question: 'Can you sign an NDA before we share details?',
        answer: 'Yes. Send your NDA with the enquiry or ask us for a simple mutual one-page NDA. We work inside client accounts every week and treat access responsibly.',
      },
      {
        question: 'What if I only need a small fix instead of a full project?',
        answer: 'Tell us what is broken or slow. When capacity allows, we quote small improvements on a Shopify store or website as a short fixed-scope project.',
      },
    ],
    related: [
      { href: '/services', label: 'Services and pricing' },
      { href: '/europe', label: 'European market services' },
      { href: '/web-design-uk', label: 'Web design for the UK' },
      { href: '/shopify-agency-germany', label: 'Shopify agency Germany' },
    ],
  },

  // ---------------------------------------------------------------- /portfolio
  '/portfolio': {
    eyebrow: '(02) Reading the work',
    sections: [
      {
        heading: 'What is in the FormiqStudio portfolio?',
        lead: 'The portfolio collects websites, SaaS products, e-commerce stores, brand identities and growth campaigns the studio has designed, built or run. Each entry is written up as a case study with the brief, the approach and, where available, the results.',
        bullets: [
          '<a href="/portfolio/websites">Website case studies</a>: corporate sites, stores and web platforms built with Next.js, React and Shopify.',
          '<a href="/portfolio/applications">Application case studies</a>: web and mobile apps, dashboards and internal tools.',
          '<a href="/portfolio/design">Design case studies</a>: brand identity, UI/UX and packaging work.',
          '<a href="/portfolio/creatives">Creative work</a>: social creatives, video, print and campaign assets.',
          '<a href="/portfolio/ads-seo">Ads and SEO campaigns</a>: paid media and organic search results.',
        ],
      },
      {
        heading: 'Which case studies are worth reading first?',
        lead: 'If you want to understand how we think, start with these three.',
        body: [
          '<a href="/work/clearcrm">ClearCRM</a> shows a client product from first flow diagram to launch: a WhatsApp-first CRM with an AI reply assistant that cut first-response time by 80% and saves teams more than 15 hours a week. <a href="/work/luxehouse">LuxeHouse</a> is a self-initiated furniture store concept with a live configurator and a back office for stock and invoices, built in eight weeks. <a href="/work/nullforge">NULLFORGE</a> is our own made-to-order desk gear brand, with a live design studio and AR preview built in Next.js and Three.js.',
        ],
      },
      {
        heading: 'How do we write our case studies?',
        body: [
          'Every case study follows the same honest structure: what the client needed, what we built and how we built it, then what changed. Concept and self-initiated projects are clearly labelled as such, because a concept should be judged on its craft, not mistaken for a client commission.',
          'Where a client is under NDA or the numbers are not ours to publish, we say less and describe the work instead. If you want to talk to a reference in your sector, ask us on the first call and we will arrange it where our clients agree.',
          'Each case study links to the service behind it, so once you have read how a project was built you can check what a similar engagement includes and what it costs. If you would like to see work from a specific sector that is not published here, ask on the first call and we will share what we can.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are all the projects client commissions?',
        answer: 'No. The portfolio mixes client work with studio projects such as NULLFORGE and LuxeHouse. Each case study is labelled so you know which is which.',
      },
      {
        question: 'Can you share more references or a private deck?',
        answer: 'Yes. On a first call we can share additional work and, with our clients permission, put you in touch with a reference in a similar sector.',
      },
      {
        question: 'Which project is closest to what I need?',
        answer: 'Tell us what you are building and we will point you to the most relevant case study and explain how the approach would adapt to your market.',
      },
    ],
    related: [
      { href: '/portfolio/websites', label: 'Website case studies' },
      { href: '/services', label: 'Services and pricing' },
      { href: '/work/clearcrm', label: 'ClearCRM case study' },
      { href: '/contact', label: 'Start a project' },
    ],
  },

  // ---------------------------------------------------------------- portfolio hubs
  '/portfolio/websites': {
    eyebrow: '(02) About these website projects',
    sections: [
      {
        heading: 'What website projects are featured here?',
        lead: 'These are websites, storefronts and web platforms FormiqStudio designed and built: corporate and exporter sites, gaming platforms, SaaS CRMs, marketplaces and D2C stores. Each case study covers the brief, the build and the outcome in plain English.',
        body: [
          'Most are built with Next.js, React and TypeScript, with Shopify powering the stores that sell physical products. Every project starts with a fixed scope and quote, runs on weekly milestones and ends with a live walkthrough and documented handover.',
        ],
      },
      {
        heading: 'Which industries and platforms do you cover?',
        bullets: [
          'E-commerce and D2C storefronts on Shopify and custom Next.js builds.',
          'B2B and export businesses that need a credible English-language site for international buyers.',
          'SaaS platforms and internal dashboards with authentication, payments and admin tools.',
          'Gaming, marketplace and content platforms that handle accounts, transactions and security.',
          'Established WordPress or Webflow sites that need targeted fixes rather than a rebuild.',
        ],
      },
      {
        heading: 'How much does a website project cost?',
        lead: 'A custom marketing or corporate website starts at £4,300 (€5,000) and typically takes 4–6 weeks. A custom Shopify store starts at £5,600 (€6,500) and takes 5–8 weeks.',
        body: [
          'The final quote depends on page count, content production, integrations and languages. You can see what is included on the <a href="/web">web development page</a>, or read about <a href="/europe">how we work with European clients</a>.',
        ],
      },
      {
        heading: 'What happens after a website launches?',
        lead: 'Launch is the start of a site’s working life, not the end of the project. Handover is planned from week one so your team is never locked out of its own website.',
        body: [
          'Before launch we test the site on real phones, check Core Web Vitals, proofread every page and make sure forms reach the right inbox. Then we hand over in your name: the domain, hosting (usually Vercel or your existing provider), source code repository, CMS logins and analytics accounts. You get a recorded video walkthrough, a short written guide and 30 days of post-launch support for fixes and small adjustments.',
          'After that, you can maintain the site yourself, ask us for a small fixed-scope change, or take an ongoing monthly partner plan from £1,550 (€1,800) that covers updates, new pages, speed checks and holiday cover. For shops, the same handover covers product data, payment providers and shipping settings. Either way, nothing is held hostage: if you ever move to another developer, the code and accounts go with you.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are the websites in these case studies live?',
        answer: 'Where a client site is public, the case study links to it. Some platforms sit behind logins or were built for private use, so there is no public link.',
      },
      {
        question: 'Can you rebuild a site like these for our business?',
        answer: 'Yes. Tell us which case study is closest to your needs and we will map the scope, timeline and fixed price to your content and market.',
      },
      {
        question: 'Do you handle SEO when redesigning a website?',
        answer: 'Yes. Redirects, canonicals, structured data and sitemaps are part of every rebuild, so existing rankings are protected and new pages are ready to index.',
      },
    ],
    service: {
      name: 'Website design and development',
      description: 'Custom websites, storefronts and web platforms designed and built in-house with Next.js, React and Shopify.',
      serviceType: 'Website design and development',
      areaServed: 'Europe, United Kingdom, United States, United Arab Emirates, India, Australia',
    },
    related: [
      { href: '/web', label: 'Web development services' },
      { href: '/shopify', label: 'Shopify development services' },
      { href: '/services', label: 'Pricing and timelines' },
      { href: '/contact', label: 'Start a website project' },
    ],
  },

  '/portfolio/applications': {
    eyebrow: '(02) About these application projects',
    sections: [
      {
        heading: 'What applications are featured here?',
        lead: 'This section collects web and mobile applications FormiqStudio designed and built: dashboards, booking and booking-adjacent tools, internal operations platforms and customer-facing apps. Each entry explains the problem, the build and the result.',
        body: [
          'We build with React and Next.js on the web and React Native for iOS and Android, with Node.js, Supabase or MongoDB behind them. The goal is always a tool your team and customers can use on day one, not a demo that needs another year of work.',
        ],
      },
      {
        heading: 'How do you scope an application build?',
        lead: 'Every app starts with a short discovery phase: who uses it, what the core workflow is and what can wait for version two.',
        bullets: [
          'Discovery and clickable prototype so you can test the workflow before code is written.',
          'A milestone plan with fixed prices per phase, starting with the smallest useful release.',
          'Weekly staging builds, automated checks and a private beta before public launch.',
          'Handover with source code, documentation and a walkthrough for your team.',
        ],
      },
      {
        heading: 'Do you support applications after launch?',
        lead: 'Yes. We offer monthly support for bug fixes, monitoring, operating-system updates and new features, or smaller fixed-scope releases when you need them.',
        body: [
          'If you already have a development team, we can join for a specific module or review. For an example of a longer product build, read the <a href="/work/clearcrm">ClearCRM case study</a> or see our <a href="/mobile">mobile app development</a> services.',
        ],
      },
      {
        heading: 'Which technologies do you build applications with?',
        lead: 'We choose tools that are quick to build with and easy for another developer to pick up later, not whichever framework is trending.',
        body: [
          'Our default web stack is Next.js and React with TypeScript, Node.js on the server, and PostgreSQL, Supabase or MongoDB for data. For mobile we use React Native so one codebase ships to iOS and Android. Payments, messaging and AI features are added through established providers rather than built from scratch, and every choice is written into the technical handover document.',
          'ClearCRM, for example, runs on Next.js and TypeScript with MongoDB, RTK Query on the client, the WhatsApp Cloud API for messaging and an AI assistant built with Claude. LuxeHouse uses React and TypeScript with an Express API, MongoDB, Cashfree for payments and Cloudinary for images. When a project needs a different tool, we say why in the proposal.',
          'You own the repositories, cloud accounts and third-party keys. We set them up under your organisation from day one, so there is no migration to arrange at handover and nothing stops you bringing the work in-house later.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you build native apps or cross-platform?',
        answer: 'We usually build cross-platform with React Native, one codebase for iOS and Android. We add native modules when a feature needs device-level access.',
      },
      {
        question: 'Who owns the source code?',
        answer: 'You do, once the final invoice is paid. Repositories and third-party accounts are transferred to your organisation with a handover document.',
      },
      {
        question: 'Can you join an existing product team?',
        answer: 'Yes. We take on focused engagements such as a new module, a performance rescue or a release build, and work in your tools and rituals.',
      },
    ],
    service: {
      name: 'Web and mobile application development',
      description: 'Custom web and mobile applications, dashboards and internal tools designed and built with React, Next.js and React Native.',
      serviceType: 'Application development',
      areaServed: 'Europe, United Kingdom, United States, United Arab Emirates, India, Australia',
    },
    related: [
      { href: '/mobile', label: 'Mobile app development' },
      { href: '/work/clearcrm', label: 'ClearCRM case study' },
      { href: '/agents', label: 'AI agents and automation' },
      { href: '/contact', label: 'Scope your application' },
    ],
  },

  '/portfolio/creatives': {
    eyebrow: '(02) About these creative projects',
    sections: [
      {
        heading: 'What creative work do you produce?',
        lead: 'This section covers social creatives, short-form video edits, print collateral, packaging and campaign asset sets produced for brands and campaigns. Each project is shown with the brief it was made for and the channels it was built to run on.',
        body: [
          'Creative work is produced alongside our design and development projects, so the assets share the same brand system as the website and store. That keeps a campaign looking consistent from the homepage to a 9:16 story.',
        ],
      },
      {
        heading: 'How do you keep creative work on-brand?',
        bullets: [
          'Every batch starts from the brand guidelines or a short style direction agreed in writing.',
          'Two rounds of revisions are included for each batch, with feedback consolidated in one place.',
          'Templates are provided for recurring formats so your team can keep posting after handover.',
          'Final files are exported for each channel: 1:1, 4:5 and 9:16 for social, CMYK PDF for print.',
        ],
      },
      {
        heading: 'Can you match our existing brand guidelines?',
        lead: 'Yes. Share your brand book, fonts and logo files. If there are gaps, we fill them with a short addendum rather than inventing a new look.',
        body: [
          'If you do not have guidelines yet, our <a href="/portfolio/design">design case studies</a> show how we build an identity system from scratch, usually in 3–4 weeks and from £3,000 (€3,500).',
        ],
      },
      {
        heading: 'What do you need from us to start a creative project?',
        lead: 'The more you share at the start, the fewer revision rounds it takes. We can work from a short brief even if your brand files are incomplete.',
        body: [
          'Send your logo files, brand guidelines if you have them, product or service information, any photos or videos we can use, and the channels the assets are for. If a shoot is needed, we can brief a photographer and direct it alongside your team. If you already know what is working and what is not, tell us that too: examples you like, examples you do not, and the call to action each piece should drive.',
          'We reply with a short plan covering the formats, quantities, timeline and fixed price. Once agreed, you get a shared folder with drafts, two revision rounds per batch and final exports in the right sizes for each platform. Turnaround depends on the number of assets and how fast feedback comes back, and we put both dates in writing before work starts. Source files are handed over with the final invoice, so your team or another agency can keep working with them.',
          'If you are planning a launch or a seasonal campaign, tell us the live date first. We work backwards from it and agree which assets matter most, so the most important pieces are approved before the deadline rather than after it.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many revision rounds are included?',
        answer: 'Two rounds of revisions are included per batch. If the direction changes after that, we quote additional rounds as a small fixed add-on before starting them.',
      },
      {
        question: 'Do you shoot photography or video as well?',
        answer: 'We direct shoots and brief trusted production partners, then handle editing and exports in-house. For many brands a half-day product shoot is enough to feed a quarter of content.',
      },
      {
        question: 'Can you supply assets for every channel?',
        answer: 'Yes. We export each design in the sizes the platforms need, with safe zones checked for vertical video and print files prepared in CMYK.',
      },
    ],
    service: {
      name: 'Creative production',
      description: 'Social creatives, short-form video, print collateral, packaging and campaign asset sets produced on-brand for every channel.',
      serviceType: 'Creative design',
      areaServed: 'Europe, United Kingdom, United States, United Arab Emirates, India, Australia',
    },
    related: [
      { href: '/portfolio/design', label: 'Design case studies' },
      { href: '/services', label: 'Services and pricing' },
      { href: '/marketing', label: 'Growth marketing services' },
      { href: '/contact', label: 'Brief a creative project' },
    ],
  },

  '/portfolio/ads-seo': {
    eyebrow: '(02) About these growth campaigns',
    sections: [
      {
        heading: 'What campaign work is shown here?',
        lead: 'These case studies cover Meta ads, Google Ads and SEO campaigns, with the strategy, the creative and the results we can publish. For each one we show what the measurable objective was and what changed in the numbers.',
        body: [
          'Paid and organic work run together on most accounts: ads find the message that converts, SEO and content keep the traffic coming after the budget stops. We keep reporting to the metrics your business cares about, usually qualified enquiries or revenue rather than impressions.',
        ],
      },
      {
        heading: 'Which channels do you manage?',
        bullets: [
          'Google Search, Shopping and Performance Max campaigns.',
          'Meta (Facebook and Instagram) lead-generation and e-commerce campaigns.',
          'Technical and on-page SEO, content plans and local SEO with Google Business Profile.',
          'Landing pages and conversion rate improvements so ad spend is not wasted on a weak page.',
        ],
      },
      {
        heading: 'How do you measure and report performance?',
        lead: 'Every campaign has a primary metric agreed before launch, tracked on a shared dashboard and explained in a short monthly report.',
        body: [
          'That usually means cost per qualified lead, return on ad spend or organic clicks and rankings from Google Search Console. We also track form fills, calls and WhatsApp enquiries so the picture reflects real sales conversations. Read more on the <a href="/marketing">digital marketing page</a>.',
        ],
      },
      {
        heading: 'What happens in the first month of a campaign?',
        lead: 'The first month is about getting the foundations right, so budget is not spent learning things you should already know.',
        body: [
          'We start by checking what you already have: Google Analytics 4, Search Console, ad account history, past leads and how enquiries are handled. For local campaigns we also check your Google Business Profile. We agree one primary metric, such as cost per qualified lead or return on ad spend, and set up conversion tracking on forms, calls and WhatsApp before any budget goes live. All accounts stay in your ownership.',
          'Then we look at the landing page. If it is slow, unclear or missing proof, we fix that first or build a dedicated page, because advertising a weak page just pays for more bouncing. Campaigns launch in small tests with clear creative variations, and you get a written monthly summary of what was spent, what it produced and what we are changing next.',
          'If the numbers do not support the channel at your budget, we say so in the first month rather than spending until the contract runs out. That is easier for everyone than reporting on clicks that never turn into enquiries.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is a sensible starting budget for paid ads?',
        answer: 'For most local or niche B2B campaigns, a test budget of about £500–£1,000 per month in ad spend is a sensible start, separate from management fees. We will tell you honestly if the numbers cannot work.',
      },
      {
        question: 'How long before SEO shows results?',
        answer: 'Early movement usually appears within 4–8 weeks, with meaningful growth after 3–6 months. Technical fixes and conversion changes can show up sooner.',
      },
      {
        question: 'Do you lock clients into long contracts?',
        answer: 'No. Retainers are month to month with 30 days notice, so we have to keep earning the work.',
      },
    ],
    service: {
      name: 'Paid media and SEO management',
      description: 'Google Ads, Meta ads, technical SEO, content and local search campaigns measured against leads and revenue.',
      serviceType: 'Digital marketing',
      areaServed: 'Europe, United Kingdom, United States, United Arab Emirates, India, Australia',
    },
    related: [
      { href: '/marketing', label: 'Digital marketing services' },
      { href: '/blog/get-found-in-ai-search-geo-guide-2026', label: 'AI search visibility guide' },
      { href: '/services', label: 'Pricing and timelines' },
      { href: '/contact', label: 'Request a campaign audit' },
    ],
  },

  '/portfolio/design': {
    eyebrow: '(02) About these design projects',
    sections: [
      {
        heading: 'What design projects are featured here?',
        lead: 'These projects cover brand identity, UI/UX design and packaging: logos, wordmarks, colour and type systems, interface design and shelf-ready packaging for small and growing brands.',
        body: [
          'Design at FormiqStudio is meant to be used. Every identity comes with guidelines and practical templates, so your team can create a social post, a proposal or a page layout without coming back to ask what shade of blue to use.',
        ],
      },
      {
        heading: 'What does a brand identity project include?',
        lead: 'A brand identity takes 3–4 weeks and starts at £3,000 (€3,500). It covers the strategy, the visual system and the tools to apply it.',
        bullets: [
          'A short discovery workshop: audience, positioning, tone of voice and competitors.',
          'Logo and wordmark routes, with two directions presented and one refined.',
          'Colour palette, typography, logo variations and usage rules.',
          'Brand guidelines, social and packaging starter templates, and source files.',
        ],
      },
      {
        heading: 'What do you hand over at the end?',
        body: [
          'You receive editable source files (Figma, Illustrator or both), exported SVG, PNG and PDF assets, a brand guidelines PDF and fonts information. Ownership transfers to you on final payment, so you can share the system with any printer, developer or designer.',
        ],
      },
      {
        heading: 'How does a brand identity project run from start to finish?',
        lead: 'A brand identity takes three to four weeks and moves through four short stages, each with something concrete for you to react to.',
        body: [
          'Week one is discovery: a workshop or structured call covering your audience, positioning, competitors and taste, followed by a written brief you approve. We share moodboards before presenting routes so we are not designing in a vacuum. Weeks two and three are design: we explore directions internally, then present two considered logo and identity routes in context, on a website, a social post and a printed piece, and refine the direction you choose.',
          'The final week is application and handover: the finished palette, type system, logo variations, guidelines and templates are put together and walked through with your team. Two revision rounds are included at each stage, so feedback stays focused. Packaging projects follow the same rhythm, with print-ready artwork and a printer check at the end. If your brand already exists and needs modernising rather than replacing, we scope a refresh around the elements worth keeping.',
          'Every project starts from a fixed quote after a free 30-minute call, with 50% due at kick-off and 50% at launch, in GBP, EUR, USD, AED, AUD or INR.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you refresh an existing brand instead of starting over?',
        answer: 'Yes. A brand refresh keeps the equity you already have and modernises the logo, type, colours and templates around it. It is usually faster and cheaper than a full rebrand.',
      },
      {
        question: 'Do you design packaging for print?',
        answer: 'Yes. We design shelf-ready packaging, prepare print-ready artwork with the correct bleed and dielines, and coordinate with your printer to check proofs.',
      },
      {
        question: 'How many logo concepts do you present?',
        answer: 'We present two considered directions rather than ten disposable ones, then refine the route you choose. That keeps the quality high and the timeline predictable.',
      },
    ],
    service: {
      name: 'Brand identity and product design',
      description: 'Brand identity, UI/UX and packaging design with guidelines and templates your team can apply.',
      serviceType: 'Design',
      areaServed: 'Europe, United Kingdom, United States, United Arab Emirates, India, Australia',
    },
    related: [
      { href: '/services', label: 'Services and pricing' },
      { href: '/portfolio/creatives', label: 'Creative work' },
      { href: '/portfolio/websites', label: 'Website case studies' },
      { href: '/contact', label: 'Start a design project' },
    ],
  },

  // ---------------------------------------------------------------- work pages
  '/work/nullforge': {
    eyebrow: '(02) About this studio project',
    sections: [
      {
        heading: 'What is NULLFORGE?',
        lead: 'NULLFORGE is our own made-to-order desk gear brand: desk mats, keyboards, mice and full desk setups that customers design themselves, preview on their own desk and approve before anything is made. It is a studio project, built by the same team that builds client stores.',
        body: [
          'The store runs on Next.js, TypeScript, Three.js, model-viewer, GSAP and Zustand, with prices shown in rupees, US dollars and pounds for buyers outside India. We built it because custom gear usually means a vague enquiry form, a long email thread and a print that only becomes clear when it arrives.',
        ],
      },
      {
        heading: 'How does the live design studio work?',
        bullets: [
          'Artwork, size and finish update the product preview as you choose them, so what you see is what gets made.',
          'On desktop, a true-size 3D mat can be rotated to check the layout and print quality.',
          'On a phone, AR places the mat on your real desk so you can judge scale and colour in the room.',
          'Nothing goes into production until the customer approves a proof, one piece at a time.',
        ],
      },
      {
        heading: 'What can e-commerce brands learn from NULLFORGE?',
        body: [
          'Configurators cut the pre-sales email back-and-forth: customers arrive at checkout already knowing what they want. AR lowers returns because expectations are set before delivery. And proof-before-production builds trust on made-to-order products where a mistake is expensive for both sides.',
          'If you sell made-to-order furniture, signage, clothing or printed products, many of the same patterns apply to your <a href="/shopify">Shopify store</a> or custom storefront. You can see how we approached a furniture configurator in the <a href="/work/luxehouse">LuxeHouse case study</a>.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is NULLFORGE a client project?',
        answer: 'No. NULLFORGE is FormiqStudio own brand and product, designed and built in-house as a working lab for e-commerce features such as configurators, AR previews and proof approval.',
      },
      {
        question: 'Can you build a product configurator for our store?',
        answer: 'Yes. We build configurators for Shopify or custom Next.js storefronts. Scope depends on how many options, rules and price calculations are involved, and we quote a fixed price after a short call.',
      },
      {
        question: 'Does the AR preview work on iPhone and Android?',
        answer: 'Yes. The 3D and AR preview is built with model-viewer, which supports AR on modern iOS and Android phones. Devices without AR fall back to a rotatable 3D view.',
      },
    ],
    related: [
      { href: '/shopify', label: 'Shopify store development' },
      { href: '/web', label: 'Custom web development' },
      { href: '/portfolio/websites', label: 'Website case studies' },
      { href: '/contact', label: 'Discuss a configurator' },
    ],
  },

  '/work/luxehouse': {
    eyebrow: '(02) About this concept build',
    sections: [
      {
        heading: 'What is LuxeHouse?',
        lead: 'LuxeHouse is a self-initiated concept storefront, product configurator and back office for a premium furniture brand. It was designed and built end to end in eight weeks with React, TypeScript, Express, MongoDB, Cashfree and Cloudinary.',
        body: [
          'The idea came from watching premium furniture makers sell beautifully in a showroom and awkwardly online: custom orders in WhatsApp threads, invoices typed by hand, and a catalogue that is really just a folder of photos. LuxeHouse shows what the online version should feel like.',
        ],
      },
      {
        heading: 'What can shoppers do on the LuxeHouse storefront?',
        bullets: [
          'Browse by room rather than by product code, with full-bleed photography that shows each piece where it will live.',
          'Configure fabric, finish and size with a live preview and price update before enquiring.',
          'Hand the configured piece to the sales team on WhatsApp when they would rather talk than check out.',
          'Use the whole experience comfortably on a phone, where most furniture browsing starts.',
        ],
      },
      {
        heading: 'What sits behind the storefront?',
        body: [
          'One dashboard covers orders, stock, the gallery and GST invoicing, with invoices generated automatically instead of retyped. The result is a store that behaves like a showroom visit and a back office that does not need a spreadsheet to survive.',
          'LuxeHouse is a concept, clearly labelled as such, and lives at furniture.formiqstudio.in. If you are planning a real retail build, our <a href="/shopify">Shopify development</a> page and <a href="/europe">European market pages</a> explain how we adapt these ideas for a commercial store.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is LuxeHouse a real client brand?',
        answer: 'No. LuxeHouse is a self-initiated concept project the studio designed and built to show how we would approach premium furniture e-commerce. It is not a client commission.',
      },
      {
        question: 'Can you build something similar for our store?',
        answer: 'Yes. A configurator or custom theme with this level of interaction is scoped individually. Book a call with the pieces you sell and the options customers choose between, and we will come back with a fixed price and timeline.',
      },
      {
        question: 'Could a configurator like this work on Shopify?',
        answer: 'Yes. We build custom Shopify themes and can implement product configurators, live pricing and WhatsApp handoff within Shopify, or as a stand-alone Next.js storefront when the interaction needs more freedom.',
      },
    ],
    related: [
      { href: '/shopify', label: 'Shopify store development' },
      { href: '/portfolio/websites', label: 'Website case studies' },
      { href: '/europe', label: 'European market services' },
      { href: '/contact', label: 'Start a store project' },
    ],
  },

  '/work/clearcrm': {
    eyebrow: '(02) About this client project',
    sections: [
      {
        heading: 'What is ClearCRM?',
        lead: 'ClearCRM is a multi-workspace CRM built for small teams that sell on WhatsApp. It combines a visual flow builder for WhatsApp conversations, an AI reply assistant and a pipeline that runs from the first message to a paid invoice. We designed and built it with the client over 12 weeks.',
        body: [
          'The team was paying for several tools to do one job and none of them spoke WhatsApp, where their customers actually were. The product replaced that stack with one place to manage leads, conversations, payments and GST invoices, built with Next.js, TypeScript, MongoDB, the WhatsApp Cloud API, Claude and RTK Query.',
        ],
      },
      {
        heading: 'How does ClearCRM use AI?',
        lead: 'AI drafts, people decide.',
        bullets: [
          'Claude drafts replies to common questions and scores new leads, so the team can prioritise the hottest conversations.',
          'Agents approve, edit or override every drafted message in one tap before it is sent.',
          'Conversations stay linked to the lead and the pipeline, so context is never lost between shifts.',
        ],
      },
      {
        heading: 'What results did ClearCRM see?',
        body: [
          'ClearCRM cut first-response time to new leads by 80% and saves teams more than 15 hours every week by removing copy-paste between tools. Each customer team gets its own workspace with roles and permissions, priced per workspace rather than per seat.',
          'If your sales team runs on WhatsApp and spreadsheets, we can build a similar custom workflow through our <a href="/agents">AI automation</a> and <a href="/web">web application</a> services.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long did the ClearCRM build take?',
        answer: 'The build ran for 12 weeks from discovery to launch, covering product design, full-stack development, WhatsApp integration and the AI reply assistant.',
      },
      {
        question: 'Can you integrate WhatsApp Cloud API for our business?',
        answer: 'Yes. We set up the WhatsApp Cloud API, build the flows that match how your team works, and connect conversations to your CRM or our custom dashboard.',
      },
      {
        question: 'Is ClearCRM available to other companies?',
        answer: 'ClearCRM is a client product. If you want something similar for your team, talk to us about a custom build or an AI automation pilot and we will scope it from your workflow.',
      },
    ],
    related: [
      { href: '/agents', label: 'AI agents and automation' },
      { href: '/web', label: 'Web development' },
      { href: '/portfolio/applications', label: 'Application case studies' },
      { href: '/contact', label: 'Discuss a similar build' },
    ],
  },
};

export type SeoPagePath = keyof typeof PAGE_SEO_CONTENT;
