import type { SeoRelatedLink, SeoSection } from './page-content';

/**
 * Editorial copy for blog category and tag archives, rendered by the taxonomy routes
 * (app/(routes)/blog/category/[category] and app/(routes)/blog/tag/[tag]).
 *
 * House rules: British spelling, concrete numbers, no filler, question-style H2s.
 * Every indexable tag (two or more posts) gets its own copy here; single-post tags
 * fall back to a short template and are marked noindex on the page.
 */

export interface TaxonomyContent {
  /** Display label used in metadata. */
  label: string;
  /** 1–2 sentence intro shown under the H1. */
  intro: string;
  sections: SeoSection[];
  related: SeoRelatedLink[];
}

/* ------------------------------------------------------------------ Categories */

export const CATEGORY_CONTENT: Record<string, TaxonomyContent> = {
  'digital-marketing': {
    label: 'Digital marketing',
    intro:
      'Practical guides to SEO, paid ads, social media and getting found in AI search, written in plain English for owners and managers who would rather see the numbers than the buzzwords.',
    sections: [
      {
        heading: 'What do we cover in digital marketing?',
        lead: 'Digital marketing is how people find your business online, decide to trust it and get in touch. For most small and mid-sized companies that comes down to five things: a site that loads quickly and answers real questions, a complete Google Business Profile, one or two paid channels that pay for themselves, content that earns search traffic over time, and tracking that shows which of those is working.',
        body: [
          'The articles in this category focus on decisions you can act on this month: what a realistic budget looks like, how to read a cost per lead, which keywords matter for a local service business and how to tell a good agency from a convincing one. We write from our own work as a studio in Durgapur, India, serving clients in India, the UK, Europe, the US and the UAE, so the examples are ones we have actually seen.',
          'If you are new to marketing, start with the local search and SEO guides. If you already spend money on ads, the Google Ads, Facebook Ads and landing page articles will be more useful.',
        ],
      },
      {
        heading: 'Where should a small business start?',
        lead: 'Almost every small business should fix the free basics before paying for traffic. In our experience this order saves the most money.',
        bullets: [
          'Claim and complete your Google Business Profile with the right category, service area, opening hours, real photos and a steady flow of honest reviews.',
          'Make sure your website loads in under three seconds on a phone, says what you do above the fold and gives visitors one obvious way to call, message or book.',
          'Add a simple measurement layer: Google Analytics 4, Search Console and a tracked phone number or WhatsApp link, so you know which enquiries came from where.',
          'Choose one paid channel where your buyers already look — Google Search for urgent demand, Meta ads for local awareness or new products — and run it long enough to read the numbers.',
          'Publish useful answers to the questions customers ask before they buy. A handful of good articles beats twenty thin posts.',
        ],
      },
      {
        heading: 'How should a small business measure marketing?',
        lead: 'Vanity metrics feel good and pay nothing. Likes, follower counts and impressions without reach tell you very little about whether the phone rings.',
        body: [
          'We look at qualified enquiries first: calls, form fills, WhatsApp messages and booked calls from people who fit your customer. From there, cost per qualified lead, conversion rate and follow-up time explain most of the story. Attribution is never perfect. A buyer who sees a Facebook ad, searches your name and then calls you is not a single-channel customer. Use the numbers to compare months and channels, not to pretend you know exactly which click caused the sale.',
          'GA4 and Search Console are free and worth installing properly. If you run paid ads, add conversion tracking on the thank-you page and on call clicks. If you sell online, check that revenue tracking works before you increase spend.',
        ],
      },
      {
        heading: 'Can a small business get found in AI search?',
        lead: 'Yes, and most of the work overlaps with good SEO. ChatGPT, Perplexity, Gemini and Google AI Overviews build answers from pages they can read and trust.',
        body: [
          'In practice that means letting AI crawlers read your site, serving your key copy and prices in plain HTML, adding structured data such as Organization, Service and FAQPage, and writing pages that answer real questions clearly. Reviews and consistent business details around the web matter too. Our <a href="/blog/get-found-in-ai-search-geo-guide-2026">guide to getting found in AI search</a> walks through the steps in order.',
          'If you would rather someone did it for you, our <a href="/marketing">marketing and SEO service</a> covers audits, content and campaigns, and our <a href="/portfolio/ads-seo">ads and SEO case studies</a> show how we report on the work.',
        ],
      },
    ],
    related: [
      { href: '/marketing', label: 'Marketing and SEO services' },
      { href: '/portfolio/ads-seo', label: 'Ads and SEO case studies' },
      { href: '/blog/get-found-in-ai-search-geo-guide-2026', label: 'Guide to getting found in AI search' },
      { href: '/europe', label: 'Working with European brands' },
      { href: '/contact', label: 'Book a free 30-minute call' },
    ],
  },

  'web-development': {
    label: 'Web development',
    intro:
      'How modern websites are planned, designed, built and looked after: what things cost, how long they take and where quality actually shows up.',
    sections: [
      {
        heading: 'What goes into a well-built business website?',
        lead: 'A website is three things working together: a clear message, a design that guides people to the next step, and code that loads fast and is easy to find in search.',
        body: [
          'The message starts with who the site is for and what they need to decide. From there we map a small number of page types — home, service, about, case study, contact and a few proof pages — and agree a sitemap before any design starts.',
          'Design is tested on real phones, not just a large laptop screen. Most visitors arrive from a search result or a social ad, on a phone, and leave within seconds if the page is slow or the offer is unclear. Development is where that becomes real: clean semantic HTML, meaningful headings, responsive images, accessible forms and structured data so search engines and AI tools can understand each page.',
          'We build on Next.js and React for bespoke sites, Shopify for product brands and a lightweight CMS where a team prefers to edit pages visually. You own the code, domain, hosting and analytics when we hand over.',
        ],
      },
      {
        heading: 'How much does a website cost in 2026?',
        lead: 'Quotes for the same one-paragraph brief can come back ten times apart. The difference is almost always scope, custom design and whether the quote includes search setup and post-launch support.',
        table: {
          headers: ['What you need', 'From (GBP)', 'From (EUR)', 'Typical timeline'],
          rows: [
            ['Brand identity', '£3,000', '€3,500', '3–4 weeks'],
            ['Custom website', '£4,300', '€5,000', '4–6 weeks'],
            ['Shopify / e-commerce store', '£5,600', '€6,500', '5–8 weeks'],
            ['Design and development partner', '£1,550 / month', '€1,800 / month', 'Ongoing, 30 days’ notice'],
          ],
        },
        body: [
          'Every FormiqStudio project is quoted as a fixed price in writing before work starts, with 50% due at kick-off and 50% at launch. The <a href="/services">services page</a> lists what each package includes, and our guide to <a href="/blog/web-design-agency-cost-europe-2026">web design agency costs in Europe</a> breaks down the wider market.',
        ],
      },
      {
        heading: 'How long does a website build take?',
        lead: 'Most custom marketing websites take four to six weeks from kick-off. Shop builds take five to eight. The biggest cause of delay is waiting for content and feedback, not the build itself.',
        bullets: [
          'Week 1: kick-off, page plan, sitemap, content checklist and access to your domain and hosting.',
          'Weeks 2–3: design of the home page and key templates, reviewed live on desktop and phone.',
          'Weeks 3–5: build in weekly milestones, CMS setup, content entry and integrations.',
          'Week 5: SEO checks, structured data, analytics, cookie consent and speed testing.',
          'Week 6: final testing on real devices, launch, training walkthrough and handover.',
        ],
      },
      {
        heading: 'Why do speed and accessibility matter for search and sales?',
        lead: 'Fast pages earn more clicks, more enquiries and better rankings. Accessible pages are easier for everyone to use, and in more places now required by law.',
        body: [
          'Google uses Core Web Vitals — loading speed, responsiveness and visual stability — as a page experience signal. Visitors feel the same things more directly: every extra second of load time costs conversions, especially on mobile data.',
          'Accessibility is not only a legal requirement in more places. Buttons that work by keyboard, forms with proper labels and text with enough contrast help every visitor. Since June 2025 the European Accessibility Act has applied to a range of consumer-facing online services across the EU, including e-commerce, so planning for it at design time is cheaper than retrofitting later.',
        ],
      },
    ],
    related: [
      { href: '/web', label: 'Web development service' },
      { href: '/shopify', label: 'Shopify development' },
      { href: '/portfolio/websites', label: 'Website case studies' },
      { href: '/services', label: 'Services and pricing' },
      { href: '/contact', label: 'Get a fixed quote' },
    ],
  },

  'e-commerce': {
    label: 'E-commerce',
    intro:
      'Guides to launching and growing an online store: Shopify compared with other platforms, what a build costs and what changes when you sell across borders.',
    sections: [
      {
        heading: 'What does an online store need to sell?',
        lead: 'A store needs three layers: a product page that answers questions and makes buying easy, a checkout that takes the payment methods local customers use, and a back end that keeps stock, orders and tax straight.',
        body: [
          'The storefront gets the attention, but most of the numbers come from the details: product photography that shows scale and texture, copy that explains who the product is for, clear delivery times and returns, a cart that remembers people, and email or WhatsApp flows for abandoned carts, order updates and repeat purchases.',
          'Underneath, the plumbing matters just as much: payment gateways, shipping zones, tax settings, invoicing and analytics that show which products and channels actually make money.',
        ],
      },
      {
        heading: 'Shopify, a marketplace or a custom store?',
        lead: 'Most product brands ask us this first. The honest answer depends on how you sell and where you want to be in two years.',
        table: {
          headers: ['Route', 'Best for', 'Watch out for'],
          rows: [
            ['Shopify', 'Brands that want a reliable checkout, low maintenance and multi-currency selling across markets', 'App fees add up; unusual logic needs careful scoping'],
            ['Marketplaces (Amazon, Flipkart, Meesho)', 'Reach and quick first sales, especially in India and the UAE', 'Fees, platform rules and little control over the customer relationship'],
            ['Custom storefront (Next.js)', 'Unusual catalogues, configurators or wholesale portals', 'Higher build cost and ongoing development'],
          ],
        },
        body: [
          'For most growing product brands, Shopify is the lower-risk choice, and our own store builds start at £5,600 or €6,500. Marketplaces can sit alongside it. See how we <a href="/ecommerce-marketplace">manage marketplace accounts</a> for sellers in India.',
        ],
      },
      {
        heading: 'What changes when you sell into Europe?',
        lead: 'Selling across borders adds four practical layers: language, tax, payment and shipping.',
        bullets: [
          'Language and tone: translated product pages, checkout and emails reviewed by a native speaker. Germany in particular expects German text and locally familiar legal pages.',
          'VAT and invoicing: prices shown to consumers include VAT, and cross-border sales may need separate registrations, the EU One Stop Shop scheme or an EU fulfilment partner.',
          'Payments: offer the methods your chosen market uses, such as iDEAL in the Netherlands, Klarna and PayPal in Germany, or cards and wallets in the UK.',
          'Shipping and returns: clear delivery times, tracked carriers shoppers recognise and a returns process that is easy to find and follow.',
        ],
        body: [
          'Our <a href="/shopify-agency-germany">Shopify agency Germany</a> page covers the legal pages and VAT rules for German stores in more detail.',
        ],
      },
      {
        heading: 'How much does an e-commerce store cost and how long does it take?',
        lead: 'A custom Shopify build from FormiqStudio starts at £5,600 (€6,500) and normally takes five to eight weeks. Larger catalogues, configurators and ERP integrations cost more.',
        body: [
          'That includes a custom theme, product and collection setup, payments, shipping and tax settings for your markets, conversion-focused product and checkout pages, and launch support. Half is paid at kick-off and half at launch. Our article on <a href="/blog/shopify-agency-cost-uk-2026">Shopify agency costs in the UK</a> explains what influences the quote and where brands overspend.',
          'If you are not sure whether you need a Shopify build or a custom platform, book a free 30-minute call and we will tell you honestly which route fits your catalogue.',
        ],
      },
    ],
    related: [
      { href: '/shopify', label: 'Shopify development' },
      { href: '/shopify-agency-germany', label: 'Shopify agency for Germany' },
      { href: '/ecommerce-marketplace', label: 'Marketplace management' },
      { href: '/blog/shopify-agency-cost-uk-2026', label: 'Shopify agency costs in the UK' },
      { href: '/contact', label: 'Talk through your store' },
    ],
  },

  design: {
    label: 'Design',
    intro:
      'Notes on brand identity, interface design and design systems: how to look distinct, stay consistent and make design decisions that help the business.',
    sections: [
      {
        heading: 'What makes a brand look credible online?',
        lead: 'Credibility comes from consistency. The same logo, colours and type on a website, an invoice, a social post and a shopfront tells customers there is one real business behind all of it.',
        body: [
          'Start with the basics done properly: a logo that works at small sizes, one or two typefaces, a small colour palette with accessible contrast, and simple rules for photography and tone of voice. A brand guideline does not need to be a hundred pages; it needs to be clear enough that a new hire, printer or developer can apply it without guessing.',
          'Interfaces follow the same logic. Design the states people actually meet: hover, focus, loading, empty, error and success. A dropdown that looks right closed but breaks when opened costs more trust than a plain one that works.',
        ],
      },
      {
        heading: 'How does design affect conversion?',
        lead: 'Design does not convert on its own. Clear offers, fast pages and obvious next steps convert; design makes those things easy to notice.',
        bullets: [
          'Give every screen one primary action, styled so it is the first thing visitors see.',
          'Keep body text readable: enough size, line height and contrast for a phone in daylight.',
          'Use white space to separate ideas instead of adding boxes and lines.',
          'Show proof near the decision point: reviews, outcomes and real examples.',
        ],
      },
    ],
    related: [
      { href: '/portfolio/design', label: 'Design portfolio' },
      { href: '/services', label: 'Brand identity service' },
      { href: '/contact', label: 'Start a design project' },
    ],
  },

  technology: {
    label: 'Technology',
    intro:
      'Plain-English explainers on the tools changing how websites, stores and small businesses work, from AI assistants and automation to Core Web Vitals.',
    sections: [
      {
        heading: 'Which technologies are worth a small business’s attention?',
        lead: 'New tools are only worth adopting when they remove a real bottleneck: missed calls, slow quotes, repetitive data entry or lost leads.',
        body: [
          'An AI assistant that answers common questions and books appointments can save hours a week for a busy clinic or showroom. Automation between a form, a spreadsheet and a CRM stops enquiries slipping through. What rarely pays is buying tools before the process is clear.',
          'Start with one workflow that costs you time or money every week. Write down the steps, measure how long they take, then automate the most repetitive part. Keep a person in the loop where a wrong answer would damage trust.',
        ],
      },
      {
        heading: 'How do AI search and automation change SEO?',
        lead: 'AI answers add a new surface to be found on. The basics of search still decide whether you appear there.',
        body: [
          'Fast, crawlable pages with clear headings and structured data are what answer engines quote. Automated chat and content tools help once your core pages are right; they do not fix a site that search engines cannot read. Our <a href="/blog/get-found-in-ai-search-geo-guide-2026">guide to getting found in AI search</a> shows a sensible order of work, and our <a href="/agents">AI agents service</a> covers practical automation.',
        ],
      },
    ],
    related: [
      { href: '/agents', label: 'AI agents and automation' },
      { href: '/blog/get-found-in-ai-search-geo-guide-2026', label: 'GEO guide for 2026' },
      { href: '/marketing', label: 'Marketing and SEO' },
    ],
  },
};

/* ------------------------------------------------------------------ Tags */

export const TAG_CONTENT: Record<string, TaxonomyContent> = {
  'local-business': {
    label: 'Local business',
    intro:
      'Practical advice for shops, clinics, salons, trades and service businesses that want more local customers without wasting money on marketing that never reaches their area.',
    sections: [
      {
        heading: 'How does a local business win customers online?',
        lead: 'Local buyers usually find you in one of three places: Google Maps, a search result or a social feed. Showing up well in all three is mostly about being consistent and easy to contact.',
        body: [
          'Start with your Google Business Profile. Complete every field, pick the most accurate primary category, add real photos of the premises and team, and ask happy customers for reviews after the job. Reviews that mention the service and the area help you appear for nearby searches.',
          'Then make sure your website backs it up. Put the town and service in the page title, show a phone number and map, list your opening hours and add LocalBusiness schema. Our <a href="/blog/why-every-local-business-kolkata-needs-website-2026">guide for Kolkata businesses</a> and the <a href="/blog/facebook-ads-local-businesses-complete-guide-beginners">Facebook Ads starter guide</a> go deeper.',
        ],
      },
    ],
    related: [
      { href: '/blog/google-my-business-optimization-rank-1-google-maps', label: 'Google Business Profile guide' },
      { href: '/blog/facebook-ads-local-businesses-complete-guide-beginners', label: 'Facebook Ads for local businesses' },
      { href: '/marketing', label: 'Local marketing services' },
    ],
  },

  'local-seo': {
    label: 'Local SEO',
    intro:
      'How to rank in Google Maps and local search results without tricks: your Google Business Profile, on-page basics, reviews and consistent business details.',
    sections: [
      {
        heading: 'What actually moves local rankings?',
        lead: 'Three things carry most of the weight: relevance, distance and prominence. You cannot change where a searcher stands, but you can sharpen relevance and build prominence.',
        bullets: [
          'Complete your Google Business Profile and keep your name, address and phone number identical everywhere they appear.',
          'Create a page for each main service and mention the areas you serve in natural sentences, not stuffed lists.',
          'Collect reviews steadily, reply to every one and mention the service in your reply.',
          'Add LocalBusiness or ProfessionalService schema so search engines can connect the details.',
          'Get listed in a handful of trusted local directories and trade bodies.',
        ],
        body: [
          'Our <a href="/blog/google-my-business-optimization-rank-1-google-maps">Google Business Profile guide</a> walks through the settings step by step. For the bigger picture, read <a href="/blog/how-to-get-more-google-reviews-business-ethically">how to get more Google reviews without gaming the rules</a>.',
        ],
      },
    ],
    related: [
      { href: '/blog/google-my-business-optimization-rank-1-google-maps', label: 'Google Business Profile guide' },
      { href: '/blog/how-to-get-more-google-reviews-business-ethically', label: 'Getting Google reviews ethically' },
      { href: '/marketing', label: 'SEO and marketing services' },
    ],
  },

  india: {
    label: 'India',
    intro:
      'Notes on pricing, platforms and marketing for Indian businesses, from a studio based in West Bengal that works with clients in India and abroad.',
    sections: [
      {
        heading: 'What should an Indian business expect from a website in 2026?',
        lead: 'Prices in India range from a few thousand rupees for a template to several lakh for a custom platform. The right budget depends on what the site has to do.',
        body: [
          'If you only need a credible page with your services, hours and a WhatsApp button, a simple build is enough. If you want to rank for competitive local searches, take payments or connect inventory and accounting, the work belongs with a team that handles design, development and SEO together.',
          'Read our honest breakdown of <a href="/blog/business-website-cost-india-2026">website costs in India</a> and the guide to <a href="/blog/ecommerce-india-how-to-start-selling-online-2026">starting an online store in India</a>. We invoice Indian clients in INR with 18% GST and work with businesses in Kolkata and across India.',
        ],
      },
    ],
    related: [
      { href: '/blog/business-website-cost-india-2026', label: 'Website costs in India' },
      { href: '/blog/ecommerce-india-how-to-start-selling-online-2026', label: 'Selling online in India' },
      { href: '/services', label: 'Services and INR pricing' },
    ],
  },

  kolkata: {
    label: 'Kolkata',
    intro:
      'Articles for businesses in Kolkata and West Bengal, where local search, Facebook and WhatsApp still do much of the selling.',
    sections: [
      {
        heading: 'How should a Kolkata business market itself online?',
        lead: 'In Kolkata, most first contact happens on WhatsApp or a phone call, often after a search or a Facebook ad. Your job is to make that first step as short as possible.',
        body: [
          'Give people one obvious way to reach you on every page, and answer on WhatsApp during the hours you say you are open. Add your location and a map for customers who prefer to visit, and use photos of real work rather than stock images.',
          'Our guides on <a href="/blog/why-every-local-business-kolkata-needs-website-2026">why every local business needs a website</a> and <a href="/blog/how-to-choose-right-digital-marketing-agency-kolkata">choosing a marketing agency in Kolkata</a> cover the local picture. If you would rather talk it through, <a href="/contact">book a free call</a>.',
        ],
      },
    ],
    related: [
      { href: '/blog/why-every-local-business-kolkata-needs-website-2026', label: 'Why Kolkata businesses need a website' },
      { href: '/blog/how-to-choose-right-digital-marketing-agency-kolkata', label: 'Choosing an agency in Kolkata' },
      { href: '/contact', label: 'Talk to the studio' },
    ],
  },

  'small-business': {
    label: 'Small business',
    intro:
      'Budget-conscious, practical guidance for small businesses: where to spend first, what to ignore and how to judge whether marketing is paying for itself.',
    sections: [
      {
        heading: 'Where should a small business spend its first marketing budget?',
        lead: 'Fix the free foundations first, then put a modest budget behind the one channel your customers use most.',
        bullets: [
          'Claim your Google Business Profile and your social handles before spending anything on ads.',
          'Invest in a clear website: one that loads fast, explains what you do and makes it easy to call, message or book.',
          'Track every enquiry so you can compare months and see which channel pays.',
          'Try one paid channel at a time, with a budget you can afford to lose while you learn.',
        ],
        body: [
          'Our <a href="/blog/seo-small-businesses-simple-guide">plain-English SEO guide</a> and <a href="/blog/5-signs-business-needs-new-website">five signs your site needs a rebuild</a> are good places to start. When you are ready to talk, see <a href="/services">what a project includes</a>.',
        ],
      },
    ],
    related: [
      { href: '/blog/seo-small-businesses-simple-guide', label: 'SEO guide for small businesses' },
      { href: '/blog/5-signs-business-needs-new-website', label: 'Signs you need a new website' },
      { href: '/services', label: 'Services and pricing' },
    ],
  },

  'facebook-ads': {
    label: 'Facebook ads',
    intro:
      'How small businesses can use Meta ads to get local enquiries without burning budget: audiences, creative, offers and the numbers worth checking.',
    sections: [
      {
        heading: 'What makes a Facebook ad work for a small business?',
        lead: 'A simple offer, aimed at a tightly defined local audience, with a clear next step. Most wasted spend comes from trying to reach everyone.',
        body: [
          'Write the offer as the customer would say it out loud. Use a photo or short video of real work, a headline that states the benefit and one button such as “Send message” or “Book now”. Keep the audience small to begin with: a radius around your premises, an age range and one or two interests.',
          'Read our <a href="/blog/facebook-ads-local-businesses-complete-guide-beginners">beginner’s guide to Facebook ads for local businesses</a> and the comparison of <a href="/blog/google-ads-vs-facebook-ads-which-better-business">Google Ads versus Facebook Ads</a>. We also run paid campaigns for clients through our <a href="/marketing">marketing service</a>.',
        ],
      },
    ],
    related: [
      { href: '/blog/facebook-ads-local-businesses-complete-guide-beginners', label: 'Facebook Ads for local businesses' },
      { href: '/blog/google-ads-vs-facebook-ads-which-better-business', label: 'Google Ads vs Facebook Ads' },
      { href: '/marketing', label: 'Paid social and ads management' },
    ],
  },

  advertising: {
    label: 'Advertising',
    intro:
      'Straight answers on paid advertising for small and mid-sized businesses: choosing a channel, setting a budget and measuring what comes back.',
    sections: [
      {
        heading: 'How do you know if advertising is working?',
        lead: 'Before you spend on ads, decide what counts as a result: a call, a booked appointment, a quote request or an online order. Everything else is a supporting number.',
        body: [
          'Set up conversion tracking first, then judge each channel on cost per qualified lead and, over time, on the value of customers it brings. A campaign with cheap clicks and no enquiries is not cheap.',
          'Our articles on <a href="/blog/google-ads-vs-facebook-ads-which-better-business">Google Ads versus Facebook Ads</a> and <a href="/blog/facebook-ads-local-businesses-complete-guide-beginners">Facebook ads for local businesses</a> help you pick a starting point. For ongoing management, see <a href="/marketing">marketing and SEO</a> and our <a href="/portfolio/ads-seo">ads case studies</a>.',
        ],
      },
    ],
    related: [
      { href: '/blog/google-ads-vs-facebook-ads-which-better-business', label: 'Google Ads vs Facebook Ads' },
      { href: '/portfolio/ads-seo', label: 'Ads and SEO case studies' },
      { href: '/marketing', label: 'Marketing services' },
    ],
  },

  'web-development': {
    label: 'Web development',
    intro:
      'Articles about building websites and web apps that load quickly, rank well and stay easy to update: platforms, cost, timelines and the details that matter.',
    sections: [
      {
        heading: 'Which platform should you build your website on?',
        lead: 'It depends on who updates the site and what it has to do. Most businesses are well served by one of three routes.',
        bullets: [
          'Next.js or React: bespoke marketing sites and web apps that need speed, custom interactions or integrations. Our <a href="/web">web development service</a> covers this route.',
          'Shopify: product brands that need a reliable checkout and room to sell in several countries. See <a href="/shopify">Shopify development</a>.',
          'Webflow or a lightweight CMS: brochure sites where your team wants to edit pages visually without a developer.',
        ],
        body: [
          'Whichever you choose, insist on clean heading structure, fast mobile pages, redirects from old URLs and ownership of the domain, hosting and analytics. Read our guide to <a href="/blog/5-signs-business-needs-new-website">signs your business needs a new website</a> if you are deciding whether to rebuild or repair.',
        ],
      },
    ],
    related: [
      { href: '/web', label: 'Web development service' },
      { href: '/portfolio/websites', label: 'Website case studies' },
      { href: '/blog/5-signs-business-needs-new-website', label: 'Signs you need a new website' },
    ],
  },

  'web-design': {
    label: 'Web design',
    intro:
      'Notes on web design that earns its keep: clear structure, confident typography, fast pages and layouts built around what visitors came to do.',
    sections: [
      {
        heading: 'What separates good web design from a pretty template?',
        lead: 'Good design does a job. It helps a visitor understand what you offer, decide you are credible and take the next step without hunting for it.',
        body: [
          'That comes from clear hierarchy and honest content, not effects. A strong home page answers three questions straight away: what is this, who is it for, and what do I do next. Service pages then go deeper for people who are comparing options.',
          'Read our breakdown of <a href="/blog/landing-page-design-7-elements-convert-visitors-customers">seven elements of a landing page that converts</a> and the guide to <a href="/blog/web-design-agency-cost-europe-2026">web design agency costs in Europe</a>. You can see recent work in our <a href="/portfolio/websites">website portfolio</a>.',
        ],
      },
    ],
    related: [
      { href: '/web', label: 'Web design and development' },
      { href: '/portfolio/websites', label: 'Website portfolio' },
      { href: '/blog/web-design-agency-cost-europe-2026', label: 'Web design costs in Europe' },
    ],
  },

  agency: {
    label: 'Agency',
    intro:
      'How to choose, brief and work with a design, development or marketing agency, whether it is down the road or on another continent.',
    sections: [
      {
        heading: 'How do you choose the right agency?',
        lead: 'Look for evidence you can check and a process you can follow. A polished pitch is easy; a clear scope, named team and live examples are harder to fake.',
        bullets: [
          'Ask who will actually do the work and whether you can meet them before you sign.',
          'Look at two or three live projects similar to yours, not just the best-looking screenshots.',
          'Get a fixed scope in writing: pages, features, revision rounds, timeline and what happens after launch.',
          'Check who owns the domain, hosting and source code at handover. It should be you.',
        ],
        body: [
          'Our articles on <a href="/blog/web-design-agency-cost-europe-2026">web design agency costs in Europe</a> and <a href="/blog/how-to-choose-right-digital-marketing-agency-kolkata">choosing a digital marketing agency</a> explain what fair proposals include. If you are comparing studios, our <a href="/services">services page</a> sets out exactly what we deliver and what it costs.',
        ],
      },
    ],
    related: [
      { href: '/blog/web-design-agency-cost-europe-2026', label: 'Web design costs in Europe' },
      { href: '/blog/how-to-choose-right-digital-marketing-agency-kolkata', label: 'Choosing a marketing agency' },
      { href: '/services', label: 'Services and pricing' },
    ],
  },

  shopify: {
    label: 'Shopify',
    intro:
      'Guides and case notes on Shopify: theme development, store setup, pricing, migrations and selling across markets such as the UK and Germany.',
    sections: [
      {
        heading: 'What does a custom Shopify build include?',
        lead: 'A proper Shopify project does more than install a theme. It makes the store easy to shop on, simple to run and ready for the markets you sell to.',
        bullets: [
          'A custom theme designed around your catalogue, with product, collection and cart templates that match how people browse.',
          'Product and collection setup, including variants, filters and the metadata search engines read.',
          'Payments, shipping zones and tax settings for each country, with local payment methods where they matter.',
          'Email flows for welcome, abandoned checkout and post-purchase messages.',
          'Speed checks, analytics, redirects if you are migrating, and a handover so your team can add products confidently.',
        ],
        body: [
          'Custom builds start at £5,600 (€6,500, A$10,700) and take five to eight weeks. Read <a href="/blog/shopify-agency-cost-uk-2026">how much a Shopify agency costs in the UK</a>, our guide to <a href="/blog/shopify-store-setup-germany-2026">setting up in Germany</a>, or the <a href="/shopify">Shopify development page</a>.',
        ],
      },
      {
        heading: 'How much does a Shopify store cost, and how long does it take?',
        lead: 'A custom Shopify build with us starts at £5,600 (€6,500, A$10,700) and usually takes five to eight weeks. Template-based stores cost less and ship faster, but they tend to need paid apps and compromises once your catalogue or the number of markets you sell to grows.',
        bullets: [
          'Discovery and theme design: sitemap, product and collection templates, plus a design system you approve before development starts.',
          'Build: custom theme sections, product and collection setup, and payments, shipping and tax settings for each market you sell to.',
          'Launch: test orders, redirects from your old store, analytics, email flows and a walkthrough so your team can add products confidently.',
        ],
        body: [
          'The final quote depends on the number of products, variants and languages, along with any integrations such as a CRM, ERP or subscription app. You get it in writing after a free 30-minute call, with 50% at kick-off and 50% at launch.',
          'Our guides cover <a href="/blog/shopify-agency-cost-uk-2026">Shopify agency costs in the UK</a> and <a href="/blog/shopify-store-setup-germany-2026">store setup in Germany</a>. If you sell to Australian customers, the <a href="/web-design-australia">Australia page</a> explains AUD pricing and time zones.',
        ],
      },
      {
        heading: 'What should you prepare before a Shopify build starts?',
        lead: 'The projects that run smoothly share the same preparation. You do not need everything finished before kick-off, but the closer these items are to ready, the fewer delays appear later.',
        bullets: [
          'A product list with names, prices, variants, weights and clear photos on a plain background.',
          'Shipping rates and your returns policy, plus the countries you actually plan to sell to in the first year.',
          'Brand assets: logo, fonts, colours and any packaging or social templates you already use.',
          'Access to your domain registrar, current store, Google Analytics and Search Console, or the people who hold those accounts.',
          'One decision-maker who can approve designs and copy without waiting for a committee.',
        ],
        body: [
          'While you gather those, we map the sitemap, draft the product page template and set up a staging store so you can watch the build take shape. Anything missing is flagged in the first week rather than the last.',
          'If you are still deciding whether to move from another platform, read our notes on <a href="/blog/5-signs-business-needs-new-website">signs your business needs a new website</a> and browse the <a href="/shopify">Shopify development service</a> to see what is included.',
        ],
      },
    ],
    related: [
      { href: '/shopify', label: 'Shopify development' },
      { href: '/blog/shopify-agency-cost-uk-2026', label: 'Shopify agency costs in the UK' },
      { href: '/blog/shopify-store-setup-germany-2026', label: 'Shopify setup in Germany' },
      { href: '/web-design-australia', label: 'Web design for Australia' },
    ],
  },

  pricing: {
    label: 'Pricing',
    intro:
      'Transparent pricing for websites, brands, online stores and ongoing support, in GBP, EUR, USD, AED, AUD and INR — with the numbers behind the quotes.',
    sections: [
      {
        heading: 'What do design and development projects cost?',
        lead: 'Prices vary with scope, but a clear starting point helps you compare proposals honestly. These are our published starting prices:',
        table: {
          headers: ['Project', 'From (GBP)', 'From (EUR)', 'From (AUD)', 'Timeline'],
          rows: [
            ['Brand identity', '£3,000', '€3,500', 'A$5,800', '3–4 weeks'],
            ['Custom website', '£4,300', '€5,000', 'A$8,200', '4–6 weeks'],
            ['Shopify / e-commerce store', '£5,600', '€6,500', 'A$10,700', '5–8 weeks'],
            ['Design and development partner', '£1,550 / month', '€1,800 / month', 'A$2,950 / month', 'Ongoing, 30 days’ notice'],
          ],
        },
        body: [
          'Every project is quoted as a fixed price after a free 30-minute call, with 50% at kick-off and 50% at launch. Indian invoices are in INR with 18% GST. For the detail behind these numbers, read <a href="/blog/shopify-agency-cost-uk-2026">Shopify agency costs in the UK</a>, <a href="/blog/web-design-agency-cost-europe-2026">web design agency costs in Europe</a> or <a href="/blog/business-website-cost-india-2026">website costs in India</a>. For Australian businesses, our <a href="/web-design-australia">Australia page</a> explains AUD pricing, GST and call times.',
        ],
      },
    ],
    related: [
      { href: '/services', label: 'Services and pricing' },
      { href: '/blog/web-design-agency-cost-europe-2026', label: 'Web design costs in Europe' },
      { href: '/blog/shopify-agency-cost-uk-2026', label: 'Shopify agency costs in the UK' },
    ],
  },

  'e-commerce': {
    label: 'E-commerce',
    intro:
      'Practical articles on online selling, from choosing between Shopify and marketplaces to cross-border VAT, payments and conversion.',
    sections: [
      {
        heading: 'What should you decide before launching an online store?',
        lead: 'Before design or code, settle four questions: who you sell to, where they are, how they will pay and who fulfils the orders.',
        body: [
          'A store selling to UK consumers needs a different checkout, VAT setup and returns policy from one selling in India or Germany. Writing those answers down first stops expensive rebuilds later.',
          'The articles below cover <a href="/blog/shopify-agency-cost-uk-2026">Shopify agency costs in the UK</a>, <a href="/blog/shopify-store-setup-germany-2026">store setup in Germany</a> and <a href="/blog/ecommerce-india-how-to-start-selling-online-2026">starting an online store in India</a>. For our services, see <a href="/shopify">Shopify development</a> and <a href="/ecommerce-marketplace">marketplace management</a>.',
        ],
      },
    ],
    related: [
      { href: '/shopify', label: 'Shopify development' },
      { href: '/shopify-agency-germany', label: 'Shopify agency for Germany' },
      { href: '/ecommerce-marketplace', label: 'Marketplace management' },
    ],
  },

  conversion: {
    label: 'Conversion',
    intro:
      'How to turn more visitors into enquiries and orders: clearer offers, faster pages, better forms and checkouts that do not lose people at the last step.',
    sections: [
      {
        heading: 'How do you improve conversion without more traffic?',
        lead: 'Most sites lose visitors for the same handful of reasons: slow pages, a vague headline, hidden contact details and forms that ask for too much.',
        bullets: [
          'Say what you do and who it is for in the first screen, with one primary action.',
          'Cut form fields to the minimum you need to reply, and show a phone or WhatsApp option too.',
          'Test the checkout or enquiry flow on a real phone and a slow connection.',
          'Use proof close to the call to action: reviews, project numbers and client names where you have permission.',
        ],
        body: [
          'Our guides on <a href="/blog/landing-page-design-7-elements-convert-visitors-customers">landing page design</a> and <a href="/blog/website-speed-optimization-slow-website-losing-customers">website speed</a> show where to start.',
        ],
      },
    ],
    related: [
      { href: '/blog/landing-page-design-7-elements-convert-visitors-customers', label: 'Landing page design' },
      { href: '/blog/website-speed-optimization-slow-website-losing-customers', label: 'Website speed and conversions' },
      { href: '/web', label: 'Web development services' },
    ],
  },

  'digital-marketing': {
    label: 'Digital marketing',
    intro:
      'Plain-English articles on digital marketing for business owners: SEO, Google Ads, Facebook ads, WhatsApp and content that earns attention over time.',
    sections: [
      {
        heading: 'How should a small business plan digital marketing?',
        lead: 'Choose one channel where your buyers already look, make the landing page and follow-up work, then add a second channel once the first pays for itself.',
        body: [
          'Google Search catches people with an immediate problem to solve. Facebook and Instagram put your offer in front of people who were not looking yet. WhatsApp closes conversations quickly in India, the UAE and much of Europe.',
          'Whichever you start with, measure enquiries rather than likes. Our <a href="/blog/google-ads-vs-facebook-ads-which-better-business">Google Ads vs Facebook Ads guide</a> and <a href="/blog/social-media-content-calendar-plan-30-days">30-day content calendar</a> are practical starting points, and our <a href="/marketing">marketing service</a> handles campaigns for clients who would rather delegate.',
        ],
      },
    ],
    related: [
      { href: '/marketing', label: 'Digital marketing services' },
      { href: '/blog/google-ads-vs-facebook-ads-which-better-business', label: 'Google Ads vs Facebook Ads' },
      { href: '/blog/get-found-in-ai-search-geo-guide-2026', label: 'Getting found in AI search' },
    ],
  },

  'social-media': {
    label: 'Social media',
    intro:
      'Practical social media guidance for businesses that want consistent posting without spending all day on it: planning, formats and measuring what matters.',
    sections: [
      {
        heading: 'How do you stay consistent on social media?',
        lead: 'Plan a month at a time, reuse what works and keep the formats simple enough to produce every week.',
        bullets: [
          'Pick two or three content themes your customers actually ask about.',
          'Batch a month of ideas on one day, then shoot or design them in one session.',
          'Repurpose one good post into a carousel, a short video and a story.',
          'Track saves, shares, replies and enquiries — not just likes.',
        ],
        body: [
          'Our <a href="/blog/social-media-content-calendar-plan-30-days">30-day social media content calendar</a> gives you a ready-made plan. For ideas that work for local businesses, read <a href="/blog/instagram-marketing-local-businesses-10-post-ideas">Instagram marketing post ideas</a>.',
        ],
      },
    ],
    related: [
      { href: '/blog/social-media-content-calendar-plan-30-days', label: '30-day content calendar' },
      { href: '/blog/instagram-marketing-local-businesses-10-post-ideas', label: 'Instagram post ideas' },
      { href: '/marketing', label: 'Social media services' },
    ],
  },

  instagram: {
    label: 'Instagram',
    intro:
      'Post ideas, planning tips and sensible expectations for businesses using Instagram to build trust and bring in local customers.',
    sections: [
      {
        heading: 'What should a business post on Instagram?',
        lead: 'People want to see the work, the people and a useful tip or two. Product photos alone rarely hold attention for long.',
        bullets: [
          'Show real work: before and after, a job in progress, the team behind it.',
          'Answer one question customers often ask, on camera or as a carousel.',
          'Share proof: reviews, results and moments worth celebrating.',
          'Make the next step obvious in the bio or caption: WhatsApp, call or book.',
        ],
        body: [
          'Our <a href="/blog/instagram-marketing-local-businesses-10-post-ideas">10 post ideas for local businesses</a> and the <a href="/blog/social-media-content-calendar-plan-30-days">30-day content calendar</a> will keep your feed moving.',
        ],
      },
    ],
    related: [
      { href: '/blog/instagram-marketing-local-businesses-10-post-ideas', label: 'Instagram post ideas' },
      { href: '/blog/social-media-content-calendar-plan-30-days', label: '30-day content calendar' },
      { href: '/marketing', label: 'Social media services' },
    ],
  },

  marketing: {
    label: 'Marketing',
    intro:
      'Articles that connect the dots between SEO, content, paid ads and sales follow-up, so marketing spend turns into enquiries rather than empty clicks.',
    sections: [
      {
        heading: 'How do SEO, content and paid advertising fit together?',
        lead: 'Paid ads buy attention now. SEO and content earn it over time. Most growing businesses need both, in that order.',
        body: [
          'Start with the pages people land on. A clear service page and a fast, trustworthy home page lift results from every channel. Then add articles that answer the questions buyers search before they are ready to call.',
          'Our <a href="/blog/seo-small-businesses-simple-guide">SEO guide for small businesses</a> and <a href="/marketing">marketing and SEO service</a> page show how the pieces fit. If you want a second opinion on your current site and campaigns, <a href="/contact">book a free 30-minute call</a>.',
        ],
      },
      {
        heading: 'Which marketing channel should a small business start with?',
        lead: 'Start where your buyers already look, and pick one channel you can run properly for three months rather than three channels run badly.',
        bullets: [
          'Local service businesses: your Google Business Profile, a clear website and Google Search ads for your main service usually bring enquiries fastest.',
          'Shops and product brands: SEO for product and collection pages, plus Meta ads once your store converts visitors into orders consistently.',
          'B2B and professional services: a useful website, case studies and LinkedIn or email outreach tend to beat broad social posting.',
          'Businesses selling on WhatsApp: a click-to-chat button, quick replies and a simple follow-up routine turn interest into bookings.',
        ],
        body: [
          'Whichever you choose, make sure the page people land on matches the promise in the ad or post. A strong campaign sent to a slow or vague page wastes most of its budget.',
          'Our <a href="/blog/google-ads-vs-facebook-ads-which-better-business">Google Ads vs Facebook Ads guide</a> compares cost, intent and speed, and the <a href="/marketing">marketing service</a> page lists what we run for clients.',
        ],
      },
      {
        heading: 'How do you measure whether marketing is working?',
        lead: 'Count enquiries and sales, not likes. Agree what a qualified lead looks like before you spend anything, then track where each one came from.',
        bullets: [
          'Set up conversion tracking for calls, forms, WhatsApp clicks and orders before the first campaign goes live.',
          'Record every enquiry in one sheet or CRM with its source, so you can compare months and spot the busy channels.',
          'Judge channels on cost per qualified enquiry and, over a few months, on the value of customers they bring.',
          'Review once a month: pause what brings nothing, move budget to what works and fix the page before blaming the channel.',
        ],
        body: [
          'A campaign with cheap clicks and no enquiries is not cheap. Early numbers are noisy, so give a channel at least six to eight weeks and a fair budget before deciding.',
          'Write the numbers down monthly: enquiries, spend, booked jobs or orders and revenue. Six months of that tells you more than any dashboard screenshot.',
          'If you want a second opinion on your current website and campaigns, <a href="/contact">book a free 30-minute call</a>. We will tell you what we would fix first, whether or not you work with us.',
        ],
      },
    ],
    related: [
      { href: '/blog/seo-small-businesses-simple-guide', label: 'SEO guide for small businesses' },
      { href: '/blog/google-ads-vs-facebook-ads-which-better-business', label: 'Google Ads vs Facebook Ads' },
      { href: '/marketing', label: 'Marketing and SEO services' },
      { href: '/contact', label: 'Book a free 30-minute call' },
    ],
  },

  seo: {
    label: 'SEO',
    intro:
      'Search engine optimisation explained without jargon: technical basics, on-page copy, local search and how to earn rankings that last.',
    sections: [
      {
        heading: 'What does SEO actually involve in 2026?',
        lead: 'SEO is four jobs done consistently: making a site easy for search engines to crawl, publishing pages that answer real questions, earning mentions from other sites and keeping it all fresh.',
        body: [
          'Technical health comes first: clean structure, fast pages, a sitemap, canonical tags and structured data. Then on-page work: one clear heading per page, descriptive titles and internal links that help people find related services. Finally, off-page signals: reviews, directories, partnerships and content worth linking to.',
          'AI answers now sit alongside classic results, which makes clear, well-structured pages more valuable, not less. Read our <a href="/blog/seo-small-businesses-simple-guide">simple guide to SEO for small businesses</a> and the <a href="/blog/get-found-in-ai-search-geo-guide-2026">GEO guide</a>. Our <a href="/marketing">marketing service</a> includes SEO audits and content plans.',
        ],
      },
    ],
    related: [
      { href: '/blog/seo-small-businesses-simple-guide', label: 'SEO guide for small businesses' },
      { href: '/blog/get-found-in-ai-search-geo-guide-2026', label: 'Getting found in AI search' },
      { href: '/marketing', label: 'SEO and content services' },
    ],
  },
};

/* ------------------------------------------------------------------ Lookups */

const DEFAULT_TAXONOMY_RELATED: SeoRelatedLink[] = [
  { href: '/blog', label: 'All articles' },
  { href: '/services', label: 'Services and pricing' },
  { href: '/contact', label: 'Book a free 30-minute call' },
];

export function titleCaseSlug(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/** Copy for a category archive. Falls back to a short template for future categories. */
export function getCategoryContent(slug: string, displayLabel?: string): TaxonomyContent {
  const known = CATEGORY_CONTENT[slug];
  if (known) return known;
  const label = displayLabel?.trim() || titleCaseSlug(slug);
  return {
    label,
    intro: `Articles, guides and studio notes filed under ${label} from the FormiqStudio team.`,
    sections: [
      {
        heading: `What will you find under ${label}?`,
        body: [
          `This archive collects every article we have published on ${label.toLowerCase()}. Each piece is written in plain English from our own client work, with real numbers and no filler.`,
          'Newer articles appear first. If you would like a second opinion on your own website, store or campaigns, you can <a href="/contact">book a free 30-minute call</a>.',
        ],
      },
    ],
    related: DEFAULT_TAXONOMY_RELATED,
  };
}

/** Copy for a tag archive. Indexable tags are authored in TAG_CONTENT; single-post tags use a short template. */
export function getTagContent(slug: string, displayLabel?: string): TaxonomyContent {
  const known = TAG_CONTENT[slug];
  if (known) return known;
  const label = displayLabel?.trim() || titleCaseSlug(slug);
  return {
    label,
    intro: `Articles tagged ${label}, with practical notes from the FormiqStudio team on design, development and marketing.`,
    sections: [
      {
        heading: `What will you find under ${label}?`,
        body: [
          `This tag collects the articles where ${label} comes up. For more in-depth reading, browse the full <a href="/blog">FormiqStudio blog</a> or see our <a href="/services">services and pricing</a>.`,
        ],
      },
    ],
    related: DEFAULT_TAXONOMY_RELATED,
  };
}
