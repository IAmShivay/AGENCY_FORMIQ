import type { SeoFaq, SeoRelatedLink, SeoSection } from './page-content';

/**
 * Copy and metadata for the market landing pages rendered by
 * components/seo/MarketLandingPage.tsx: /europe, /web-design-uk, /shopify-agency-germany,
 * /web-design-australia, the local page /web-design-durgapur and the native-language
 * Wave 1 pages (/webdesign-agentur-berlin, /webdesign-agentur-muenchen,
 * /website-laten-maken, /agence-web-france).
 *
 * House rules: British spelling (Australian English on the Australia page, Indian English on
 * the Durgapur page), prices from lib/pricing.ts, honest about working remotely from Durgapur,
 * no invented client names or statistics, legal notes presented as general information rather
 * than advice.
 */

export interface MarketFact {
  label: string;
  value: string;
}

/** Native-language UI labels for the shared market landing page shell. */
export interface MarketPageLabels {
  /** Hero primary button (booking link). */
  bookCall: string;
  /** Hero secondary button (services link). */
  servicesPricing: string;
  detailEyebrow: string;
  faqHeading: string;
  relatedLabel: string;
  ctaEyebrow: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface MarketPageContent {
  path: string;
  /** BCP 47 language tag for native-language pages (e.g. de-DE). Omit for English pages. */
  lang?: string;
  /** Open Graph locale for native-language pages (e.g. de_DE). */
  locale?: string;
  /** Native-language labels for MarketLandingPage. Omit for English pages. */
  ui?: MarketPageLabels;
  /** Final document title, including " | FormiqStudio", 30–60 characters. */
  metaTitle: string;
  /** Final meta description, 120–160 characters. */
  metaDescription: string;
  eyebrow: string;
  h1: string;
  /** Substring of h1 to highlight in the accent colour. */
  h1Accent?: string;
  /** Answer-first opening paragraph (40–70 words). */
  lead: string;
  facts: MarketFact[];
  sections: SeoSection[];
  faqs: SeoFaq[];
  related: SeoRelatedLink[];
  service: { name: string; description: string; serviceType: string; areaServed: string };
}

export type MarketPagePath =
  | '/europe'
  | '/web-design-uk'
  | '/shopify-agency-germany'
  | '/web-design-durgapur'
  | '/web-design-australia'
  | '/webdesign-agentur-berlin'
  | '/webdesign-agentur-muenchen'
  | '/website-laten-maken'
  | '/agence-web-france';

export const MARKET_PAGES: Record<MarketPagePath, MarketPageContent> = {
  /* ------------------------------------------------------------------ /europe */
  '/europe': {
    path: '/europe',
    metaTitle: 'Web Design & Shopify for Europe | FormiqStudio',
    metaDescription:
      'Web design, Shopify stores and brand identity for European brands. Fixed EUR or GBP quotes, 4–8 week builds, UK and EU market know-how.',
    eyebrow: '(01) Europe',
    h1: 'Web design & Shopify for European brands',
    h1Accent: 'European brands',
    lead: 'FormiqStudio designs and builds websites, Shopify stores and brand identities for businesses selling across Europe. Projects start at €5,000 (£4,300), take four to eight weeks, and are quoted at a fixed price in EUR or GBP before work begins. We work remotely from Durgapur, India, with calls scheduled for European mornings.',
    facts: [
      { label: 'Websites from', value: '€5,000 / £4,300' },
      { label: 'Typical build', value: '4–8 weeks' },
      { label: 'Invoiced in', value: 'EUR or GBP' },
      { label: 'Calls with Europe', value: '04:30–13:30 UTC' },
    ],
    sections: [
      {
        heading: 'Which European markets do we work with?',
        lead: 'We work with founders and marketing teams across the United Kingdom, Ireland, Germany, the Netherlands, France, Sweden and the wider EU. English is the working language, and for German, French or Dutch storefronts we build alongside a native-language reviewer so the copy reads as if it was written locally.',
        body: [
          'Our working day runs 10:00–19:00 IST, which is 04:30–13:30 UTC. In winter that overlaps with the whole UK morning and the start of the German, Dutch and French day; in summer it shifts an hour later. Calls are booked in your morning and progress is shared in writing, so you do not need to wait for a time-zone window to see where a project stands.',
          'Every project is scoped in writing after a free 30-minute call. You get a fixed quote, a milestone plan and a staging link you can open at any time. Half is paid at kick-off and half at launch, invoiced in EUR or GBP.',
        ],
      },
      {
        heading: 'What does a Europe-focused website include?',
        lead: 'A site that sells across Europe has to do more than translate well. It needs to load quickly for mobile shoppers, respect EU privacy rules, work for keyboard and screen-reader users, and show prices and contact details the way local visitors expect.',
        bullets: [
          'A clear page plan for the markets you sell to, written in British English (or German, French or Dutch with a native reviewer).',
          'Custom design tested on real phones, built in Next.js or Webflow with Core Web Vitals checked before launch.',
          'A CMS your team can edit, plus on-page SEO, structured data, redirects and a sitemap submitted to Google Search Console.',
          'A cookie banner that blocks non-essential scripts until consent, with analytics configured to match EU data-protection expectations.',
          'Accessibility built in from the start: keyboard navigation, readable contrast, labelled forms and alt text, in line with the European Accessibility Act that has applied to consumer-facing e-commerce since 28 June 2025.',
          'For shops: EUR and GBP pricing, local payment methods, shipping zones, VAT settings and invoicing that your accountant can work with.',
        ],
      },
      {
        heading: 'How much does a website or Shopify store cost in Europe?',
        lead: 'Our starting prices are the same in every currency we invoice, with no exchange-rate surprises on the day. The figures below are net of VAT; EU business-to-business quotes usually are.',
        table: {
          headers: ['Project', 'From (EUR)', 'From (GBP)', 'Typical timeline'],
          rows: [
            ['Brand identity', '€3,500', '£3,000', '3–4 weeks'],
            ['Custom website', '€5,000', '£4,300', '4–6 weeks'],
            ['Shopify / e-commerce store', '€6,500', '£5,600', '5–8 weeks'],
            ['Design & development partner', '€1,800 / month', '£1,550 / month', 'Ongoing, 30 days’ notice'],
          ],
        },
        body: [
          'For a wider view of what agencies charge across Europe and why quotes differ so much, read our guide to <a href="/blog/web-design-agency-cost-europe-2026">web design agency costs in Europe</a>. Every FormiqStudio project is quoted as a fixed price after a free call, and what the packages include is set out on the <a href="/services">services page</a>.',
        ],
      },
      {
        heading: 'What changes between the UK, Germany and the Nordics?',
        lead: 'The design and build process is the same across Europe. The local details are what separate a site that feels native from one that feels imported.',
        bullets: [
          '<strong>United Kingdom.</strong> Prices in GBP, VAT at 20%, UK GDPR and PECR rules for cookies and email marketing, and direct, benefit-led copy. See our <a href="/web-design-uk">UK web design page</a>.',
          '<strong>Germany.</strong> German-language pages, a full Impressum, Datenschutzerklärung and Widerrufsrecht, and shoppers who read technical detail closely. PayPal, Klarna and purchase on invoice are expected. Our <a href="/shopify-agency-germany">Shopify agency Germany page</a> covers the store-specific rules.',
          '<strong>Netherlands and Nordics.</strong> English is often fine for B2B, but local payment options such as iDEAL matter at checkout. Dutch and Scandinavian buyers tend to prefer restrained, clear design over loud campaigns.',
          '<strong>Ireland and wider EU.</strong> English content works for Ireland, with EUR pricing and EU consumer rules. If you sell physical goods to consumers in other member states, cross-border VAT and the One Stop Shop may apply.',
        ],
        body: [
          'We are a design and development studio, not a law firm or tax adviser. We build the pages, consent flows and checkout settings that your accountant and legal adviser ask for, and we are happy to work directly with them.',
        ],
      },
      {
        heading: 'How do we work with clients in a different time zone?',
        lead: 'Remote projects go wrong when decisions drag. Our process is built to keep momentum without asking you to stay up late.',
        body: [
          'You get one decision-maker on our side and we ask for one on yours. Kick-off, design review and pre-launch checks happen on video calls in your morning. Between calls you get a staging link that updates weekly, short written notes on what is ready for feedback, and quick questions by email or WhatsApp when a 30-second answer is faster than a meeting.',
          'Content is the usual reason a launch slips. We give you a page-by-page content checklist in week one and can introduce a copywriter or photographer if you need one. If a translation is needed, we coordinate the native-language review and check the result on the built pages.',
        ],
      },
      {
        heading: 'Why work with a studio based outside Europe?',
        lead: 'A studio in India can deliver the same standard of work for less, but you should know the trade-offs before you choose. Here they are in plain terms.',
        body: [
          'You save on the day rates that come with London, Berlin or Amsterdam offices, and you deal directly with the people designing and building your site rather than an account manager. Our published starting prices are public, so you can compare them with any quote you already hold.',
          'What you do not get is a local office to walk into or a team that is in your time zone all day. Our overlap with Europe is the morning, and legal or tax questions are best handled by your local adviser. If face-to-face workshops every week are essential to your project, a local agency may suit you better. For most service businesses and product brands, clear scope, weekly milestones and good communication more than make up for it.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you work with businesses in the UK and the EU?',
        answer:
          'Yes. We work remotely with clients across the UK, Ireland, Germany, the Netherlands, France, Sweden and wider Europe. Calls are in English and scheduled in European mornings. You do not need to be in Europe to work with us, but the process below is built around those time zones.',
      },
      {
        question: 'What currency will I be invoiced in?',
        answer:
          'European clients are invoiced in EUR or GBP, whichever suits your accounts. Prices are set per currency, so the EUR price is not calculated from the GBP price on the day. Indian invoices are in INR with 18% GST.',
      },
      {
        question: 'Are prices higher for European clients?',
        answer:
          'No. The starting prices on this page are our published studio prices. A project costs the same whether you are in Manchester, Rotterdam or Dubai; what changes is the currency, the local tax your accountant accounts for and any localisation work such as translation or legal pages.',
      },
      {
        question: 'Do you build multilingual websites?',
        answer:
          'Yes. We build English sites first, then add German, French, Dutch or Swedish pages with a native-language reviewer. Multilingual builds include translated metadata, navigation and forms, plus hreflang tags so Google shows the right language to the right country.',
      },
      {
        question: 'How do you handle GDPR and cookie consent?',
        answer:
          'We build a cookie banner that blocks non-essential analytics and marketing scripts until the visitor opts in, link a privacy policy that covers the tools on your site, and configure analytics with data minimisation in mind. We can sign a data-processing agreement on request. The final policy should be checked by your legal adviser.',
      },
      {
        question: 'Can you take over an existing website?',
        answer:
          'Often, yes. We start with a short audit of traffic, rankings, page speed and integrations, then tell you honestly whether a rebuild or a targeted fix list is the better spend. When we rebuild, redirects from old URLs are part of the scope so search traffic is not lost at launch.',
      },
    ],
    related: [
      { href: '/web-design-uk', label: 'Web design for UK businesses' },
      { href: '/shopify-agency-germany', label: 'Shopify agency for Germany' },
      { href: '/webdesign-agentur-berlin', label: 'Webdesign Agentur Berlin (German)' },
      { href: '/webdesign-agentur-muenchen', label: 'Webdesign Agentur München (German)' },
      { href: '/website-laten-maken', label: 'Website laten maken (Dutch)' },
      { href: '/agence-web-france', label: 'Agence web France (French)' },
      { href: '/services', label: 'Services and pricing' },
      { href: '/blog/web-design-agency-cost-europe-2026', label: 'Web design costs in Europe' },
      { href: '/portfolio/websites', label: 'Website case studies' },
      { href: '/contact', label: 'Book a free 30-minute call' },
    ],
    service: {
      name: 'Web design and Shopify development for Europe',
      description:
        'Fixed-price websites, Shopify stores and brand identity for European businesses, built remotely from Durgapur, India, with EUR or GBP invoicing.',
      serviceType: 'Web design and e-commerce development',
      areaServed: 'Europe',
    },
  },

  /* ------------------------------------------------------------------ /web-design-uk */
  '/web-design-uk': {
    path: '/web-design-uk',
    metaTitle: 'Web Design Agency UK — Fixed-Price Websites | FormiqStudio',
    metaDescription:
      'Web design for UK businesses from £4,300. Fixed-price websites in 4–6 weeks, built for search and AI answers, invoiced in GBP and owned by you.',
    eyebrow: '(01) United Kingdom',
    h1: 'Web design agency for UK businesses',
    h1Accent: 'UK businesses',
    lead: 'FormiqStudio designs and builds fixed-price websites for UK businesses from £4,300. A custom site takes four to six weeks, is built on Next.js with SEO and analytics set up, and is invoiced in GBP with 50% at kick-off and 50% at launch. We work remotely from India with calls scheduled in UK mornings.',
    facts: [
      { label: 'Websites from', value: '£4,300' },
      { label: 'Typical build', value: '4–6 weeks' },
      { label: 'Invoiced in', value: 'GBP' },
      { label: 'UK call window', value: '09:00–13:30 GMT' },
    ],
    sections: [
      {
        heading: 'What does a UK website project include?',
        lead: 'Every website we build is designed around the enquiries or orders you want, not around a theme. The scope below is what most UK service businesses and product brands need.',
        bullets: [
          'Strategy and sitemap: page types, navigation and calls to action agreed before design starts.',
          'Custom design tested on real phones, with British English copy guidance and no bought template.',
          'Build in Next.js or Webflow, with a CMS your team can edit and forms that reach the right inbox.',
          'On-page SEO: one clear H1 per page, titles and descriptions, structured data, redirects and a sitemap submitted to Google Search Console.',
          'Analytics and consent: GA4, conversion events and a cookie banner that fits UK GDPR and PECR expectations.',
          'Speed and accessibility checks before launch, including Core Web Vitals and keyboard navigation.',
          'Handover in your name: domain, hosting, code and analytics stay yours, with a walkthrough and 30 days of post-launch support.',
        ],
      },
      {
        heading: 'How much does a website cost in the UK?',
        lead: 'Our UK starting prices are published below. They are the same numbers we quote on a call, so you can compare them with agency and freelancer proposals before you speak to us.',
        table: {
          headers: ['Project', 'From (GBP)', 'From (EUR)', 'Typical timeline'],
          rows: [
            ['Brand identity', '£3,000', '€3,500', '3–4 weeks'],
            ['Custom website', '£4,300', '€5,000', '4–6 weeks'],
            ['Shopify / e-commerce store', '£5,600', '€6,500', '5–8 weeks'],
            ['Design & development partner', '£1,550 / month', '€1,800 / month', 'Ongoing, 30 days’ notice'],
          ],
        },
        body: [
          'Most UK briefs land between £4,300 and £12,000 depending on the number of templates, integrations and the content. For a fuller breakdown of the UK market, including what drives quotes up and where brands overspend, read our guide to <a href="/blog/shopify-agency-cost-uk-2026">Shopify agency costs in the UK</a> or the <a href="/blog/web-design-agency-cost-europe-2026">European web design cost guide</a>.',
          'On VAT: FormiqStudio is based in India, so our invoices to UK businesses are outside the scope of UK VAT. Most VAT-registered UK companies account for the VAT through the reverse charge; your accountant can confirm how it applies to you. We invoice in GBP, so there is no exchange-rate movement between quote and invoice.',
        ],
      },
      {
        heading: 'Which UK rules and expectations should your website meet?',
        lead: 'A UK site has to feel familiar to British buyers and respect UK rules. These are the points we build in as standard.',
        bullets: [
          '<strong>UK GDPR and PECR.</strong> Non-essential analytics and marketing cookies wait for consent, and privacy notices explain what data is collected and why.',
          '<strong>Distance selling.</strong> If you sell online, product prices include VAT, delivery costs are shown clearly, and returns and cancellation rights are set out in your terms.',
          '<strong>Accessibility.</strong> Keyboard navigation, visible focus states, labelled forms and readable contrast. Public-sector bodies have stricter duties under the Public Sector Bodies Accessibility Regulations; every site benefits from the same basics.',
          '<strong>British spelling and tone.</strong> “Optimise”, “colour” and “e-commerce” rather than their US versions, with direct, benefit-led copy rather than hype.',
          '<strong>Trust details.</strong> A real business name, contact details and location in the footer, plus clear delivery and returns information for shops.',
        ],
      },
      {
        heading: 'How do we work with UK clients across time zones?',
        lead: 'Our day starts before the UK morning and runs until early afternoon in London, so calls, feedback and reviews happen in your working hours.',
        body: [
          'We are in India, on IST (UTC+5:30). Our working day runs 10:00–19:00 IST, which is 04:30–13:30 GMT in winter and 05:30–14:30 BST in summer. In practice that means design reviews and kick-off calls are booked between 09:00 and 13:30 your time, and written updates land before your afternoon starts.',
          'Between calls everything lives in one shared place: a staging link that updates every week, a short summary of what changed and what we need from you, and email or WhatsApp for quick questions. We ask for one decision-maker on your side so feedback comes consolidated rather than piecemeal.',
        ],
      },
      {
        heading: 'Why choose FormiqStudio for a UK website?',
        lead: 'You get a small senior team, a fixed quote and published prices, without paying for a London office or a chain of account managers.',
        body: [
          'The people you meet on the first call design and build your site. We have built brands, websites, Shopify stores and web apps for clients in the UK, Europe, the US, the UAE and India, and we publish case studies such as <a href="/work/clearcrm">ClearCRM</a> and <a href="/work/luxehouse">LuxeHouse</a> so you can see the standard of work before you commit.',
          'We are honest about what we are not: there is no UK office to visit and no in-house solicitor. If you need weekly face-to-face workshops or a legal team on retainer, a local agency may be the better fit. If you want clear scope, weekly milestones and a senior designer and developer on your project for a fair fixed price, <a href="/contact">book a free 30-minute call</a>.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a website cost in the UK in 2026?',
        answer:
          'Our custom websites start at £4,300 and most UK projects land between £4,300 and £12,000 depending on pages, integrations and content. Template builds elsewhere can cost less; we are happy to explain in the call where the difference in scope lies.',
      },
      {
        question: 'Is VAT added to your UK quotes?',
        answer:
          'FormiqStudio is based in India, so UK invoices are outside the scope of UK VAT. VAT-registered UK businesses usually account for VAT under the reverse charge. Check with your accountant so your records are correct; we provide the invoice details they need.',
      },
      {
        question: 'How long does a UK website take to build?',
        answer:
          'Most marketing websites take four to six weeks from kick-off. Timelines are agreed in your proposal and depend mainly on how quickly content and feedback come back. Larger sites, shops and integrations take longer or run in milestones.',
      },
      {
        question: 'Do you write in British English?',
        answer:
          'Yes. All pages for UK and European clients use British spelling and usage, from “optimise” and “colour” to “e-commerce”. If your team prefers a different tone, we agree it before drafting.',
      },
      {
        question: 'Can you set up our domain, hosting and email?',
        answer:
          'We set up hosting and analytics in your name, connect your domain (for example on Vercel or Cloudflare) and walk you through the handover so you can invite your team and keep control of every account.',
      },
      {
        question: 'Do you build Shopify stores for UK brands as well?',
        answer:
          'Yes. Custom Shopify builds start at £5,600 and take five to eight weeks. Read our guide to Shopify agency costs in the UK for what changes the quote, or our guide to selling in Germany if you also ship to the EU.',
      },
    ],
    related: [
      { href: '/europe', label: 'Working with European brands' },
      { href: '/shopify-agency-germany', label: 'Shopify agency for Germany' },
      { href: '/web', label: 'Web development service' },
      { href: '/blog/web-design-agency-cost-europe-2026', label: 'Web design costs in Europe' },
      { href: '/portfolio/websites', label: 'Website case studies' },
      { href: '/contact', label: 'Book a free 30-minute call' },
    ],
    service: {
      name: 'Web design for UK businesses',
      description:
        'Fixed-price website design and development for UK businesses, built on Next.js with SEO, analytics and UK GDPR-aware consent, invoiced in GBP.',
      serviceType: 'Web design and development',
      areaServed: 'United Kingdom',
    },
  },

  /* ------------------------------------------------------------------ /shopify-agency-germany */
  '/shopify-agency-germany': {
    path: '/shopify-agency-germany',
    metaTitle: 'Shopify Agency Germany — Fixed-Price Stores | FormiqStudio',
    metaDescription:
      'Shopify store development for Germany: German checkout, 19% VAT, Impressum, Datenschutz and Widerrufsrecht, PayPal and Klarna. From €6,500 in 5–8 weeks.',
    eyebrow: '(01) Germany',
    h1: 'Shopify agency for Germany',
    h1Accent: 'Germany',
    lead: 'FormiqStudio builds Shopify stores for brands selling in Germany, from €6,500. A custom build takes five to eight weeks and covers a German storefront and checkout, prices shown gross with 19% VAT, payments such as PayPal, Klarna and SEPA, and the legal pages German shoppers expect. Invoiced in EUR, 50% to start and 50% at launch.',
    facts: [
      { label: 'Shopify builds from', value: '€6,500 / £5,600' },
      { label: 'Typical build', value: '5–8 weeks' },
      { label: 'Invoiced in', value: 'EUR' },
      { label: 'Overlap with CET', value: '05:30–14:30' },
    ],
    sections: [
      {
        heading: 'What does a Shopify store for Germany need?',
        lead: 'German shoppers compare carefully before they pay. A store that wins their order looks local, answers questions without a chat window and makes delivery and returns obvious.',
        bullets: [
          'German product pages, navigation, checkout and order emails, reviewed by a native speaker rather than run through an automatic translator.',
          'Prices in euros shown gross with VAT included, delivery costs stated next to the price, and a format such as “inkl. MwSt., zzgl. Versand”.',
          'The payment methods German buyers expect: PayPal, Klarna (pay later, invoice or instalments), SEPA direct debit, cards, and purchase on invoice where credit checks allow.',
          'Guest checkout, so nobody is forced to open an account before buying.',
          'Tracked shipping with carriers people know, such as DHL, DPD, Hermes or Deutsche Post, plus a delivery time on the product page and a tracking link in the dispatch email.',
          'A returns process that is easy to find, with who pays return postage explained before checkout.',
          'The legal pages listed below, linked from every page in the footer.',
        ],
      },
      {
        heading: 'Which legal pages does a German online shop need?',
        lead: 'German consumer law asks for more disclosure than the UK or US. These are the pages to have in place before you take your first order.',
        bullets: [
          '<strong>Impressum.</strong> Company name, legal form, address, contact details, authorised representative and, where relevant, commercial register number and VAT ID.',
          '<strong>Datenschutzerklärung.</strong> A privacy policy explaining what personal data you collect, why, and which processors are involved, including Shopify, apps, analytics and payment providers.',
          '<strong>AGB.</strong> Terms and conditions covering orders, delivery, payment and returns.',
          '<strong>Widerrufsrecht.</strong> Withdrawal instructions and the model withdrawal form, plus the clearly visible withdrawal button required for eligible consumer contracts since 2022.',
          '<strong>Versand und Zahlung.</strong> Shipping costs, delivery times, payment methods and return conditions in one readable overview.',
          '<strong>Cookie consent.</strong> Non-essential scripts such as analytics and marketing pixels must wait for consent under the German telecom and data-protection rules (TDDDG and GDPR).',
        ],
        body: [
          'We are a design and development studio, not a law firm. We build the navigation, footer and consent setup that links these pages, and we recommend having the texts drawn up or checked by a German solicitor or a specialist e-commerce legal service that covers both Germany and the EU. It usually costs a few hundred euros and avoids much larger problems.',
        ],
      },
      {
        heading: 'How does VAT work for a German Shopify store?',
        lead: 'Germany’s standard VAT rate is 19%, with a reduced rate of 7% for certain goods such as books and some food. Prices shown to consumers must include VAT.',
        body: [
          'The right setup depends on where your business is based, where your stock sits and how much you sell. These are the common cases:',
        ],
        bullets: [
          '<strong>Small businesses (Kleinunternehmer).</strong> Under §19 of the German VAT Act you may not charge VAT if your turnover stayed below €25,000 in the previous calendar year and stays below €100,000 in the current one. Invoice wording still has to follow the rules.',
          '<strong>Selling from Germany to other EU countries.</strong> Above the relevant thresholds, VAT is charged at the customer’s local rate. The EU One Stop Shop lets you report those sales in one place, and Shopify’s tax settings can apply the right rates once you tell it where you hold stock and where you are registered.',
          '<strong>Shipping into Germany from outside the EU.</strong> Import VAT and customs duties can apply on arrival, which slows delivery and annoys customers. Many brands hold stock with an EU fulfilment partner once order volumes justify it.',
          '<strong>Invoices.</strong> Shopify’s order documents do not always meet German invoice requirements, such as sequential numbering and specific mandatory fields. Most merchants connect an invoicing tool such as sevDesk, Lexoffice or Billbee, or their accountant’s system.',
        ],
      },
      {
        heading: 'How much does a German Shopify store cost and how long does it take?',
        lead: 'A custom Shopify build from FormiqStudio starts at €6,500 (£5,600) and normally takes five to eight weeks. The quote is fixed after a free 30-minute call, with 50% due at kick-off and 50% at launch.',
        table: {
          headers: ['Project', 'From (EUR)', 'From (GBP)', 'Typical timeline'],
          rows: [
            ['Shopify / e-commerce store', '€6,500', '£5,600', '5–8 weeks'],
            ['Custom website (not Shopify)', '€5,000', '£4,300', '4–6 weeks'],
            ['Brand identity', '€3,500', '£3,000', '3–4 weeks'],
            ['Design & development partner', '€1,800 / month', '£1,550 / month', 'Ongoing, 30 days’ notice'],
          ],
        },
        body: [
          'The price depends on catalogue size, the number of templates, localisation, integrations and how clean your product data is. We invoice German businesses in EUR; as an Indian studio our invoices are outside the scope of German VAT, and most German businesses account for VAT through the reverse charge. Your tax adviser can confirm the details for your situation.',
          'German legal texts and translations are prepared alongside your lawyer or a native-language reviewer, so the store goes live with the right pages rather than placeholders. Our guide to <a href="/blog/shopify-store-setup-germany-2026">setting up a Shopify store in Germany</a> covers VAT, language and checkout in more depth.',
        ],
      },
      {
        heading: 'How do we handle the German language and tone?',
        lead: 'Machine translation reads oddly to native speakers and undermines trust at exactly the moment a shopper is deciding whether to enter card details. We plan for a human review.',
        body: [
          'If you already have a German copywriter or a German-speaking colleague, we build the pages and give them a clear structure to fill. If not, we can introduce a native reviewer or work with your translator. The review covers navigation, product copy, checkout messages, order emails and legal page links, not just the home page.',
          'German shoppers read specifications closely. Product pages that include dimensions, materials, compatibility and a short FAQ tend to earn their place. We design product templates around a clear spec table and trust signals such as reviews, real contact details and delivery times.',
        ],
      },
      {
        heading: 'Why work with FormiqStudio on a German store?',
        lead: 'A studio in India with EUR pricing and early CET hours gives you senior design and development at a fixed price. You should know where the limits are.',
        body: [
          'Our working day runs 10:00–19:00 IST, which is 05:30–14:30 CET in winter (06:30–15:30 in summer), so calls, reviews and questions are handled during the German morning and early afternoon. Progress is shared weekly on a staging store, and our written scope makes clear what is and is not included.',
          'We are not a German law firm and we do not have an office in Germany. We build the storefront, checkout and app setup, and work with your local legal and tax advisers on the texts and registrations. For technical Shopify work, see our <a href="/shopify">Shopify development page</a> and the <a href="/work/luxehouse">LuxeHouse storefront and configurator case study</a>. If you sell to several countries, start with our <a href="/europe">European markets overview</a>.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a Shopify agency cost in Germany?',
        answer:
          'Custom Shopify builds from FormiqStudio start at €6,500 and take five to eight weeks. The final quote depends on catalogue size, templates, localisation and integrations, and is fixed in writing before work starts. Half is paid at kick-off and half at launch.',
      },
      {
        question: 'Do prices in a German shop have to include VAT?',
        answer:
          'Yes. Prices shown to consumers must include VAT, currently 19% at the standard rate, and delivery costs must be stated clearly. A typical format is a gross price followed by “inkl. MwSt., zzgl. Versand”.',
      },
      {
        question: 'Which legal pages does a German online shop need?',
        answer:
          'At a minimum an Impressum, a Datenschutzerklärung (privacy policy), AGB (terms and conditions) and a Widerrufsrecht (right of withdrawal), plus clear shipping and payment information and a consent banner for non-essential cookies. Have the texts checked by a German solicitor or specialist e-commerce legal service.',
      },
      {
        question: 'Do you translate product pages into German?',
        answer:
          'We structure the storefront for German and build the German pages, but we do not pretend to be native copywriters. You can supply approved German copy, or we work with a native-language reviewer or your translator to check navigation, product pages, checkout messages and emails before launch.',
      },
      {
        question: 'Which payment methods should a German shop offer?',
        answer:
          'PayPal and Klarna are close to essential, followed by SEPA direct debit, credit and debit cards and purchase on invoice where credit checks allow. Offer guest checkout as well; forcing account creation is a common reason German shoppers abandon a cart.',
      },
      {
        question: 'Can you build a multi-language Shopify store for other EU markets?',
        answer:
          'Yes. Shopify Markets handles multiple currencies, languages and domains. We configure languages, local pricing and hreflang tags, and can add markets beyond Germany. See our European markets page for how we work across the UK, EU and Nordics.',
      },
    ],
    related: [
      { href: '/europe', label: 'Working with European brands' },
      { href: '/web-design-uk', label: 'Web design for UK businesses' },
      { href: '/webdesign-agentur-berlin', label: 'Webdesign Agentur Berlin (auf Deutsch)' },
      { href: '/webdesign-agentur-muenchen', label: 'Webdesign Agentur München (auf Deutsch)' },
      { href: '/shopify', label: 'Shopify development and pricing' },
      { href: '/blog/shopify-store-setup-germany-2026', label: 'Shopify setup in Germany: guide' },
      { href: '/work/luxehouse', label: 'LuxeHouse storefront case study' },
      { href: '/contact', label: 'Book a free 30-minute call' },
    ],
    service: {
      name: 'Shopify development for Germany',
      description:
        'Custom Shopify stores for brands selling in Germany: German storefront and checkout, VAT and payment setup, legal page structure and launch support. From €6,500.',
      serviceType: 'Shopify development',
      areaServed: 'Germany',
    },
  },

  /* ------------------------------------------------------------------ /web-design-durgapur */
  '/web-design-durgapur': {
    path: '/web-design-durgapur',
    metaTitle: 'Web Design Agency in Durgapur | FormiqStudio',
    metaDescription:
      'Web design agency in Durgapur: fixed INR quotes, websites from ₹90,000 in 4–6 weeks, Shopify stores from ₹1,20,000. Book a free 30-minute call.',
    eyebrow: '(01) Durgapur',
    h1: 'Web design agency in Durgapur',
    h1Accent: 'Durgapur',
    lead: 'FormiqStudio is a design and development studio based in Arrah Kalinagar, Durgapur. We build custom websites (from ₹90,000, 4–6 weeks), Shopify stores (from ₹1,20,000, 5–8 weeks) and brand identities (from ₹60,000, 3–4 weeks) for businesses in Durgapur and across West Bengal. Every project starts with a free 30-minute call and a fixed written quote before work begins.',
    facts: [
      { label: 'Websites from', value: '₹90,000' },
      { label: 'Typical build', value: '4–6 weeks' },
      { label: 'Based in', value: 'Durgapur' },
      { label: 'Studio hours', value: '10:00–19:00 IST' },
    ],
    sections: [
      {
        heading: 'What can FormiqStudio build for your Durgapur business?',
        lead: 'Most businesses we meet in Durgapur need one of four things: a website that looks credible to customers outside the city, a Shopify store that takes payments without friction, a brand that does not look like every competitor, or a marketing setup that brings in enquiries from Google. We take on fewer projects at a time so the same senior people work on yours from the first call to launch.',
        bullets: [
          '<strong>Custom websites.</strong> Next.js or Webflow builds designed around what your customers need to see first. See <a href="/web">web development</a>.',
          '<strong>Shopify and e-commerce stores.</strong> Theme development, payments, shipping and product setup. See <a href="/shopify">Shopify development</a>.',
          '<strong>Brand identity.</strong> Logo, colour and type systems, guidelines and social templates.',
          '<strong>Local visibility.</strong> On-page local SEO and Google Business Profile setup, covered by our <a href="/marketing">marketing services</a>.',
          '<strong>AI agents and automation.</strong> Enquiry chat, lead qualification and repetitive admin removed. See <a href="/agents">AI agents</a>.',
        ],
      },
      {
        heading: 'Have you worked with organisations in Durgapur?',
        lead: 'Yes. Our public work includes the website for the State Institute of Hotel Management, Durgapur (SIHM), a society under the Tourism Department, Government of West Bengal.',
        body: [
          'The site at wbsihm.in handles admissions, departments, academics, notices and results, with an admission enquiry system and a staff admin panel. It was built in 2025 with React, Express, MongoDB and Tailwind CSS.',
          'You can read the full <a href="/portfolio/websites/53ada381-01a1-4ff6-9e91-c249fb13d5ad">SIHM case study</a> and browse more <a href="/portfolio/websites">website case studies</a>.',
        ],
      },
      {
        heading: 'How much does a website cost in Durgapur?',
        lead: 'Prices are fixed per project and quoted in INR before any work starts. The figures below are the same published starting prices you will find on our <a href="/services">services page</a>.',
        table: {
          headers: ['Project', 'From (INR)', 'Usual timeline'],
          rows: [
            ['Brand identity', '₹60,000', '3–4 weeks'],
            ['Custom website', '₹90,000', '4–6 weeks'],
            ['Shopify / e-commerce store', '₹1,20,000', '5–8 weeks'],
            ['Design & development partner', '₹35,000 / month', 'Ongoing, 30 days’ notice'],
          ],
        },
        body: [
          'Payment is 50% at kick-off and 50% at launch. Indian invoices include 18% GST. The final quote depends on page count, content, integrations and the number of languages; you get it in writing after a free 30-minute call. For a deeper breakdown, read <a href="/blog/business-website-cost-india-2026">how much a business website costs in India</a>.',
        ],
      },
      {
        heading: 'How does a project run from first call to launch?',
        lead: 'A typical website or Shopify project has four stages. Each one ends with something you can open and approve, so there are no big reveals at the end.',
        bullets: [
          '<strong>Discovery call (30 minutes).</strong> We talk through what you sell, who buys from you and what the site needs to do. You leave with a clear next step whether or not you work with us.',
          '<strong>Fixed quote and plan.</strong> You receive a written scope, fixed price, timeline and milestone list. Once you approve, the 50% kick-off payment is invoiced.',
          '<strong>Design and build.</strong> You see a staging link updated weekly, a short written progress note and direct access to the people building the site. Two revision rounds per stage are included.',
          '<strong>Launch and handover.</strong> We test on real phones, check page speed and forms, and hand over in your name: domain, hosting, source code, CMS and analytics. You get a walkthrough video, a short guide and 30 days of post-launch support.',
        ],
      },
      {
        heading: 'How do you help a Durgapur business get found on Google?',
        lead: 'A website only helps if customers can find it. As part of the build we set up Google Analytics 4, Search Console and the on-page foundations: titles, descriptions, heading structure, local business structured data and fast loading on mobile.',
        body: [
          'For local searches ("near me", "[service] in Durgapur") we set up or optimise your Google Business Profile: correct category, service area, hours, photos and a simple routine for collecting reviews. Our guide to <a href="/blog/google-my-business-optimization-rank-1-google-maps">ranking in Google Maps</a> explains the basics. We do not guarantee rankings; anyone who does is guessing.',
        ],
      },
      {
        heading: 'Which areas do you serve?',
        lead: 'Our studio is in Arrah Kalinagar, Durgapur, West Bengal 713212. We meet clients from Durgapur, Asansol, Bardhaman, Bolpur, Bankura, Purulia and Kolkata in person by appointment, and work remotely with businesses across India and internationally.',
        body: [
          'Calls and site visits are by appointment Monday to Saturday, 10:00–19:00 IST. Our <a href="/about">about page</a> introduces the team you will work with.',
        ],
      },
      {
        heading: 'Why work with a Durgapur studio on your website?',
        lead: 'You get a local team you can meet in person, published prices in INR and a fixed quote before work starts.',
        body: [
          'Being based in Durgapur means we can sit down with you, look at your current site or store and explain the plan face to face. The people on that first call design and build your project; there is no account manager relaying messages to a separate production team.',
          'We are honest about what we are not. We do not promise a number-one ranking or sell a bought template with a new coat of paint. If you want a clear scope, weekly milestones and a site your team can edit after handover, <a href="/contact">book a free 30-minute call</a> and we will tell you plainly whether we are the right fit.',
        ],
      },
      {
        heading: 'How do you start a project?',
        lead: 'Book a free 30-minute discovery call, email hello@formiqstudio.in or message us on WhatsApp at +91 8918349445.',
        body: [
          'If you already have a brief or an existing site, share the link. We usually reply within one working day. You can also see our <a href="/services">services and pricing</a> or read more <a href="/about">about the studio</a>.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a website cost in Durgapur?',
        answer:
          'Custom websites start at ₹90,000, Shopify stores at ₹1,20,000 and brand identity at ₹60,000. Every quote is fixed in INR after a free 30-minute call, with 50% at kick-off and 50% at launch; Indian invoices include 18% GST.',
      },
      {
        question: 'How long does a website take?',
        answer:
          'Most marketing websites are live in 4–6 weeks, Shopify stores in 5–8 weeks and brand identity projects in 3–4 weeks. Larger builds are split into milestones agreed in writing.',
      },
      {
        question: 'Can I meet you in person in Durgapur?',
        answer:
          'Yes. Our studio is at Arrah Kalinagar, Durgapur 713212. Visits are by appointment Monday to Saturday, 10:00–19:00 IST, so please call or book a slot first.',
      },
      {
        question: 'Do you build Shopify stores for Indian sellers?',
        answer:
          'Yes. We build custom Shopify themes with payment, shipping and tax setup. For stores selling abroad, we also set up currency, language and market requirements for those countries.',
      },
      {
        question: 'Can you manage my Google Business Profile?',
        answer:
          'Yes. Setup and optimisation are part of our local SEO work. We help with categories, service areas, hours, photos and a review process.',
      },
      {
        question: 'Do you work with businesses outside Durgapur?',
        answer:
          'Yes. We work with clients across India, Europe, the UK, the US and the UAE. Projects run remotely with scheduled calls and weekly written updates.',
      },
    ],
    related: [
      { href: '/services', label: 'Services and pricing' },
      { href: '/web', label: 'Web development' },
      { href: '/shopify', label: 'Shopify development' },
      { href: '/portfolio/websites/53ada381-01a1-4ff6-9e91-c249fb13d5ad', label: 'SIHM Durgapur case study' },
      { href: '/blog/business-website-cost-india-2026', label: 'Business website costs in India' },
      { href: '/contact', label: 'Book a free 30-minute call' },
    ],
    service: {
      name: 'Web design and development in Durgapur',
      description:
        'Fixed-price website design, Shopify stores and brand identity for businesses in Durgapur and across West Bengal, built by a studio based at Arrah Kalinagar, Durgapur.',
      serviceType: 'Web design and development',
      areaServed: 'Durgapur, West Bengal, India',
    },
  },

  /* ------------------------------------------------------------------ /web-design-australia */
  '/web-design-australia': {
    path: '/web-design-australia',
    metaTitle: 'Web Design Agency Australia — Fixed Prices | FormiqStudio',
    metaDescription:
      'Web design for Australian businesses from A$8,200. Fixed-price websites in 4–6 weeks, built for search and AI answers, invoiced in AUD and owned by you.',
    eyebrow: '(01) Australia',
    h1: 'Web design agency for Australian businesses',
    h1Accent: 'Australian businesses',
    lead: 'FormiqStudio designs and builds fixed-price websites for Australian businesses from A$8,200. A custom site takes four to six weeks, is built on Next.js with SEO and analytics set up, and is invoiced in AUD with 50% at kick-off and 50% at launch. We work remotely from India with calls scheduled for Australian afternoons.',
    facts: [
      { label: 'Websites from', value: 'A$8,200' },
      { label: 'Typical build', value: '4–6 weeks' },
      { label: 'Invoiced in', value: 'AUD' },
      { label: 'Call overlap', value: '14:30–19:00 AEST' },
    ],
    sections: [
      {
        heading: 'What can FormiqStudio build for an Australian business?',
        lead: 'Most Australian businesses we talk to need one of four things: a website that looks credible next to larger competitors, a Shopify store that takes payments without friction, a brand that does not look like every other business in the sector, or a marketing setup that brings in enquiries from Google. We take on fewer projects at a time so the same senior people work on yours from the first call to launch.',
        bullets: [
          '<strong>Custom websites.</strong> Marketing sites and web apps built in Next.js or Webflow, designed around the enquiries or orders you want. See <a href="/web">web development</a>.',
          '<strong>Shopify and e-commerce stores.</strong> Custom themes, payments, shipping and product setup, ready for Australian and international customers. See <a href="/shopify">Shopify development</a>.',
          '<strong>Brand identity.</strong> Logo, colour and type systems, guidelines and social templates, from A$5,800.',
          '<strong>Local visibility.</strong> On-page SEO, Google Business Profile setup and content plans through our <a href="/marketing">marketing services</a>.',
          '<strong>AI agents and automation.</strong> Enquiry chat, lead qualification and repetitive admin removed. See <a href="/agents">AI agents</a>.',
        ],
      },
      {
        heading: 'How much does a website cost in Australia?',
        lead: 'Prices are fixed per project and quoted in AUD before any work starts. The figures below are the same published starting prices we quote on a call.',
        table: {
          headers: ['Project', 'From (AUD)', 'Usual timeline'],
          rows: [
            ['Brand identity', 'A$5,800', '3–4 weeks'],
            ['Custom website', 'A$8,200', '4–6 weeks'],
            ['Shopify / e-commerce store', 'A$10,700', '5–8 weeks'],
            ['Design & development partner', 'A$2,950 / month', 'Ongoing, 30 days’ notice'],
          ],
        },
        body: [
          'Payment is 50% at kick-off and 50% at launch. The final quote depends on page count, content, integrations and the number of languages; you get it in writing after a free 30-minute call. We invoice Australian clients in AUD, so the price in your quote is the price on your invoice. You can compare every plan on the <a href="/services">services page</a>.',
          'On GST: FormiqStudio is based in India, so our invoices to Australian businesses do not include Australian GST. If you are registered for GST, your accountant can confirm whether reverse charge rules apply and how to record the invoice.',
        ],
      },
      {
        heading: 'How does a project run from first call to launch?',
        lead: 'A typical website or Shopify project has four stages. Each one ends with something you can open and approve, so there are no big reveals at the end.',
        bullets: [
          '<strong>Discovery call (30 minutes).</strong> We talk through what you sell, who buys from you and what the site needs to do. You leave with a clear next step whether or not you work with us.',
          '<strong>Fixed quote and plan.</strong> You receive a written scope, fixed price in AUD, timeline and milestone list. Once you approve, the 50% kick-off payment is invoiced.',
          '<strong>Design and build.</strong> You see a staging link updated weekly, a short written progress note and direct access to the people building the site. Two revision rounds per stage are included.',
          '<strong>Launch and handover.</strong> We test on real phones, check page speed and forms, and hand over in your name: domain, hosting, source code, CMS and analytics. You get a walkthrough video, a short guide and 30 days of post-launch support.',
        ],
      },
      {
        heading: 'How do you help an Australian business get found on Google and in AI search?',
        lead: 'A website only helps if customers can find it, in Google results and in AI answers from ChatGPT, Perplexity, Gemini and Google AI Overviews. As part of the build we set up Google Analytics 4, Search Console and the on-page foundations: titles, descriptions, heading structure, structured data and fast loading on mobile.',
        body: [
          'For local searches in Sydney, Melbourne, Brisbane, Perth, Adelaide or regional towns, we set up or optimise your Google Business Profile: correct category, service area, hours, photos and a simple routine for collecting reviews. Our guide to <a href="/blog/google-my-business-optimization-rank-1-google-maps">ranking in Google Maps</a> explains the basics, and our <a href="/blog/get-found-in-ai-search-geo-guide-2026">GEO guide</a> covers how to get quoted in AI answers. We do not guarantee rankings; anyone who does is guessing.',
        ],
      },
      {
        heading: 'How do we work together across Australian time zones?',
        lead: 'Our studio runs on IST (UTC+5:30) and works with Australian clients remotely. Our working day, 10:00–19:00 IST, is 14:30–23:30 in Sydney, Melbourne and Brisbane and 12:30–21:30 in Perth, so your afternoon and early evening overlap with our working hours.',
        body: [
          'Kick-off calls and reviews are booked between 14:30 and 19:00 AEST, which is a comfortable afternoon slot in Sydney, Melbourne and Brisbane and late morning to afternoon in Perth. During daylight saving, Sydney and Melbourne are an hour ahead of AEST, so the same call falls an hour later on your clock. We confirm every call in your local time zone.',
          'Between calls everything lives in one shared place: a staging link that updates each week, a short summary of what changed and what we need from you, plus email or WhatsApp for quick questions. We ask for one decision-maker on your side so feedback arrives consolidated rather than piecemeal. All copy is written in Australian English (optimise, colour, organisation) unless you ask for something else.',
        ],
      },
      {
        heading: 'Why work with a studio based outside Australia?',
        lead: 'You get a small senior team, published prices in AUD and a fixed quote before work starts, without paying for an office in Sydney or Melbourne.',
        body: [
          'The people you meet on the first call design and build your site. We have built brands, websites, Shopify stores and web apps for clients in the UK, Europe, the US, the UAE and India, and we publish case studies such as <a href="/work/clearcrm">ClearCRM</a> and <a href="/work/luxehouse">LuxeHouse</a> so you can see the standard of work before you commit.',
          'We are honest about what we are not: there is no Australian office to visit and no in-house solicitor. If you need weekly face-to-face workshops in Australia or a legal team on retainer, a local agency may be the better fit. If you want clear scope, weekly milestones and a senior designer and developer on your project for a fair fixed price in AUD, <a href="/contact">book a free 30-minute call</a>.',
        ],
      },
      {
        heading: 'Can you take over an existing website or Shopify store?',
        lead: 'Yes. We start with a short audit of what exists, keep what works and fix what does not. For rebuilds and migrations we map products, content and URLs so search rankings are protected with redirects.',
        body: [
          'If your current site is slow, hard to edit or missing from search, the audit tells you which problems are worth paying to fix first. You can see examples of our work on the <a href="/portfolio/websites">website case studies</a> page or browse our <a href="/services">services and pricing</a>.',
        ],
      },
      {
        heading: 'How do you start a project?',
        lead: 'Book a free 30-minute discovery call, email hello@formiqstudio.in or message us on WhatsApp at +91 8918349445.',
        body: [
          'If you already have a brief or an existing site, share the link. We usually reply within one working day, and we schedule calls to suit Australian afternoons. You can also read more <a href="/about">about the studio</a> and the people you will work with.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a website cost in Australia?',
        answer:
          'Custom websites from FormiqStudio start at A$8,200, Shopify stores at A$10,700 and brand identity at A$5,800. Every quote is fixed in AUD after a free 30-minute call, with 50% at kick-off and 50% at launch.',
      },
      {
        question: 'How long does an Australian website project take?',
        answer:
          'Most marketing websites take four to six weeks from kick-off, Shopify stores five to eight weeks and brand identities three to four weeks. Timelines are agreed in your proposal and depend mainly on how quickly content and feedback come back.',
      },
      {
        question: 'Is Australian GST added to your quotes?',
        answer:
          'FormiqStudio is based in India, so our invoices to Australian businesses do not include Australian GST. If you are registered for GST, your accountant can confirm whether reverse charge rules apply and how to record the invoice.',
      },
      {
        question: 'What time can we have calls in Australia?',
        answer:
          'Our working day is 10:00–19:00 IST, which is 14:30–23:30 AEST (15:30–00:30 during Sydney and Melbourne daylight saving) and 12:30–21:30 in Perth. Calls are usually booked between 14:30 and 19:00 AEST.',
      },
      {
        question: 'Do you write in Australian English?',
        answer:
          'Yes. Pages for Australian clients use Australian spelling and usage, such as “optimise”, “colour” and “organisation”. If your team prefers a different tone, we agree it before drafting.',
      },
      {
        question: 'Do you work with businesses outside Australia?',
        answer:
          'Yes. We work with businesses in the UK, Europe, the US, Australia, the UAE and India. Projects run remotely with scheduled calls, weekly staging links and written updates.',
      },
    ],
    related: [
      { href: '/services', label: 'Services and pricing' },
      { href: '/web', label: 'Web development service' },
      { href: '/shopify', label: 'Shopify development' },
      { href: '/portfolio/websites', label: 'Website case studies' },
      { href: '/blog/get-found-in-ai-search-geo-guide-2026', label: 'Getting found in AI search' },
      { href: '/contact', label: 'Book a free 30-minute call' },
    ],
    service: {
      name: 'Web design for Australian businesses',
      description:
        'Fixed-price website design and development for Australian businesses, built on Next.js with SEO, analytics and handover in your name, invoiced in AUD.',
      serviceType: 'Web design and development',
      areaServed: 'Australia',
    },
  },

  /* ------------------------------------------------------------------ /website-laten-maken */
  '/website-laten-maken': {
    path: '/website-laten-maken',
    lang: 'nl-NL',
    locale: 'nl_NL',
    ui: {
      bookCall: 'Plan een gratis gesprek',
      servicesPricing: 'Diensten en prijzen',
      detailEyebrow: '(02) In detail',
      faqHeading: 'Veelgestelde vragen',
      relatedLabel: 'Gerelateerde pagina\'s',
      ctaEyebrow: '(03) Volgende stap',
      ctaPrimary: 'Vraag een vaste prijs aan',
      ctaSecondary: 'Of plan een gesprek',
    },
    metaTitle: 'Website laten maken of webshop laten bouwen | FormiqStudio',
    metaDescription:
      'Laat je website of Shopify-webshop bouwen door FormiqStudio. Vaste prijzen vanaf €5.000, live in 4–6 weken, facturen in EUR. Plan een gratis gesprek.',
    eyebrow: '(01) Nederland',
    h1: 'Website laten maken of webshop laten bouwen in Nederland',
    h1Accent: 'webshop laten bouwen',
    lead: 'FormiqStudio ontwerpt en bouwt websites en Shopify-webshops voor bedrijven in Nederland. Een website kost vanaf €5.000 en staat binnen 4–6 weken live; een Shopify-webshop kost vanaf €6.500 en duurt 5–8 weken. Je krijgt een vaste prijs in euro\'s, een plan per mijlpaal en één vast aanspreekpunt. We werken op afstand vanuit India en plannen gesprekken op Europese ochtenden.',
    facts: [
      { label: 'Website vanaf', value: '€5.000' },
      { label: 'Shopify-webshop vanaf', value: '€6.500' },
      { label: 'Doorlooptijd', value: '4–8 weken' },
      { label: 'Facturen in', value: 'EUR' },
    ],
    sections: [
      {
        heading: 'Wat kun je bij FormiqStudio laten bouwen?',
        lead: 'De meeste bedrijven komen bij ons binnen met één van drie vragen: een website die professioneel overkomt, een webshop die soepel verkoopt, of een uitstraling die past bij de prijs van hun product.',
        bullets: [
          '<strong>Website</strong> — een snelle, conversiegerichte website in Next.js of Webflow, ontworpen rond wat jouw klanten moeten zien. Vanaf €5.000, live in 4–6 weken. Meer over <a href="/web">webdesign en ontwikkeling</a>.',
          '<strong>Shopify-webshop</strong> — een eigen thema, product- en collectiepagina\'s, betaalmethoden, verzendzones en een checkout die aanvoelt als Nederlands. Vanaf €6.500, live in 5–8 weken. Bekijk <a href="/shopify">Shopify-ontwikkeling</a>.',
          '<strong>Huisstijl</strong> — logo, kleur- en lettertypesysteem, richtlijnen en social templates. Vanaf €3.500, meestal binnen 3–4 weken.',
          '<strong>Doorlopende hulp</strong> — onze design- en developmentpartner voor €1.800 per maand, met 30 dagen opzegtermijn. Handig als je elke maand nieuwe pagina\'s, acties of verbeteringen wilt doorvoeren.',
        ],
      },
      {
        heading: 'Hoeveel kost een website of webshop in Nederland?',
        lead: 'We werken met vaste prijzen per project. De bedragen hieronder zijn onze gepubliceerde startprijzen in euro\'s; je krijgt altijd een vaste prijs op papier voordat we beginnen.',
        table: {
          headers: ['Project', 'Vanaf (EUR)', 'Doorlooptijd'],
          rows: [
            ['Huisstijl', '€3.500', '3–4 weken'],
            ['Website', '€5.000', '4–6 weken'],
            ['Shopify-webshop', '€6.500', '5–8 weken'],
            ['Design- en developmentpartner', '€1.800 per maand', 'Lopend, 30 dagen opzegtermijn'],
          ],
        },
        body: [
          'De betaling is 50% bij de start en 50% bij oplevering. De genoemde prijzen zijn exclusief btw. Omdat FormiqStudio in India is gevestigd, hangt de btw-verwerking af van jouw situatie; stem dat af met je accountant. We factureren in euro\'s. De definitieve prijs hangt af van het aantal pagina\'s, je content, koppelingen en het aantal talen. Je ontvangt een schriftelijke offerte na een gratis gesprek van 30 minuten. Op de <a href="/services">dienstenpagina</a> staan alle pakketten; in onze gids over <a href="/blog/web-design-agency-cost-europe-2026">webdesignkosten in Europa</a> leggen we uit waarom prijzen tussen bureaus zo verschillen.',
        ],
      },
      {
        heading: 'Wat zit er in een webshop voor Nederlandse klanten?',
        lead: 'Een webshop moet niet alleen mooi zijn, maar ook vertrouwd aanvoelen bij het afrekenen. Nederlandse klanten haken sneller af als betaalmethoden of verzendkosten onduidelijk zijn.',
        bullets: [
          'Betaalmethoden die Nederlandse klanten verwachten, zoals iDEAL, creditcard en PayPal, en achteraf betalen als je betaalprovider dat aanbiedt.',
          'Verzendzones, verzendkosten en levertijden afgestemd op je vervoerder, met duidelijke informatie over retourneren.',
          'Een cookiebanner die niet-noodzakelijke scripts pas laadt nadat de bezoeker toestemming geeft, plus ruimte voor je privacyverklaring en algemene voorwaarden.',
          'Product- en collectiepagina\'s met goede filters, duidelijke prijzen en metadata waar Google iets aan heeft.',
          'E-mailflows voor welkom, verlaten winkelwagen en na aankoop, ingesteld in je e-mailtool naar keuze.',
          'Een overdracht waarbij het thema, de domeinnaam, hosting en analytics op jouw naam staan, met een korte uitleg en 30 dagen support na de lancering.',
        ],
        body: [
          'Heb je al een webshop in WooCommerce, Magento of een ander platform? Dan nemen we producten, categorieën en URL\'s over en zetten we redirects klaar, zodat je positie in Google niet verdwijnt bij de overstap. We zijn een design- en developmentstudio, geen jurist of fiscalist: de pagina\'s en instellingen leveren we op, je accountant en juridisch adviseur controleren de definitieve teksten.',
        ],
      },
      {
        heading: 'Hoe verloopt een project op afstand?',
        lead: 'We werken vanuit Durgapur, India, en dat went snel als het proces strak is. Onze werkdag loopt van 10:00 tot 19:00 IST; in de winter is dat 05:30–14:30 CET, in de zomer 06:30–15:30 CEST. Gesprekken plannen we in jouw ochtend.',
        bullets: [
          '<strong>Kennismaking (30 minuten).</strong> We bespreken wat je verkoopt, wie je klanten zijn en wat de site of webshop moet opleveren. Je hoort direct of we een goede match zijn.',
          '<strong>Vaste offerte en planning.</strong> Je krijgt een schriftelijke scope, een vaste prijs, een doorlooptijd en mijlpalen. Na akkoord factureren we de eerste 50%.',
          '<strong>Ontwerp en bouw.</strong> Je krijgt een staginglink die wekelijks wordt bijgewerkt en een korte schriftelijke update. Vragen stellen mag per e-mail of WhatsApp; een kort antwoord is soms sneller dan een vergadering.',
          '<strong>Lancering en overdracht.</strong> We testen op echte telefoons, controleren formulieren en snelheid en zetten alles over op jouw naam: domein, hosting, code en analytics. Je krijgt een overdrachtsgesprek en 30 dagen support.',
        ],
        body: [
          'De gesprekken zijn in het Engels. Nederlandse teksten worden vóór publicatie nagelezen, zodat de site niet aanvoelt als een vertaling.',
        ],
      },
      {
        heading: 'Voor welke bedrijven in Nederland werken we?',
        lead: 'Onze klanten zijn onder meer zzp\'ers, mkb-bedrijven, startups en merken die online verkopen. We werken met bedrijven in Amsterdam, Rotterdam, Utrecht, Eindhoven, Groningen en de rest van Nederland.',
        body: [
          'Je kunt bij ons terecht voor een nieuwe website, een webshop die je zelf wilt kunnen beheren, of een bestaande site die sneller en duidelijker moet worden. Twijfel je of je een nieuwe site nodig hebt of een gerichte opknapbeurt? Dan bekijken we eerst wat er staat en krijg je eerlijk advies over wat het beste rendeert. Bekijk onze <a href="/portfolio/websites">websitecases</a> of lees <a href="/blog/5-signs-business-needs-new-website">wanneer je website aan vervanging toe is</a>.',
        ],
      },
      {
        heading: 'Waarom samenwerken met een studio buiten Nederland?',
        lead: 'We zijn eerlijk over de afweging. Een studio in India is geen Nederlands bureau met een kantoor om de hoek, en dat merk je soms.',
        body: [
          'Je betaalt geen dagtarieven voor een kantoor in Amsterdam of Utrecht en je spreekt direct met de mensen die ontwerpen en bouwen, zonder accountmanager ertussen. Onze startprijzen staan openbaar, dus je kunt ze naast elke offerte leggen. Wat je niet krijgt: een kantoor om binnen te lopen of iemand die de hele dag in jouw tijdzone werkt. Ons overlap met Nederland is de ochtend, en juridische of fiscale vragen kun je beter met je eigen adviseur afstemmen. Voor de meeste dienstverleners en webshops is een duidelijk traject met vaste mijlpalen belangrijker dan een vergaderruimte in de stad. Wil je eerst weten hoe wij werken? Plan een <a href="/contact">gratis gesprek van 30 minuten</a>.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat kost een website laten maken?',
        answer:
          'Een custom website kost vanaf €5.000 en een Shopify-webshop vanaf €6.500. Een huisstijl kost vanaf €3.500. Na een gratis gesprek krijg je een vaste prijs op papier, met 50% bij de start en 50% bij oplevering. Prijzen zijn exclusief btw.',
      },
      {
        question: 'Hoe lang duurt het voordat mijn site live staat?',
        answer:
          'Een website staat meestal binnen 4–6 weken live, een Shopify-webshop binnen 5–8 weken en een huisstijl binnen 3–4 weken. Bij grotere projecten verdelen we het werk in mijlpalen.',
      },
      {
        question: 'Kunnen jullie mijn bestaande website of webshop overnemen?',
        answer:
          'Ja. We starten met een korte audit en vertellen je eerlijk of nieuwbouw of een lijst gerichte aanpassingen slimmer is. Bij een overstap nemen we URL\'s en redirects mee.',
      },
      {
        question: 'Regelen jullie iDEAL en Nederlandse verzendmethoden?',
        answer:
          'Ja. In Shopify richten we de betaalmethoden in die je wilt aanbieden, zoals iDEAL, en koppelen we verzendzones en tarieven aan je vervoerder.',
      },
      {
        question: 'In welke taal verloopt het contact?',
        answer:
          'De gesprekken en e-mails zijn in het Engels. De Nederlandse teksten van je website worden vóór publicatie nagelezen.',
      },
      {
        question: 'Ben ik na oplevering eigenaar van alles?',
        answer:
          'Ja. Domein, hosting, thema of code en analytics staan op jouw naam. Je krijgt een overdracht en 30 dagen support na de lancering.',
      },
    ],
    related: [
      { href: '/web', label: 'Webdesign en ontwikkeling' },
      { href: '/shopify', label: 'Shopify-ontwikkeling' },
      { href: '/services', label: 'Diensten en prijzen' },
      { href: '/europe', label: 'Webdesign voor Europese merken' },
      { href: '/blog/web-design-agency-cost-europe-2026', label: 'Webdesignkosten in Europa' },
      { href: '/portfolio/websites', label: 'Websitecases' },
      { href: '/contact', label: 'Plan een gratis gesprek' },
    ],
    service: {
      name: 'Website en Shopify-webshop laten bouwen in Nederland',
      description:
        'Website- en Shopify-ontwikkeling voor bedrijven in Nederland. Vaste prijzen vanaf €5.000, live in 4–8 weken, facturatie in EUR en gesprekken op Europese ochtenden.',
      serviceType: 'Webdesign en Shopify-ontwikkeling',
      areaServed: 'Netherlands',
    },
  },

  /* ------------------------------------------------------------------ /webdesign-agentur-berlin */
  '/webdesign-agentur-berlin': {
    path: '/webdesign-agentur-berlin',
    lang: 'de-DE',
    locale: 'de_DE',
    ui: {
      bookCall: 'Kostenloses Erstgespräch',
      servicesPricing: 'Leistungen & Preise',
      detailEyebrow: '(02) Im Detail',
      faqHeading: 'Häufige Fragen',
      relatedLabel: 'Verwandte Seiten',
      ctaEyebrow: '(03) Nächster Schritt',
      ctaPrimary: 'Festpreis anfragen',
      ctaSecondary: 'Oder Gespräch buchen',
    },
    metaTitle: 'Webdesign Agentur Berlin | FormiqStudio',
    metaDescription:
      'FormiqStudio entwickelt Websites und Shopify-Shops für Unternehmen in Berlin. Feste Preise ab 5.000 €, live in 4–8 Wochen, Rechnung in EUR. Jetzt anfragen.',
    eyebrow: '(01) Berlin',
    h1: 'Webdesign Agentur Berlin für Websites und Shopify-Shops',
    h1Accent: 'Berlin',
    lead: 'FormiqStudio entwirft und baut Websites und Shopify-Shops für Unternehmen in Berlin. Eine Website startet ab 5.000 € und ist in 4–6 Wochen live, ein Shopify-Shop ab 6.500 € in 5–8 Wochen. Sie erhalten ein Festpreisangebot in Euro, einen klaren Meilensteinplan und einen festen Ansprechpartner. Wir arbeiten remote aus Indien und planen Gespräche an europäischen Vormittagen.',
    facts: [
      { label: 'Website ab', value: '5.000 €' },
      { label: 'Shopify-Shop ab', value: '6.500 €' },
      { label: 'Umsetzung', value: '4–8 Wochen' },
      { label: 'Rechnung in', value: 'EUR' },
    ],
    sections: [
      {
        heading: 'Was entwickelt FormiqStudio für Unternehmen in Berlin?',
        lead: 'Berlin ist schnell, international und voller Agenturen. Wir sind keine weitere Berliner Agentur, sondern ein kleines Studio, das Design und Entwicklung selbst macht – ohne Weitergabe an Subunternehmer.',
        bullets: [
          '<strong>Website:</strong> schnelle, conversion-orientierte Unternehmenswebsite in Next.js oder Webflow, zugeschnitten auf Ihre Leistungen und Ihre Zielgruppe. Ab 5.000 €, live in 4–6 Wochen. Mehr zur <a href="/web">Webentwicklung</a>.',
          '<strong>Shopify-Shop:</strong> eigenes Theme, Produkt- und Kategorieseiten, Checkout, Zahlungsarten, Versandzonen und Pflichtseiten. Ab 6.500 €, live in 5–8 Wochen. Details zur <a href="/shopify">Shopify-Entwicklung</a>.',
          '<strong>Markenidentität:</strong> Logo, Farb- und Schriftsystem, Leitfaden und Social-Vorlagen. Ab 3.500 €, meist in 3–4 Wochen.',
          '<strong>Laufende Betreuung:</strong> Design- und Entwicklungspartner für 1.800 € pro Monat, kündbar mit 30 Tagen Frist.',
        ],
      },
      {
        heading: 'Was kostet eine Website oder ein Shopify-Shop in Berlin?',
        lead: 'Wir arbeiten mit Festpreisen. Die folgende Tabelle zeigt unsere veröffentlichten Startpreise in Euro; das endgültige Angebot hängt von Seitenzahl, Inhalten, Integrationen und Sprachen ab.',
        table: {
          headers: ['Leistung', 'Ab (EUR)', 'Dauer'],
          rows: [
            ['Markenidentität', '3.500 €', '3–4 Wochen'],
            ['Website', '5.000 €', '4–6 Wochen'],
            ['Shopify-Shop', '6.500 €', '5–8 Wochen'],
            ['Design- und Entwicklungspartner', '1.800 € pro Monat', 'Laufend, 30 Tage Frist'],
          ],
        },
        body: [
          'Die Zahlung erfolgt zu 50 % bei Projektstart und 50 % zum Launch. Alle Preise sind netto. Da FormiqStudio in Indien ansässig ist, klären Sie die Umsatzsteuer bitte mit Ihrem Steuerberater; die Rechnung stellen wir in Euro. Nach einem kostenlosen Gespräch von 30 Minuten erhalten Sie ein schriftliches Angebot. Eine Übersicht aller Leistungen finden Sie auf der <a href="/services">Leistungsseite</a>, und im Beitrag <a href="/blog/web-design-agency-cost-europe-2026">Was kostet eine Webdesign-Agentur in Europa?</a> erklären wir, warum Angebote so unterschiedlich ausfallen.',
        ],
      },
      {
        heading: 'Welche Pflichten gelten für Online-Shops in Deutschland?',
        lead: 'Ein deutscher Shop wird nicht nur nach Optik beurteilt. Kunden achten auf Impressum, Widerrufsrecht, klare Preise und bekannte Zahlungsarten.',
        bullets: [
          'Vollständiges Impressum, Datenschutzerklärung und Widerrufsrechtsbelehrung sowie die nötigen Angaben zu Versand, Zahlung und Lieferzeiten.',
          'Cookie-Banner, das nicht notwendige Skripte erst nach Zustimmung lädt.',
          'Brutto-Preise für Verbraucher inklusive 19 % Umsatzsteuer und korrekte Rechnungsangaben.',
          'Zahlungsarten, die deutsche Kunden erwarten: PayPal, Klarna, Kreditkarte oder Kauf auf Rechnung, je nachdem, was Ihr Zahlungsdienstleister anbietet.',
          'Versandzonen und Versandkosten für DHL, DPD oder andere Dienstleister, mit denen Sie zusammenarbeiten.',
          'Produkttexte und Kategorien, die sowohl für Kunden als auch für Suchmaschinen verständlich sind.',
        ],
        body: [
          'Wir sind kein Rechtsanwalt und keine Steuerberatung. Wir bauen die Seiten, das Cookie-Verhalten und die Shop-Einstellungen so, wie Sie und Ihr Berater sie brauchen, und stimmen die Umsetzung bei Bedarf direkt mit ihnen ab. Für Shops, die speziell auf den deutschen Markt zielen, siehe auch unsere Seite <a href="/shopify-agency-germany">Shopify-Agentur für Deutschland</a>.',
        ],
      },
      {
        heading: 'Wie läuft ein Projekt mit einem Studio aus Indien ab?',
        lead: 'Entscheidend ist nicht der Standort, sondern ob Entscheidungen zügig fallen. Dafür haben wir einen festen Ablauf.',
        bullets: [
          '<strong>Erstgespräch (30 Minuten).</strong> Wir klären, was Sie verkaufen, wer Ihre Kunden sind und was die Seite leisten soll. Das Gespräch findet auf Englisch statt.',
          '<strong>Festpreis und Plan.</strong> Sie bekommen Umfang, Preis, Zeitplan und Meilensteine schriftlich. Nach Freigabe stellen wir die erste Rechnung über 50 %.',
          '<strong>Design und Umsetzung.</strong> Sie erhalten einen Staging-Link, der wöchentlich aktualisiert wird, plus eine kurze schriftliche Zusammenfassung. Fragen klären wir per E-Mail oder WhatsApp.',
          '<strong>Launch und Übergabe.</strong> Wir testen auf echten Smartphones, prüfen Formulare und Ladezeit und übergeben Domain, Hosting, Code und Analytics auf Ihren Namen. Danach begleiten wir die Seite 30 Tage lang.',
        ],
        body: [
          'Unser Arbeitstag läuft von 10:00 bis 19:00 Uhr IST – im Winter 05:30 bis 14:30 Uhr MEZ, im Sommer 06:30 bis 15:30 Uhr MESZ. Gespräche legen wir in Ihren Vormittag. Deutsche Texte werden vor dem Launch gegengelesen.',
        ],
      },
      {
        heading: 'Lohnt sich eine Agentur aus Indien gegenüber einer Berliner Agentur?',
        lead: 'Das hängt davon ab, was Sie suchen. Wir nennen die Unterschiede offen.',
        body: [
          'Sie sparen die Tagessätze eines Berliner Büros und sprechen direkt mit den Menschen, die gestalten und entwickeln. Unsere Startpreise sind öffentlich, sodass Sie sie mit vorhandenen Angeboten vergleichen können.',
          'Was Sie nicht bekommen: ein Büro in Berlin für Workshops vor Ort oder ein Team, das den ganzen Tag in Ihrer Zeitzone erreichbar ist. Unsere Überlappung liegt am Vormittag; rechtliche und steuerliche Fragen gehören zu Ihrem lokalen Berater. Wenn wöchentliche Präsenztermine für Ihr Projekt entscheidend sind, ist eine Berliner Agentur die bessere Wahl.',
          'Für viele Dienstleister, Praxen und wachsende Marken zählen ein klarer Umfang, feste Termine und direkte Kommunikation mehr. Sehen Sie sich unsere <a href="/portfolio/websites">Website-Referenzen</a> an oder buchen Sie ein <a href="/contact">kostenloses Erstgespräch</a>.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Was kostet eine Website in Berlin?',
        answer:
          'Eine individuelle Website kostet ab 5.000 €, ein Shopify-Shop ab 6.500 € und eine Markenidentität ab 3.500 €. Sie erhalten nach dem kostenlosen Gespräch einen Festpreis, zahlbar 50 % bei Start und 50 % bei Launch. Preise netto.',
      },
      {
        question: 'Wie lange dauert die Umsetzung?',
        answer:
          'Websites gehen meist in 4–6 Wochen live, Shopify-Shops in 5–8 Wochen und Markenidentitäten in 3–4 Wochen. Größere Projekte teilen wir in Meilensteine.',
      },
      {
        question: 'Sind Sie in Berlin vor Ort?',
        answer:
          'Nein. Wir arbeiten remote aus Durgapur, Indien, und treffen Sie per Video. Gespräche liegen an europäischen Vormittagen.',
      },
      {
        question: 'Können Sie eine bestehende Website oder einen Shop übernehmen?',
        answer:
          'Ja. Nach einer kurzen Prüfung sagen wir, ob ein Neuaufbau oder gezielte Korrekturen sinnvoller sind. Bei einem Relaunch übernehmen wir Weiterleitungen und Inhalte.',
      },
      {
        question: 'Welche Zahlungs- und Versandarten richten Sie für deutsche Shops ein?',
        answer:
          'Wir richten die Zahlungsarten ein, die Ihr Anbieter ermöglicht – etwa PayPal, Klarna, Kreditkarte oder Rechnung – und verbinden Versandzonen mit DHL, DPD oder Ihrem Versanddienstleister.',
      },
      {
        question: 'In welcher Sprache finden die Gespräche statt?',
        answer:
          'Die Projektkommunikation läuft auf Englisch. Deutsche Seitentexte werden vor Veröffentlichung gegengelesen.',
      },
    ],
    related: [
      { href: '/web', label: 'Webentwicklung' },
      { href: '/shopify', label: 'Shopify-Entwicklung' },
      { href: '/shopify-agency-germany', label: 'Shopify-Agentur für Deutschland' },
      { href: '/services', label: 'Leistungen und Preise' },
      { href: '/europe', label: 'Webdesign für europäische Marken' },
      { href: '/blog/web-design-agency-cost-europe-2026', label: 'Webdesign-Agentur Kosten in Europa' },
      { href: '/contact', label: 'Kostenloses Erstgespräch' },
    ],
    service: {
      name: 'Webdesign und Shopify-Entwicklung für Berlin',
      description:
        'Website- und Shopify-Entwicklung für Unternehmen in Berlin: Festpreise ab 5.000 €, Umsetzung in 4–8 Wochen, Rechnung in EUR und Gespräche an europäischen Vormittagen.',
      serviceType: 'Webdesign und Shopify-Entwicklung',
      areaServed: 'Berlin',
    },
  },

  /* ------------------------------------------------------------------ /webdesign-agentur-muenchen */
  '/webdesign-agentur-muenchen': {
    path: '/webdesign-agentur-muenchen',
    lang: 'de-DE',
    locale: 'de_DE',
    ui: {
      bookCall: 'Kostenloses Erstgespräch',
      servicesPricing: 'Leistungen & Preise',
      detailEyebrow: '(02) Im Detail',
      faqHeading: 'Häufige Fragen',
      relatedLabel: 'Verwandte Seiten',
      ctaEyebrow: '(03) Nächster Schritt',
      ctaPrimary: 'Festpreis anfragen',
      ctaSecondary: 'Oder Gespräch buchen',
    },
    metaTitle: 'Webdesign Agentur München | FormiqStudio',
    metaDescription:
      'FormiqStudio entwickelt Websites und Shopify-Shops für Unternehmen in München und Umgebung. Feste Preise ab 5.000 €, live in 4–8 Wochen, Rechnung in EUR.',
    eyebrow: '(01) München',
    h1: 'Webdesign Agentur München für Websites und Shopify-Shops',
    h1Accent: 'München',
    lead: 'FormiqStudio entwickelt Websites und Shopify-Shops für Unternehmen in München und Umgebung. Eine Website beginnt bei 5.000 € und braucht 4–6 Wochen, ein Shopify-Shop beginnt bei 6.500 € und braucht 5–8 Wochen. Sie bekommen einen Festpreis in Euro, feste Meilensteine und direkte Kommunikation mit den Entwicklern – remote aus Indien, mit Calls am europäischen Vormittag.',
    facts: [
      { label: 'Website ab', value: '5.000 €' },
      { label: 'Shopify-Shop ab', value: '6.500 €' },
      { label: 'Umsetzung', value: '4–8 Wochen' },
      { label: 'Rechnung in', value: 'EUR' },
    ],
    sections: [
      {
        heading: 'Webdesign und Shopify für Unternehmen in München und Oberbayern',
        lead: 'In München treffen etablierter Mittelstand, Manufakturen, Praxen und junge Unternehmen aufeinander. Gute Websites müssen dort dieselbe Aufgabe erfüllen: in wenigen Sekunden erklären, was Sie anbieten, und den nächsten Schritt leicht machen.',
        bullets: [
          '<strong>Website:</strong> individuell gestaltete Unternehmenswebsite mit klarer Struktur, schneller Ladezeit und verständlichen Handlungsaufforderungen. Ab 5.000 €, Umsetzung in 4–6 Wochen. Mehr zur <a href="/web">Webentwicklung</a>.',
          '<strong>Shopify-Shop:</strong> Theme-Entwicklung, Produktdaten, Checkout, Zahlungsmethoden und Versandzonen für den deutschen Markt. Ab 6.500 €, Umsetzung in 5–8 Wochen. Mehr zur <a href="/shopify">Shopify-Entwicklung</a>.',
          '<strong>Markenauftritt:</strong> Logo, Typografie, Farben und ein kurzer Leitfaden für die Anwendung. Ab 3.500 €, 3–4 Wochen.',
          '<strong>Partner-Tarif:</strong> laufende Weiterentwicklung für 1.800 € im Monat, kündbar mit 30 Tagen Frist.',
        ],
      },
      {
        heading: 'Was kostet Webdesign in München?',
        lead: 'Auch in München hängt der Preis stark davon ab, ob Sie eine Agentur mit eigenem Team oder eine Vermittlung beauftragen. Bei uns stehen die Startpreise vorher fest.',
        table: {
          headers: ['Leistung', 'Ab (EUR)', 'Dauer'],
          rows: [
            ['Markenauftritt', '3.500 €', '3–4 Wochen'],
            ['Website', '5.000 €', '4–6 Wochen'],
            ['Shopify-Shop', '6.500 €', '5–8 Wochen'],
            ['Partner-Tarif', '1.800 € pro Monat', 'Laufend, 30 Tage Frist'],
          ],
        },
        body: [
          'Es gilt: 50 % bei Auftragsstart, 50 % bei Veröffentlichung, alle Preise netto und Rechnungen in Euro. Die Umsatzsteuer klären Sie bitte mit Ihrem Steuerberater, da unser Studio in Indien sitzt. Den genauen Umfang und Endpreis legen wir nach einem kostenlosen 30-Minuten-Gespräch schriftlich fest. Alle Leistungen im Überblick finden Sie unter <a href="/services">Leistungen</a>; Hintergründe zu Preisen liefert der Artikel <a href="/blog/web-design-agency-cost-europe-2026">Was kostet eine Webdesign-Agentur in Europa?</a>.',
        ],
      },
      {
        heading: 'Was erwarten Kunden in München von einer Website?',
        lead: 'Münchner Kunden vergleichen gründlich. Eine Seite überzeugt hier weniger durch laute Effekte als durch Klarheit, Seriosität und schnelle Erreichbarkeit.',
        bullets: [
          'Eine Startseite, die in den ersten Sekunden beantwortet: Was machen Sie, für wen und warum passt das zu mir?',
          'Referenzen und Einblicke in Ihre Arbeit, die zeigen, wie Sie tatsächlich vorgehen – ohne erfundene Zahlen.',
          'Ein einfaches Kontaktformular, eine klickbare Telefonnummer und – wenn passend – eine Terminbuchung.',
          'Mehrsprachige Seiten auf Deutsch und Englisch, falls Sie internationale Kunden betreuen. Weitere Sprachen stimmen wir mit Ihnen ab.',
          'Für Shops: deutsche Pflichtseiten, ein Cookie-Banner, das nicht notwendige Skripte erst nach Zustimmung lädt, bekannte Zahlungsarten und nachvollziehbare Versandkosten.',
          'Saubere Technik: schnelle Ladezeiten auf dem Smartphone, lesbare Schriftgrößen und eine Struktur, die Suchmaschinen verstehen.',
        ],
        body: [
          'Wir übernehmen gern auch bestehende Seiten. Nach einer kurzen Analyse bekommen Sie eine ehrliche Einschätzung, ob ein Relaunch oder eine kürzere Liste von Korrekturen mehr bringt. Bei einem Neuaufbau bleiben Ihre alten URL-Strukturen über Redirects erreichbar. Für rechtliche und steuerliche Pflichten ziehen Sie bitte Ihre eigenen Berater hinzu; wir liefern die technische Umsetzung.',
        ],
      },
      {
        heading: 'Wie arbeiten wir mit Ihnen zusammen?',
        lead: 'Der Ablauf ist bei jedem Projekt gleich, egal ob Sie in der Innenstadt, in Gräfelfing oder in Rosenheim sitzen.',
        bullets: [
          '<strong>Kostenloses Erstgespräch.</strong> 30 Minuten per Video auf Englisch. Wir stellen die richtigen Fragen zu Zielen, Inhalten und Technik.',
          '<strong>Angebot und Fahrplan.</strong> Sie erhalten Festpreis, Leistungsbeschreibung, Termine und Meilensteine schriftlich.',
          '<strong>Wöchentliche Abstimmung.</strong> Ein Staging-Link bleibt für Sie offen; jede Woche fassen wir schriftlich zusammen, was fertig ist und was Sie entscheiden müssen.',
          '<strong>Launch mit Übergabe.</strong> Domain, Hosting, Code, Theme und Analytics laufen auf Ihren Namen. Sie bekommen eine Einweisung und 30 Tage Nachbetreuung.',
        ],
        body: [
          'Unsere Arbeitszeit ist 10:00–19:00 Uhr IST, also 05:30–14:30 Uhr MEZ im Winter und 06:30–15:30 Uhr MESZ im Sommer. Gespräche vereinbaren wir in Ihrem Vormittag.',
        ],
      },
      {
        heading: 'Warum ein Studio aus Indien für München?',
        lead: 'Eine Münchner Agentur ist die richtige Wahl, wenn Sie regelmäßig Workshops vor Ort brauchen. Wenn nicht, lohnt sich der Vergleich.',
        body: [
          'Bei uns sprechen Sie nicht mit einem Vertriebsteam, sondern mit den Menschen, die Ihre Seite gestalten und programmieren. Die Startpreise stehen vorher fest, und die Zusammenarbeit bleibt durch feste Meilensteine planbar.',
          'Was fehlt: ein Büro in München, Präsenztermine und Kollegen, die den ganzen Tag in Ihrer Zeitzone arbeiten. Der gemeinsame Vormittag reicht für Abstimmungen; alles andere läuft schriftlich. Steuer- und Rechtsfragen bleiben bei Ihrem lokalen Berater. Sehen Sie sich gern <a href="/portfolio/websites">umgesetzte Websites</a> an oder <a href="/contact">buchen Sie ein kostenloses Gespräch</a>.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Was kostet eine Website in München?',
        answer:
          'Eine individuelle Website startet bei 5.000 €, ein Shopify-Shop bei 6.500 € und eine Markenidentität bei 3.500 €. Nach dem kostenlosen Erstgespräch erhalten Sie einen Festpreis. Es gilt 50 % bei Start und 50 % bei Launch, Preise netto.',
      },
      {
        question: 'Wie lange dauert ein Website-Projekt?',
        answer:
          'In der Regel 4–6 Wochen für eine Website, 5–8 Wochen für einen Shopify-Shop und 3–4 Wochen für eine Markenidentität. Größere Umfänge teilen wir in Meilensteine.',
      },
      {
        question: 'Arbeiten Sie auch mit Unternehmen außerhalb Münchens?',
        answer:
          'Ja. Wir betreuen Kunden in München, Augsburg, Ingolstadt, Rosenheim und im restlichen deutschsprachigen Raum – komplett remote.',
      },
      {
        question: 'Können Sie meine bestehende Website oder meinen Shop übernehmen?',
        answer:
          'Ja. Wir prüfen zuerst, ob sich ein Relaunch lohnt oder gezielte Verbesserungen ausreichen. Weiterleitungen von alten URLs gehören bei einem Neuaufbau dazu.',
      },
      {
        question: 'Wie läuft die Zusammenarbeit sprachlich?',
        answer:
          'Die Gespräche führen wir auf Englisch. Deutsche und englische Texte bauen wir ein; deutsche Texte werden vor der Veröffentlichung gegengelesen.',
      },
      {
        question: 'Was passiert nach dem Launch?',
        answer:
          'Sie erhalten alle Zugänge auf Ihren Namen, eine kurze Einweisung und 30 Tage Support. Auf Wunsch übernehmen wir die laufende Weiterentwicklung über den Partner-Tarif.',
      },
    ],
    related: [
      { href: '/web', label: 'Webentwicklung' },
      { href: '/shopify', label: 'Shopify-Entwicklung' },
      { href: '/shopify-agency-germany', label: 'Shopify-Agentur für Deutschland' },
      { href: '/services', label: 'Leistungen und Preise' },
      { href: '/europe', label: 'Webdesign für europäische Marken' },
      { href: '/blog/web-design-agency-cost-europe-2026', label: 'Webdesign-Agentur Kosten in Europa' },
      { href: '/contact', label: 'Kostenloses Gespräch' },
    ],
    service: {
      name: 'Webdesign und Shopify-Entwicklung für München',
      description:
        'Website- und Shopify-Entwicklung für Unternehmen in München und Oberbayern: Festpreise ab 5.000 €, Umsetzung in 4–8 Wochen, Rechnung in EUR.',
      serviceType: 'Webdesign und Shopify-Entwicklung',
      areaServed: 'München',
    },
  },

  /* ------------------------------------------------------------------ /agence-web-france */
  '/agence-web-france': {
    path: '/agence-web-france',
    lang: 'fr-FR',
    locale: 'fr_FR',
    ui: {
      bookCall: 'Appel gratuit de 30 minutes',
      servicesPricing: 'Services et tarifs',
      detailEyebrow: '(02) En détail',
      faqHeading: 'Questions fréquentes',
      relatedLabel: 'Pages liées',
      ctaEyebrow: '(03) Étape suivante',
      ctaPrimary: 'Demander un devis fixe',
      ctaSecondary: 'Ou réserver un appel',
    },
    metaTitle: 'Agence web & Shopify en France | FormiqStudio',
    metaDescription:
      'FormiqStudio conçoit sites vitrines et boutiques Shopify pour les entreprises en France. Devis fixe dès 5 000 €, livraison en 4 à 8 semaines, facturé en EUR.',
    eyebrow: '(01) France',
    h1: 'Agence web et Shopify pour les entreprises en France',
    h1Accent: 'France',
    lead: 'FormiqStudio conçoit et développe des sites vitrines et des boutiques Shopify pour les entreprises en France. Un site démarre à 5 000 € et se construit en 4 à 6 semaines ; une boutique Shopify démarre à 6 500 € et demande 5 à 8 semaines. Vous obtenez un devis fixe en euros, un planning par étapes et un interlocuteur unique. Nous travaillons à distance depuis l’Inde, avec des appels le matin, heure de Paris.',
    facts: [
      { label: 'Site vitrine dès', value: '5 000 €' },
      { label: 'Boutique Shopify dès', value: '6 500 €' },
      { label: 'Délai', value: '4–8 semaines' },
      { label: 'Facturation', value: 'EUR' },
    ],
    sections: [
      {
        heading: 'Que réalise FormiqStudio pour les entreprises françaises ?',
        lead: 'Nous travaillons avec des dirigeants, des équipes marketing et des fondateurs qui veulent un site qui inspire confiance et qui se gère sans développeur au quotidien.',
        bullets: [
          '<strong>Site vitrine ou site de marque</strong> : structure claire, design sur mesure, textes et pages qui répondent aux questions des visiteurs. En Next.js ou Webflow, à partir de 5 000 €, en 4 à 6 semaines. Voir <a href="/web">développement web</a>.',
          '<strong>Boutique Shopify</strong> : thème personnalisé, fiches produits, collections, tunnel de commande, moyens de paiement, zones de livraison et mentions obligatoires. À partir de 6 500 €, en 5 à 8 semaines. Voir <a href="/shopify">développement Shopify</a>.',
          '<strong>Identité visuelle</strong> : logo, typographie, couleurs et guide d’utilisation. À partir de 3 500 €, en 3 à 4 semaines.',
          '<strong>Partenaire design et développement</strong> : accompagnement mensuel à 1 800 €, sans engagement de durée, avec un préavis de 30 jours.',
        ],
      },
      {
        heading: 'Combien coûte un site web ou une boutique Shopify ?',
        lead: 'Nous pratiquons des prix fixes. Le tableau ci-dessous reprend nos prix de départ publiés en euros ; le devis final dépend du nombre de pages, de vos contenus, des intégrations et des langues.',
        table: {
          headers: ['Projet', 'À partir de (EUR)', 'Délai'],
          rows: [
            ['Identité visuelle', '3 500 €', '3–4 semaines'],
            ['Site web', '5 000 €', '4–6 semaines'],
            ['Boutique Shopify', '6 500 €', '5–8 semaines'],
            ['Partenaire design et développement', '1 800 € par mois', 'Continu, préavis de 30 jours'],
          ],
        },
        body: [
          'Le paiement se fait à 50 % à la signature et 50 % à la mise en ligne. Les prix sont indiqués hors taxes. FormiqStudio étant établi en Inde, le traitement de la TVA française dépend de votre situation : validez-le avec votre comptable. Nous facturons en euros. Après un appel gratuit de 30 minutes, vous recevez un devis écrit. Le détail des prestations figure sur la page <a href="/services">services</a> et notre guide sur les <a href="/blog/web-design-agency-cost-europe-2026">tarifs d’une agence web en Europe</a> explique pourquoi les devis varient autant.',
        ],
      },
      {
        heading: 'Que faut-il pour une boutique en ligne en France ?',
        lead: 'Une boutique française doit rassurer avant la commande et rester conforme après la vente. Les points qui reviennent le plus souvent :',
        bullets: [
          'Mentions légales, politique de confidentialité, conditions générales de vente et informations sur le droit de rétractation.',
          'Bandeau cookies conforme au RGPD : aucun script non essentiel ne se charge avant le consentement du visiteur.',
          'Prix affichés toutes taxes comprises pour les particuliers, avec TVA et frais de livraison clairement indiqués.',
          'Moyens de paiement attendus en France : carte bancaire, PayPal, virement, et solutions de paiement fractionné si votre prestataire les propose.',
          'Livraison : zones, tarifs et transporteurs que vous utilisez (Colissimo, Mondial Relay, Chronopost, etc.).',
          'Fiches produits et pages collections travaillées pour les clients comme pour les moteurs de recherche, avec suivi des commandes et e-mails de relance.',
        ],
        body: [
          'Nous sommes un studio de design et de développement, pas un cabinet juridique ou fiscal. Nous construisons les pages et configurons les outils ; les textes obligatoires définitifs sont à valider avec votre conseil. Pour les boutiques qui vendent en France et à l’étranger, nous pouvons aussi préparer les versions allemande ou anglaise de la boutique.',
        ],
      },
      {
        heading: 'Comment se déroule un projet à distance ?',
        lead: 'Nous travaillons depuis Durgapur, en Inde. Notre journée va de 10 h à 19 h IST, soit 5 h 30 à 14 h 30 CET en hiver (6 h 30 à 15 h 30 CEST en été). Les rendez-vous sont fixés le matin, heure de Paris.',
        bullets: [
          '<strong>Appel de découverte (30 minutes).</strong> Nous parlons de votre activité, de vos clients et de ce que le site doit produire. L’échange se fait en anglais.',
          '<strong>Devis fixe et planning.</strong> Vous recevez le périmètre, le prix, les délais et les étapes par écrit. La première moitié est facturée à la validation.',
          '<strong>Design et développement.</strong> Un lien de préproduction reste ouvert et évolue chaque semaine, accompagné d’un court compte rendu écrit. Les questions se règlent par e-mail ou WhatsApp.',
          '<strong>Mise en ligne et transfert.</strong> Nous testons sur de vrais téléphones, vérifions les formulaires et la vitesse, puis transférons nom de domaine, hébergement, code et analytics à votre nom. Vous bénéficiez d’un accompagnement de 30 jours après le lancement.',
        ],
        body: [
          'Les échanges se tiennent en anglais. Les textes français sont relus avant la mise en ligne pour éviter l’effet « site traduit ».',
        ],
      },
      {
        heading: 'Pourquoi choisir un studio basé hors de France ?',
        lead: 'Autant le dire simplement : nous n’avons pas de bureau à Paris ni à Lyon, et nous ne venons pas en réunion sur place.',
        body: [
          'En contrepartie, vous ne payez pas les jours d’agence d’un bureau parisien et vous échangez directement avec les personnes qui dessinent et développent votre site. Nos prix de départ sont publics, ce qui facilite la comparaison.',
          'La contrepartie : notre présence commune se limite à la matinée, heure de Paris, et les questions juridiques ou fiscales doivent être traitées avec votre conseil local. Si des ateliers hebdomadaires en présentiel sont indispensables à votre projet, une agence locale sera plus adaptée.',
          'Pour la plupart des PME, des indépendants et des marques en ligne, un périmètre clair et des étapes tenues comptent davantage. Découvrez nos <a href="/portfolio/websites">réalisations web</a> ou réservez un <a href="/contact">appel gratuit</a>.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Combien coûte la création d’un site web ?',
        answer:
          'Un site sur mesure démarre à 5 000 € et une boutique Shopify à 6 500 €. Une identité visuelle démarre à 3 500 €. Après l’appel gratuit, vous recevez un devis fixe ; paiement 50 % à la signature et 50 % à la mise en ligne, hors taxes.',
      },
      {
        question: 'Combien de temps faut-il pour mettre le site en ligne ?',
        answer:
          'Comptez 4 à 6 semaines pour un site web, 5 à 8 semaines pour une boutique Shopify et 3 à 4 semaines pour une identité visuelle. Les projets plus importants sont découpés en étapes.',
      },
      {
        question: 'Travaillez-vous avec des entreprises à Paris, Lyon ou Marseille ?',
        answer:
          'Oui, à distance et partout en France : Paris, Lyon, Marseille, Bordeaux, Nantes, Toulouse, Rennes et au-delà. Les rendez-vous sont fixés le matin, heure de Paris.',
      },
      {
        question: 'Pouvez-vous refondre un site existant ?',
        answer:
          'Oui. Nous réalisons d’abord un audit court pour dire si une refonte complète ou des corrections ciblées sont plus rentables. Les redirections 301 des anciennes URL sont incluses lors d’une refonte.',
      },
      {
        question: 'Gérez-vous la TVA et les mentions légales ?',
        answer:
          'Nous mettons en place les pages, le bandeau cookies et les réglages de la boutique. La TVA et la validation des textes juridiques relèvent de votre comptable et de votre conseil.',
      },
      {
        question: 'Dans quelle langue se passent les échanges ?',
        answer:
          'Les appels et e-mails sont en anglais. Les textes français sont relus avant la mise en ligne.',
      },
    ],
    related: [
      { href: '/web', label: 'Développement web' },
      { href: '/shopify', label: 'Développement Shopify' },
      { href: '/services', label: 'Services et tarifs' },
      { href: '/europe', label: 'Agence web pour l’Europe' },
      { href: '/blog/web-design-agency-cost-europe-2026', label: 'Tarifs d’une agence web en Europe' },
      { href: '/portfolio/websites', label: 'Réalisations web' },
      { href: '/contact', label: 'Contact' },
    ],
    service: {
      name: 'Création de sites web et boutiques Shopify en France',
      description:
        'Création de sites vitrines et de boutiques Shopify pour les entreprises en France : devis fixe dès 5 000 €, livraison en 4 à 8 semaines, facturation en EUR et appels le matin, heure de Paris.',
      serviceType: 'Création de sites web et développement Shopify',
      areaServed: 'France',
    },
  },
};
