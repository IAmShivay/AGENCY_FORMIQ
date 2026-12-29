import type { BlogPost } from '@/lib/blog';

/**
 * Repo-local editorial posts. They are merged into the blog getters in lib/blog.ts
 * (Supabase wins on slug collision) so new articles ship through code review.
 *
 * Rules: British English, real prices from lib/pricing.ts, question-style H2s,
 * an FAQ block that mirrors `faqs` (emitted as FAQPage JSON-LD), 5+ internal links.
 */

const AUTHOR = {
  id: 'studio-shivay',
  name: 'Shivay Sharma',
  role: 'Founder & full-stack developer',
  avatar: '/images/default-avatar.svg',
  bio: 'Shivay Sharma founded FormiqStudio in Durgapur, India, and leads the studio as a full-stack developer. He has designed and built websites, Shopify stores and web apps for clients in the UK, Europe, the US, the UAE and India.',
};

const UNSPLASH = (id: string) => `https://images.unsplash.com/${id}?w=800&h=450&fit=crop`;

/* ------------------------------------------------------------------ Post 1 */

const shopifyAgencyCostUkFaqs = [
  {
    question: 'Is a £2,000 Shopify store cheap or just small?',
    answer:
      'Usually both. At that price expect a bought theme, some colour changes and a handful of products entered for you. Do not expect custom templates, conversion work, email flows or speed optimisation. It can be a sensible way to test a product, but plan for a proper build once the idea is proven.',
  },
  {
    question: 'Should I pay a fixed price or an hourly rate?',
    answer:
      'Prefer a fixed price for a defined scope. It puts the risk of overrun on the studio and forces both sides to agree what is included. Hourly billing makes sense for open-ended support or small changes to an existing store.',
  },
  {
    question: 'Is VAT added on top of the quote?',
    answer:
      'It depends who invoices you. UK-registered agencies usually quote before VAT and add 20% on the invoice. FormiqStudio is based in India, so our UK invoices are outside the scope of UK VAT and UK businesses account for it through the reverse charge. Your accountant can confirm what applies to you.',
  },
  {
    question: 'Do I need Shopify Plus?',
    answer:
      'For most stores below a few million pounds in revenue, no. Standard Shopify with Shopify Markets handles multiple currencies, languages and domains. Plus is worth discussing when you need custom checkout scripts, multi-store B2B features or a high-volume plan.',
  },
  {
    question: 'Can an overseas studio build my UK store?',
    answer:
      'Yes. The work happens in a shared Shopify store and our working day overlaps with UK mornings. What matters is whether the studio understands UK VAT, consumer law, cookie consent and how UK shoppers expect a checkout to behave. Ask to see live UK stores they have launched.',
  },
];

const shopifyAgencyCostUkContent = `
<p>Most UK brands pay between £5,000 and £15,000 for a custom Shopify store in 2026. Our own builds start at £5,600 (€6,500) and take 5–8 weeks. Below that you are usually buying a theme with a few tweaks. Above it you are paying for catalogue size, integrations or a multi-market setup.</p>

<p>This guide breaks down what drives the quote, what a good proposal includes, and where UK businesses tend to overspend.</p>

<h2>How much does a Shopify agency cost in the UK?</h2>

<p>Shopify projects generally fall into four bands. The ranges below are indicative, based on the quotes business owners bring to us and on what the work actually involves. They exclude VAT and your Shopify subscription.</p>

<table>
<thead><tr><th>Type of project</th><th>Typical range (GBP)</th><th>Timeline</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Theme setup and tweaks</td><td>£1,500–£4,000</td><td>2–4 weeks</td><td>Testing an idea, very small catalogue</td></tr>
<tr><td>Custom theme, standard store</td><td>£5,600–£10,000</td><td>5–8 weeks</td><td>Growing brands with 20–200 products</td></tr>
<tr><td>Custom build with integrations</td><td>£10,000–£25,000</td><td>8–12 weeks</td><td>Larger catalogues, configurators, ERP or subscriptions</td></tr>
<tr><td>Shopify Plus, multi-market</td><td>£25,000+</td><td>3+ months</td><td>High-volume brands selling in several countries</td></tr>
</tbody>
</table>

<p>A £2,000 build is not automatically bad value. It is a different product: a bought theme, your logo squeezed into the header and very little done about speed or product copy. If you only need a tidy checkout for a handful of products, that can be enough. If you want the store to rank in Google and look like the brand you are trying to build, the budget sits in the second or third band.</p>

<h2>What changes the price of a Shopify build?</h2>

<p>Shopify itself costs the same for everyone. What you pay an agency for is time, judgement and the number of problems the store has to solve. These are the variables that move a quote most:</p>

<ul>
<li><strong>Number of templates.</strong> A home page, product page, collection page and a few content pages is a standard build. Size guides, campaign landing pages, lookbooks, B2B portals and custom bundles each add design and build time.</li>
<li><strong>Catalogue size and data quality.</strong> Importing 50 products from clean spreadsheets is quick. Cleaning 2,000 products with inconsistent variants, missing images and duplicate SKUs is a project of its own.</li>
<li><strong>Configurators, subscriptions and bundles.</strong> Anything that calculates a price from options, or changes how products are sold, needs custom logic. Our <a href="/work/luxehouse">LuxeHouse configurator case study</a> shows the kind of scope involved.</li>
<li><strong>Markets and languages.</strong> Selling into several countries means currencies, translation, local payment methods and tax settings. A German storefront also carries its own legal and checkout requirements.</li>
<li><strong>Integrations.</strong> Klaviyo, an ERP, a warehouse system, accounting software or a CRM each need connecting, testing and error handling.</li>
<li><strong>Migration.</strong> Moving from WooCommerce, Magento or Wix means redirects, customer data and order history. Cutting corners here costs organic traffic that took years to build.</li>
<li><strong>Content and photography.</strong> Strong product pages need strong images and copy. If you do not have them, budget for a shoot and a copywriter.</li>
</ul>

<h2>How much does a Shopify store cost from FormiqStudio?</h2>

<p>We quote a fixed price before work starts, so the number in your proposal is the number on the invoice. Our public starting prices are the same in every currency we invoice:</p>

<table>
<thead><tr><th>What you get</th><th>From (GBP)</th><th>From (EUR)</th><th>Timeline</th></tr></thead>
<tbody>
<tr><td>Custom Shopify theme, product and collection setup, payments, shipping and tax for your markets, conversion-focused product page and checkout, launch support</td><td>£5,600</td><td>€6,500</td><td>5–8 weeks</td></tr>
<tr><td>Custom website (not Shopify)</td><td>£4,300</td><td>€5,000</td><td>4–6 weeks</td></tr>
<tr><td>Brand identity</td><td>£3,000</td><td>€3,500</td><td>3–4 weeks</td></tr>
<tr><td>Design and development partner</td><td>£1,550 per month</td><td>€1,800 per month</td><td>Ongoing, 30 days’ notice</td></tr>
</tbody>
</table>

<p>Payment is 50% at kick-off and 50% at launch. We invoice UK and European clients in GBP or EUR, and there is no hourly billing after the quote is agreed. You can read the full scope on our <a href="/shopify">Shopify development page</a> or see how we work with <a href="/europe">European brands</a>.</p>

<h2>What should a Shopify quote include?</h2>

<p>A proposal that only lists “store design” is not a proposal. Before you compare prices, check that each quote includes these items. Leaving them out is how a cheap build turns into an expensive one.</p>

<ul>
<li>A custom theme designed around your catalogue, not a bought template with your logo dropped in.</li>
<li>Product and collection setup, including variants, filters and the metafields that help search engines understand your range.</li>
<li>Payments, shipping zones and tax settings for the countries you sell to, including UK VAT.</li>
<li>Email flows for at least welcome, abandoned checkout and order confirmation, usually through Klaviyo or Shopify Email.</li>
<li>Redirects from old URLs if you are migrating, plus a plan for pages that already rank in Google.</li>
<li>Analytics and consent: GA4, conversion tracking and a cookie banner that fits UK GDPR and PECR.</li>
<li>Core Web Vitals checked before launch, not promised for later.</li>
<li>Handover: theme access, app accounts and a walkthrough so you can edit products yourself.</li>
<li>Post-launch support for fixes in the first 30 days.</li>
</ul>

<h2>How long does a Shopify project take?</h2>

<p>Our custom builds usually run for five to eight weeks. Larger catalogues or integrations take longer, and dates are agreed in your proposal before you pay anything. A typical schedule looks like this:</p>

<ol>
<li><strong>Week 1:</strong> kick-off, catalogue review, navigation and page plan, technical setup.</li>
<li><strong>Weeks 2–3:</strong> design of the key templates: home, collection, product, cart and the checkout touchpoints.</li>
<li><strong>Weeks 4–6:</strong> theme development, product data import, apps and integrations.</li>
<li><strong>Week 7:</strong> content, email flows, speed checks and testing on real phones.</li>
<li><strong>Week 8:</strong> acceptance testing, redirects, launch and handover.</li>
</ol>

<p>The biggest cause of delay is rarely development. It is waiting for product data, photos and feedback. Clients who nominate one person to answer questions within two working days usually launch on the planned date.</p>

<h2>Where do UK brands waste money on Shopify?</h2>

<p>Most overspend we see comes from a handful of avoidable decisions:</p>

<ul>
<li><strong>Buying a theme, then paying to rebuild it.</strong> If your requirements do not fit the theme, you pay twice.</li>
<li><strong>App stacking.</strong> Every app adds weight and a monthly fee. Five apps that each do a quarter of the job will slow the store and cost more than one proper integration.</li>
<li><strong>Migrating without a redirect plan.</strong> Old collection and product URLs that disappear take their rankings and revenue with them.</li>
<li><strong>Paying for Shopify Plus too early.</strong> Unless you need custom checkout scripts, high-volume features or a multi-store setup, standard Shopify with Shopify Markets covers most growing brands.</li>
<li><strong>Paying retainer rates for small edits.</strong> Adding a banner should not need a developer. Ask for a walkthrough and templates your team can use.</li>
</ul>

<h2>Shopify, WooCommerce or a custom build?</h2>

<p>The right platform depends on who will run the store day to day. Shopify suits teams that want a reliable checkout, low maintenance and a quick route into new markets. WooCommerce gives you more freedom over plugins and hosting, and more things to maintain and secure. A custom storefront built on Next.js gives you total control over the experience, at the cost of a longer build and more ongoing support.</p>

<p>If you want an entirely bespoke experience and no platform limits, look at our <a href="/web">custom web development</a> work. For most product brands selling in the UK, Shopify is the lower-risk choice. If you also sell into Germany, our guide to selling in Germany with <a href="/shopify-agency-germany">Shopify</a> covers the language, VAT and legal pages you will need.</p>

<h2>Frequently asked questions about Shopify agency costs</h2>

<h3>Is a £2,000 Shopify store cheap or just small?</h3>
<p>Usually both. At that price you should expect a bought theme, some colour changes and a handful of products entered for you. You should not expect custom templates, conversion work, email flows or speed optimisation. It can be a sensible way to test a product, but budget for a proper build once you know the idea works.</p>

<h3>Should I pay a fixed price or an hourly rate?</h3>
<p>Prefer a fixed price for a defined scope. It puts the risk of overrun on the studio and forces both sides to agree what is included. Hourly billing makes sense for open-ended support or for small changes to an existing store.</p>

<h3>Is VAT added on top of the quote?</h3>
<p>It depends who invoices you. UK-registered agencies usually quote before VAT and add 20% on the invoice. FormiqStudio is based in India, so our UK invoices are outside the scope of UK VAT and UK businesses account for it through the reverse charge. Your accountant can confirm what applies to you.</p>

<h3>Do I need Shopify Plus?</h3>
<p>For most stores below a few million pounds in revenue, no. Standard Shopify with Shopify Markets handles multiple currencies, languages and domains. Plus is worth discussing when you need custom checkout scripts, multi-store B2B features or a high-volume plan.</p>

<h3>Can an overseas studio build my UK store?</h3>
<p>Yes. The work happens in a shared Shopify store and our working day overlaps with UK mornings. What matters is whether the studio understands UK VAT, consumer law, cookie consent and how UK shoppers expect a checkout to behave. Ask to see live UK stores they have launched, not just screenshots.</p>

<p>If you are weighing up a new store this quarter, <a href="/contact">send us your brief</a> or book a free 30-minute call. You will get a fixed quote, a milestone plan and a straight answer about whether Shopify is right for your catalogue.</p>
`;

/* ------------------------------------------------------------------ Post 2 */

const webDesignCostEuropeFaqs = [
  {
    question: 'Do quoted prices include VAT?',
    answer:
      'Check every proposal. Business-to-business quotes in the EU are usually shown net of VAT, while consumer-facing prices must include VAT. Our quotes to European businesses are in EUR or GBP and exclude any local VAT that your accountant may need to account for.',
  },
  {
    question: 'Is a custom website worth it for a small business?',
    answer:
      'If your website only needs to confirm you exist, a template is fine. If it needs to bring in enquiries, carry your brand and be found in search or AI answers, a custom build usually pays for itself faster than a template that has to be rebuilt within a year.',
  },
  {
    question: 'Should I choose a local agency or a remote team?',
    answer:
      'Local helps when you need face-to-face workshops or deep knowledge of one national market. A remote studio works well when the brief is clear, decisions are made quickly and calls are scheduled in a shared time window. Ask either way who does the actual work.',
  },
  {
    question: 'Who owns the website after launch?',
    answer:
      'You should. The domain, hosting, analytics, design files and source code should all sit in your name or be transferred to you at handover. If an agency keeps ownership of your domain or licence, treat that as a warning sign.',
  },
  {
    question: 'How much does ongoing maintenance cost?',
    answer:
      'Small fixes are usually quoted per project. Ongoing improvements are covered by our partner plan at €1,800 or £1,550 per month, which gives you a senior designer and developer on call and can be cancelled with 30 days’ notice.',
  },
];

const webDesignCostEuropeContent = `
<p>Custom websites from European agencies mostly land between €5,000 and €15,000 in 2026. Our builds start at €5,000 (£4,300) and take 4–6 weeks. A template site can cost a tenth of that, and for some businesses that is the right call. What you are paying for at the higher end is strategy, custom design, search foundations and a site your team can run without a developer on speed dial.</p>

<p>Here is what quotes look like across Europe, what actually drives the number, and the questions worth asking before you sign.</p>

<h2>How much does a website cost in Europe in 2026?</h2>

<p>Prices vary with scope and country, but most projects fit into one of these bands. The figures are indicative and exclude VAT.</p>

<table>
<thead><tr><th>Type of website</th><th>Typical range</th><th>Typical timeline</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Template site or freelancer build</td><td>€800–€3,000</td><td>1–3 weeks</td><td>New businesses testing a market</td></tr>
<tr><td>Theme-based WordPress or Webflow site</td><td>€3,000–€7,000</td><td>3–5 weeks</td><td>Small service businesses with simple needs</td></tr>
<tr><td>Custom website, 10–25 pages</td><td>€5,000–€15,000</td><td>4–8 weeks</td><td>Established businesses that need leads</td></tr>
<tr><td>Shopify or e-commerce store</td><td>€6,500–€25,000</td><td>5–12 weeks</td><td>Product brands selling across markets</td></tr>
<tr><td>Web app or portal</td><td>€15,000+</td><td>2–4 months</td><td>Bookings, dashboards, logins and data</td></tr>
</tbody>
</table>

<p>Two businesses can receive quotes of €3,000 and €12,000 for what sounds like the same brief. Usually they are not the same brief at all. One is a five-page brochure site on a bought theme. The other includes a content strategy, custom page designs, a CMS, redirects, structured data and a launch plan.</p>

<h2>Why do quotes for the same brief vary so much?</h2>

<p>When a quote surprises you, one of these five variables is usually behind it:</p>

<ul>
<li><strong>Who does the work.</strong> In London, Paris or Amsterdam a senior agency day rate is high. A studio in another region may charge less, and a larger agency may add account managers to the team. Ask who will design and build your site, and whether you will meet them.</li>
<li><strong>Template or custom design.</strong> A theme is cheaper because someone else already solved the layout. Custom design costs more because the pages are planned around your customers and your content.</li>
<li><strong>Content.</strong> Many quotes assume you will supply finished copy and photography. If you expect the agency to write and source, add 20–40%.</li>
<li><strong>Integrations.</strong> CRM, email, booking, payments, ERP or a headless CMS each add development and testing time.</li>
<li><strong>Languages and markets.</strong> Every extra language needs translated copy, navigation, metadata and hreflang tags, plus review by someone who speaks it.</li>
</ul>

<h2>What does a website cost from FormiqStudio?</h2>

<p>We publish starting prices so you can benchmark a quote before you speak to us. Every project is quoted as a fixed price after a free 30-minute call, and we invoice in EUR or GBP for European clients.</p>

<table>
<thead><tr><th>Service</th><th>From (EUR)</th><th>From (GBP)</th><th>Timeline</th></tr></thead>
<tbody>
<tr><td>Brand identity: logo, colour and type system, guidelines, templates</td><td>€3,500</td><td>£3,000</td><td>3–4 weeks</td></tr>
<tr><td>Custom website: strategy, design, Next.js or Webflow build, CMS, SEO setup, analytics</td><td>€5,000</td><td>£4,300</td><td>4–6 weeks</td></tr>
<tr><td>Shopify or e-commerce store: custom theme, payments, shipping and tax, launch support</td><td>€6,500</td><td>£5,600</td><td>5–8 weeks</td></tr>
<tr><td>Design and development partner: senior designer and developer on call</td><td>€1,800 per month</td><td>£1,550 per month</td><td>Ongoing, 30 days’ notice</td></tr>
</tbody>
</table>

<p>Half is paid at kick-off and half at launch. You can read exactly what is included on the <a href="/services">services and pricing page</a>, or see the finished work in our <a href="/portfolio/websites">website case studies</a>.</p>

<h2>What should a European web design quote include?</h2>

<p>Whether the quote is €3,000 or €13,000, these items belong in the scope. If they are missing, ask where they are and what they cost.</p>

<ul>
<li><strong>A written scope and sitemap.</strong> Page types, templates, CMS fields and who writes the copy.</li>
<li><strong>Design in the browser.</strong> Key templates designed before development, reviewed on real screens.</li>
<li><strong>Search foundations.</strong> One clear H1 per page, titles and descriptions, redirects, a sitemap and structured data.</li>
<li><strong>Consent and privacy.</strong> A cookie banner that blocks non-essential scripts until consent, a privacy policy and, where needed, an accessibility statement.</li>
<li><strong>Accessibility.</strong> If you sell to consumers online, check whether the European Accessibility Act applies to you. Since 28 June 2025 it covers a range of services, including e-commerce, so keyboard navigation, contrast and alt text are no longer optional polish.</li>
<li><strong>Analytics that measure enquiries.</strong> GA4, Search Console and conversion events that match how your sales team defines a lead.</li>
<li><strong>Handover and ownership.</strong> Domain, hosting, source code, design files and a walkthrough for your team.</li>
<li><strong>Post-launch support.</strong> A defined window for fixes and small tweaks after launch.</li>
</ul>

<h2>Does the agency’s location still matter?</h2>

<p>For most service businesses, less than it used to. The work happens in a staging link and on video calls. What matters is a usable overlap in working hours, a clear written process and a portfolio you can check.</p>

<p>We are based in Durgapur, India, and work remotely with clients across the UK, Ireland, Germany, the Netherlands, France, Sweden and wider Europe. Our working day runs 10:00–19:00 IST, which is 04:30–13:30 UTC and overlaps with European mornings. Calls are in English, and for German, French or Dutch storefronts we work with native-language reviewers before launch. You can read more about how we work with <a href="/europe">European brands</a> or our <a href="/web-design-uk">UK web design page</a>.</p>

<p>What you do not get is a local office to walk into. What you do get is the people doing the work, without a sales layer between you and them.</p>

<h2>How long does a website project take in Europe?</h2>

<p>A custom website usually takes four to six weeks from kick-off. Translations, large catalogues or approval processes with several stakeholders push it towards eight to ten. To keep things moving we agree milestones in the proposal and ask for one decision-maker who can give consolidated feedback.</p>

<ol>
<li><strong>Week 1:</strong> kick-off, sitemap, page plan and content checklist.</li>
<li><strong>Weeks 2–3:</strong> design of the home page and key templates, reviewed live.</li>
<li><strong>Weeks 3–5:</strong> build in weekly milestones, CMS setup, content entry.</li>
<li><strong>Week 5:</strong> SEO, analytics, consent, speed and accessibility checks.</li>
<li><strong>Week 6:</strong> final testing, launch, training and handover.</li>
</ol>

<h2>What changes between the UK, Germany and the Nordics?</h2>

<p>The design and build process is the same. The local details are not:</p>

<ul>
<li><strong>United Kingdom.</strong> Prices in GBP, VAT at 20%, UK GDPR and PECR for cookies and marketing, and consumer distance-selling rules. Tone tends to be direct and benefit-led.</li>
<li><strong>Germany.</strong> German-language pages and legal texts are expected, including an Impressum, a Datenschutzerklärung and clear cancellation rights. German buyers read technical detail closely. Our <a href="/shopify-agency-germany">Shopify agency Germany</a> page covers the store-specific rules.</li>
<li><strong>Netherlands and Nordics.</strong> English is often acceptable for B2B, but local payment options such as iDEAL, and local currencies where relevant, matter at checkout. Swedish and Danish buyers tend to expect restrained, clear design.</li>
<li><strong>Cross-border VAT.</strong> If you sell physical goods to consumers in other EU countries, EU VAT rules and the One Stop Shop may apply. It is worth a short conversation with your accountant before launch, not after.</li>
</ul>

<h2>Frequently asked questions</h2>

<h3>Do quoted prices include VAT?</h3>
<p>Check every proposal. Business-to-business quotes in the EU are usually shown net of VAT, while consumer-facing prices must include VAT. Our quotes to European businesses are in EUR or GBP and exclude any local VAT that your accountant may need to account for.</p>

<h3>Is a custom website worth it for a small business?</h3>
<p>If your website only needs to confirm you exist, a template is fine. If it needs to bring in enquiries, carry your brand and be found in search or AI answers, a custom build usually pays for itself faster than a template that has to be rebuilt within a year.</p>

<h3>Should I choose a local agency or a remote team?</h3>
<p>Local helps when you need face-to-face workshops or deep knowledge of one national market. A remote studio works well when the brief is clear, decisions are made quickly and calls are scheduled in a shared time window. Ask either way who does the actual work.</p>

<h3>Who owns the website after launch?</h3>
<p>You should. The domain, hosting, analytics, design files and source code should all sit in your name or be transferred to you at handover. If an agency keeps ownership of your domain or licence, treat that as a warning sign.</p>

<h3>How much does ongoing maintenance cost?</h3>
<p>Small fixes are usually quoted per project. Ongoing improvements are covered by our partner plan at €1,800 or £1,550 per month, which gives you a senior designer and developer on call and can be cancelled with 30 days’ notice.</p>

<p>If you are planning a website or a rebuild in 2026, <a href="/contact">send us your brief</a> or book a free 30-minute call. You will get a fixed quote and a milestone plan, and a clear answer on whether you need a custom build at all. If you are reading from India, our <a href="/blog/business-website-cost-india-2026">guide to website costs in India</a> uses rupee pricing instead.</p>
`;

/* ------------------------------------------------------------------ Post 3 */

const shopifyGermanyFaqs = [
  {
    question: 'Do I have to offer a right of withdrawal (Widerrufsrecht)?',
    answer:
      'If you sell to consumers in Germany, yes. You must inform them about their right of withdrawal, provide the model withdrawal form and, since 2022, show a clearly visible withdrawal button for eligible contracts. Have your texts checked by a German lawyer or a specialist legal service.',
  },
  {
    question: 'Can a UK or Indian store sell into Germany after Brexit?',
    answer:
      'Yes. You can sell to German customers from anywhere, but import VAT and customs duties may apply to goods shipped from outside the EU, which makes delivery slower and more expensive. Many brands hold stock in an EU fulfilment centre to avoid that.',
  },
  {
    question: 'Do I need a German VAT registration?',
    answer:
      'It depends on where your business is based, where your stock is held and how much you sell. If you store goods in Germany or exceed EU distance-selling thresholds, you will usually need to register. Talk to a tax adviser who knows German and EU VAT before you launch.',
  },
  {
    question: 'Should prices in Germany show VAT?',
    answer:
      'Yes. Prices shown to consumers must include VAT, and you should state delivery costs clearly next to the price. A typical format is a gross price followed by “inkl. MwSt., zzgl. Versand”.',
  },
  {
    question: 'Does Shopify produce compliant German invoices?',
    answer:
      'Shopify can produce order documents, but German invoices have formal requirements such as sequential numbering and specific details. Most German shops connect an invoicing app or accounting tool like sevDesk, Lexoffice or Billbee. Ask your accountant which setup they recommend.',
  },
];

const shopifyGermanyContent = `
<p>Selling in Germany in 2026 takes more than translating your storefront. German shoppers expect prices in euros including VAT, familiar payment methods such as PayPal, Klarna and SEPA, clear delivery dates, and legal pages that match German consumer law. Get those right and the market rewards you with some of the highest online-spending customers in Europe.</p>

<p>This guide covers what a German Shopify store needs, from VAT and invoices to checkout and shipping, without pretending to be legal advice.</p>

<h2>What does a German online shopper expect in 2026?</h2>

<p>German buyers are careful and comparison-driven. Before they enter card details they want to know who they are buying from, when the parcel will arrive and what happens if they want to send it back. In practice that means:</p>

<ul>
<li>German-language product pages, navigation, checkout and emails, written by someone fluent rather than run through a translator.</li>
<li>Prices in euros, shown gross with VAT included, and delivery costs stated clearly.</li>
<li>Familiar payment methods: PayPal, Klarna, SEPA direct debit, credit card and purchase on invoice.</li>
<li>A delivery time frame on the product page and in the cart, not just “shipping calculated at checkout”.</li>
<li>An Impressum, privacy policy, terms and conditions and a right of withdrawal that match German law.</li>
<li>Tracking from DHL, DPD, Hermes or Deutsche Post, and a simple returns process.</li>
<li>Trust signals: reviews, a real address, a phone number or email that answers.</li>
</ul>

<h2>Which legal pages does a German Shopify store need?</h2>

<p>German consumer law is strict about information. These pages belong in your footer and should be easy to find from every page:</p>

<ul>
<li><strong>Impressum.</strong> Your company name, legal form, address, contact details, responsible person and, where relevant, commercial register and VAT ID.</li>
<li><strong>Datenschutzerklärung.</strong> A privacy policy explaining what data you collect, why, and which tools and processors are involved, including Shopify, apps, analytics and payment providers.</li>
<li><strong>AGB.</strong> General terms and conditions for orders and delivery.</li>
<li><strong>Widerrufsrecht.</strong> Withdrawal instructions and the model withdrawal form. Consumer contracts made online also need a clearly visible withdrawal button in your shop.</li>
<li><strong>Versand und Zahlung.</strong> A clear overview of shipping costs, delivery times, payment methods and returns.</li>
<li><strong>Cookie consent.</strong> Non-essential scripts such as analytics and marketing pixels must wait for consent. In Germany this is enforced through the telecom and data protection rules, usually shortened to TDDDG and GDPR.</li>
</ul>

<p>We are a design and development studio, not a law firm. Have your legal texts drawn up or checked by a German solicitor or a legal template service that specialises in e-commerce. It costs a few hundred euros and avoids far larger problems.</p>

<h2>How does VAT work for a Shopify store in Germany?</h2>

<p>Germany’s standard VAT rate is 19%. A reduced rate of 7% applies to certain goods, such as books and some food, but most online products are standard-rated. When you show prices to consumers, they must include VAT.</p>

<p>For a business-to-consumer shop, the main situations are:</p>

<ul>
<li><strong>Small businesses (Kleinunternehmer).</strong> Under §19 of the German VAT Act you may be exempt from charging VAT if your turnover stayed below €25,000 in the previous calendar year and stays below €100,000 in the current one. You still need to follow invoice rules carefully.</li>
<li><strong>Selling from Germany to other EU countries.</strong> Above certain thresholds, VAT is charged in the customer’s country. The One Stop Shop in the EU allows you to report those sales in one place. Shopify’s tax settings can apply these rates once you tell them where you hold stock and where you are registered.</li>
<li><strong>Selling from outside the EU.</strong> If you ship into Germany from the UK, India or the US, import VAT and customs duties can apply on arrival, which slows delivery and annoys customers. Holding stock in an EU fulfilment centre usually pays for itself once orders reach a steady volume.</li>
<li><strong>Invoices.</strong> Shopify’s own order documents do not always meet German invoice requirements, such as sequential numbering and specific mandatory fields. Most merchants connect an invoicing tool like sevDesk, Lexoffice or Billbee, or their accountant’s system.</li>
</ul>

<p>VAT rules depend on your specific business. Confirm the setup with a tax adviser before you take the first order, and ask them which reports they need from Shopify.</p>

<h2>Which payment methods matter most in Germany?</h2>

<p>Card-only checkout loses orders in Germany. Shoppers here are attached to a few familiar methods, and many do not own a credit card at all.</p>

<table>
<thead><tr><th>Payment method</th><th>Why it matters</th><th>Good to know</th></tr></thead>
<tbody>
<tr><td>PayPal</td><td>Widely trusted and expected by almost every buyer</td><td>Set up PayPal Express buttons in the cart and product page</td></tr>
<tr><td>Klarna</td><td>Pay later, invoice and instalments</td><td>Popular with younger shoppers and higher basket values</td></tr>
<tr><td>SEPA direct debit</td><td>Everyday bank-to-bank payment</td><td>Low cost per transaction, strong local familiarity</td></tr>
<tr><td>Credit and debit card</td><td>Still needed for international and business buyers</td><td>Show card logos clearly at checkout</td></tr>
<tr><td>Purchase on invoice</td><td>A traditional habit, often handled through Klarna</td><td>Check credit risk and fees before offering it</td></tr>
</tbody>
</table>

<p>Also offer guest checkout. Forcing customers to create an account before they can pay is one of the quickest ways to lose a German order.</p>

<h2>Which shipping options should a German store offer?</h2>

<p>Germany has one of the densest parcel networks in Europe, and buyers have favourites. DHL is the most recognised, followed by DPD, Hermes and Deutsche Post for letter-sized items. We can set up your shipping zones and rates, but the carrier choice should come from your fulfilment partner or warehouse.</p>

<p>What matters more than the carrier is clarity:</p>

<ul>
<li>State the delivery time on the product page, for example “Lieferung in 2–3 Werktagen”.</li>
<li>Show shipping costs before checkout, and say which orders qualify for free shipping.</li>
<li>Offer tracked shipping and put the tracking link in the dispatch email.</li>
<li>Explain returns in the footer, including who pays the return postage.</li>
<li>Set expectations for shipments from outside the EU, including potential customs charges.</li>
</ul>

<h2>How do you make a German Shopify store convert?</h2>

<p>Once the legal and technical basics are in place, conversion comes from the same things that work everywhere, done with German thoroughness:</p>

<ul>
<li><strong>Write for German readers.</strong> Machined translation reads oddly to native speakers and undermines trust. Have the pages reviewed by a native speaker.</li>
<li><strong>Give technical detail.</strong> German buyers read specifications, dimensions, materials and compatibility. A detailed product table on each page earns its place.</li>
<li><strong>Use local trust signals.</strong> Reviews with verified buyers, clear contact details and a returns promise do more than generic badges.</li>
<li><strong>Keep the checkout in German.</strong> Currency, language, payment methods and delivery times should all feel local from the cart onwards.</li>
<li><strong>Answer questions before they are asked.</strong> A short FAQ on shipping, returns, warranty and payment reduces abandoned checkouts and support emails.</li>
</ul>

<h2>How much does a German Shopify setup cost and how long does it take?</h2>

<p>Our Shopify builds start at €6,500 (£5,600) and take 5–8 weeks. That covers a custom theme, product and collection setup, payments, shipping and tax settings for your markets, a conversion-focused product page and checkout, and launch support. We invoice in EUR or GBP, with 50% due at kick-off and 50% at launch.</p>

<p>German legal texts and translations are handled together with your lawyer or a native-language reviewer, so the store goes live with the right pages rather than “coming soon” placeholders. You can see our scope on the <a href="/shopify">Shopify development page</a>, read more on the <a href="/shopify-agency-germany">Shopify agency Germany page</a>, or look at our <a href="/work/luxehouse">LuxeHouse storefront case study</a> for an example of a configurator-led shop. If you also sell across the EU, start with our <a href="/europe">European markets overview</a>.</p>

<h2>Frequently asked questions about selling in Germany</h2>

<h3>Do I have to offer a right of withdrawal (Widerrufsrecht)?</h3>
<p>If you sell to consumers in Germany, yes. You must inform them about their right of withdrawal, provide the model withdrawal form and, since 2022, show a clearly visible withdrawal button for eligible contracts. Have your texts checked by a German lawyer or a specialist legal service.</p>

<h3>Can a UK or Indian store sell into Germany after Brexit?</h3>
<p>Yes. You can sell to German customers from anywhere, but import VAT and customs duties may apply to goods shipped from outside the EU, which makes delivery slower and more expensive. Many brands hold stock in an EU fulfilment centre to avoid that.</p>

<h3>Do I need a German VAT registration?</h3>
<p>It depends on where your business is based, where your stock is held and how much you sell. If you store goods in Germany or exceed EU distance-selling thresholds, you will usually need to register. Talk to a tax adviser who knows German and EU VAT before you launch.</p>

<h3>Should prices in Germany show VAT?</h3>
<p>Yes. Prices shown to consumers must include VAT, and you should state delivery costs clearly next to the price. A typical format is a gross price followed by “inkl. MwSt., zzgl. Versand”.</p>

<h3>Does Shopify produce compliant German invoices?</h3>
<p>Shopify can produce order documents, but German invoices have formal requirements such as sequential numbering and specific details. Most German shops connect an invoicing app or accounting tool like sevDesk, Lexoffice or Billbee. Ask your accountant which setup they recommend.</p>

<p>Planning a German storefront for 2026? <a href="/contact">Send us a short brief</a> with your product range and target countries, and we will come back with a fixed scope, timeline and quote. If you are launching a store elsewhere first, our <a href="/blog/shopify-agency-cost-uk-2026">guide to Shopify agency costs in the UK</a> explains what drives the budget.</p>
`;

/* ------------------------------------------------------------------ Post 4 */

const geoGuideFaqs = [
  {
    question: 'Can I track traffic from ChatGPT and Perplexity?',
    answer:
      'Partly. GA4 shows referrals from domains such as chatgpt.com and perplexity.ai, though many app users arrive as direct traffic. Search Console does not yet show AI assistant impressions. Treat referral clicks, branded search volume and sales-cycle feedback as a cluster of signals rather than one perfect number.',
  },
  {
    question: 'Does GEO replace SEO?',
    answer:
      'No. AI answer engines draw on the same crawled web that search engines do. A site that ranks well, loads fast and is structured cleanly has a head start in AI answers. GEO adds clearer answers, better structured data and explicit permissions for AI crawlers on top.',
  },
  {
    question: 'What is llms.txt?',
    answer:
      'llms.txt is a plain Markdown file at your domain root that summarises who you are, what you offer and which pages matter, in a format language models can read easily. It is a proposal rather than a standard, and no engine is obliged to use it, but it is quick to publish and helps explain your site.',
  },
  {
    question: 'How long does GEO take to show results?',
    answer:
      'Technical changes such as crawler access and structured data can be picked up within days to weeks. New content usually takes a couple of months to be crawled and trusted. AI answers change on their own schedule, so expect steady improvement rather than a switch flipping.',
  },
  {
    question: 'Does GEO work for local businesses?',
    answer:
      'Yes. Questions like “best dentist in Leeds” or “Shopify agency in Berlin” are being answered by AI assistants. They lean on your Google Business Profile, reviews, consistent business details and pages that answer local questions clearly.',
  },
];

const geoGuideContent = `
<p>Getting found in AI search means making your website easy for tools like ChatGPT, Perplexity, Gemini, Copilot and Google AI Overviews to read, trust and quote. That discipline now has a name: generative engine optimisation, or GEO. It is less mysterious than the acronym suggests. Most of it is good technical SEO, clearer writing and consistent business information.</p>

<p>This guide explains how AI answers choose their sources, what you can control and what to do first.</p>

<h2>What is GEO and how is it different from SEO?</h2>

<p>Classic SEO tries to earn a link at the top of a page of search results. GEO tries to get your business named inside the answer itself, with or without a link. Search engines still matter, because AI tools rely on them and on the open web, but the unit of success changes from a ranking position to a citation.</p>

<table>
<thead><tr><th>Discipline</th><th>What it aims at</th><th>Main levers</th><th>How you measure it</th></tr></thead>
<tbody>
<tr><td>SEO</td><td>Ranking links on search results pages</td><td>Keywords, content, links, page speed, technical health</td><td>Impressions, clicks, average position in Search Console</td></tr>
<tr><td>GEO</td><td>Being cited in AI-generated answers</td><td>Clear answers, structured data, crawler access, consistent entities, third-party mentions</td><td>Referral traffic, brand searches, manual prompts, sales feedback</td></tr>
<tr><td>AEO</td><td>Winning featured snippets and voice answers</td><td>Direct question-and-answer formatting, concise definitions</td><td>Snippet ownership, zero-click impressions</td></tr>
</tbody>
</table>

<p>In practice the three overlap. A page that answers a question in its first two sentences, backs it up with detail and is marked up with structured data can rank in Google, appear in an AI Overview and get quoted by Perplexity.</p>

<h2>How do AI search engines choose which businesses to cite?</h2>

<p>No one outside the model providers knows the full recipe, and it changes. What is visible from testing and from how these systems are built comes down to a few things:</p>

<ul>
<li><strong>Can the crawler read your site?</strong> If robots.txt blocks GPTBot, PerplexityBot or Google-Extended, you cannot be quoted from your own pages.</li>
<li><strong>Is your content in the HTML?</strong> Server-rendered text is easy to extract. Copy that only appears after several clicks or client-side scripts may be missed.</li>
<li><strong>Can the model tell who you are?</strong> Consistent business name, address, phone, services and social profiles, backed by Organisation schema, help an AI connect the dots.</li>
<li><strong>Do your pages answer real questions?</strong> Pages written as question-and-answer pairs give the model a neat extract to reuse.</li>
<li><strong>Do other sites corroborate you?</strong> Reviews, directories, press mentions and social profiles give a model independent reasons to trust the name.</li>
<li><strong>Is the information fresh?</strong> Visible update dates and current prices make a page a safer source than one from 2021.</li>
</ul>

<h2>How do you check whether AI engines can read your website?</h2>

<p>Start with a 20-minute audit. You can do most of it yourself in a browser.</p>

<ol>
<li><strong>Read your robots.txt.</strong> Open yourdomain.com/robots.txt. Make sure the main AI crawlers, including GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended and Applebot-Extended, are not disallowed. Blocking them is a valid choice for publishers, but it also removes you from the answers.</li>
<li><strong>View the source of your key pages.</strong> Right-click and choose “View page source”. If your main headline, service copy and prices are not in the HTML, many crawlers will not see them.</li>
<li><strong>Check for JSON-LD.</strong> Look for script tags of type application/ld+json with Organisation, LocalBusiness, Service, FAQPage or Article data. Test them in the Schema Markup Validator.</li>
<li><strong>Look at your sitemap.</strong> It should list every page you want found, with a recent lastmod date and no dead or noindexed URLs.</li>
<li><strong>Publish an llms.txt.</strong> A plain summary at yourdomain.com/llms.txt, written in Markdown, helps AI systems find your key pages. It is quick to add and harmless if ignored.</li>
<li><strong>Ask the tools about yourself.</strong> Open ChatGPT, Perplexity and Gemini and ask “What does [your business] do?” and “Who are the best [your service] in [your city]?”. Note what they get wrong.</li>
</ol>

<h2>Which content formats get quoted most?</h2>

<p>Answer engines like content they can lift without rewriting. These formats work hardest:</p>

<ul>
<li><strong>Direct answers first.</strong> A 40–70 word answer right under the heading, then the detail. The opening paragraph should stand alone.</li>
<li><strong>Question headings.</strong> Use the wording buyers use: “How much does a Shopify store cost in the UK?” rather than “Pricing”.</li>
<li><strong>Tables with numbers.</strong> Prices, timelines, comparisons and specifications in a table are easy to extract accurately.</li>
<li><strong>Numbered steps.</strong> Processes, checklists and how-to sections are routinely turned into summaries.</li>
<li><strong>Definitions and comparisons.</strong> “What is X?” and “X vs Y” pages earn citations because the question is unambiguous.</li>
<li><strong>Dates and sources.</strong> Say when a page was updated and where a number comes from. Models are more likely to cite content that looks accountable.</li>
</ul>

<h2>What technical signals matter for GEO?</h2>

<p>You do not need to rebuild your site. You do need the basics to be right, because a model cannot cite what it cannot parse.</p>

<table>
<thead><tr><th>Signal</th><th>What good looks like</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Server-rendered HTML</td><td>Headings, body copy, prices and FAQ answers in the initial HTML</td><td>Crawlers extract text without running complex scripts</td></tr>
<tr><td>Structured data</td><td>Organisation, LocalBusiness, Service, FAQPage, Article, BreadcrumbList in JSON-LD</td><td>Machines read your entity, location and offer without guessing</td></tr>
<tr><td>Heading order</td><td>One H1, then H2 sections, then H3 detail</td><td>Models chunk pages by heading to find the relevant passage</td></tr>
<tr><td>Internal links</td><td>Descriptive links between services, guides and case studies</td><td>Shows which pages belong together and what they are about</td></tr>
<tr><td>Canonical tags</td><td>One self-referencing canonical per page</td><td>Prevents duplicate versions competing as sources</td></tr>
<tr><td>Sitemap and robots.txt</td><td>Clean sitemap, AI crawlers allowed, sitemap declared</td><td>Gets pages discovered and crawled</td></tr>
<tr><td>Entity consistency</td><td>Same name, address, phone and social links everywhere</td><td>Lets AI match your site to your reviews and profiles</td></tr>
</tbody>
</table>

<h2>How do you earn mentions that AI models trust?</h2>

<p>AI answers are shaped by what other people say about you, not only by your own website. A company that only writes about itself has a harder time being recommended.</p>

<ul>
<li><strong>Reviews.</strong> Ask satisfied customers for reviews on Google, Trustpilot, Clutch or your sector’s platforms. Recent, specific reviews are worth more than a score with no words.</li>
<li><strong>Directories and profiles.</strong> Complete your Google Business Profile, LinkedIn company page, industry directories and chambers of commerce. Fill every field and keep the details identical.</li>
<li><strong>Local press and podcasts.</strong> A useful interview, a comment on a local issue or a podcast appearance gives models independent text to draw on.</li>
<li><strong>Original data.</strong> Small surveys, price benchmarks or lessons from your own projects are the kind of detail writers cite and models repeat.</li>
<li><strong>Community answers.</strong> Where your buyers ask questions on Reddit, LinkedIn or forums, answer helpfully as a person. Do not post marketing copy; it gets ignored or removed.</li>
</ul>

<h2>What does GEO look like in practice for a small business?</h2>

<p>Here is a sensible first month. It is deliberately dull. Dull, in this case, works.</p>

<ol>
<li><strong>Week 1: audit.</strong> Check robots.txt, source HTML, structured data, sitemap and Search Console. Ask ChatGPT and Perplexity what they say about your business and write down the errors.</li>
<li><strong>Week 2: fix the plumbing.</strong> Allow the main AI crawlers, add or repair schema on your home, service and contact pages, publish an llms.txt and submit your sitemap.</li>
<li><strong>Week 3: rewrite five pages.</strong> Home, services, pricing and two key guides. Add a direct answer under each H2, real numbers in a table and a genuine FAQ with FAQPage markup.</li>
<li><strong>Week 4: publish and measure.</strong> Publish one substantial guide, update your Google Business Profile, ask three happy customers for a fresh review and set up a simple monthly check of AI referrals and brand searches.</li>
</ol>

<p>We do this for our own studio and for clients. If you would like help with the audit or the rewrite, look at our <a href="/marketing">SEO and growth services</a>, see how we work with <a href="/europe">European brands</a>, or read our <a href="/blog/seo-small-businesses-simple-guide">plain-English SEO guide for small businesses</a>. Ready to talk? <a href="/contact">Book a free 30-minute call</a> or see <a href="/services">what a project includes</a>.</p>

<h2>Frequently asked questions about GEO</h2>

<h3>Can I track traffic from ChatGPT and Perplexity?</h3>
<p>Partly. GA4 shows referrals from domains such as chatgpt.com and perplexity.ai, though many app users arrive as direct traffic. Search Console does not yet show AI assistant impressions. Treat referral clicks, branded search volume and sales-cycle feedback as a cluster of signals rather than one perfect number.</p>

<h3>Does GEO replace SEO?</h3>
<p>No. AI answer engines draw on the same crawled web that search engines do. A site that ranks well, loads fast and is structured cleanly has a head start in AI answers. GEO adds clearer answers, better structured data and explicit permissions for AI crawlers on top.</p>

<h3>What is llms.txt?</h3>
<p>llms.txt is a plain Markdown file at your domain root that summarises who you are, what you offer and which pages matter, in a format language models can read easily. It is a proposal rather than a standard, and no engine is obliged to use it, but it is quick to publish and helps explain your site.</p>

<h3>How long does GEO take to show results?</h3>
<p>Technical changes such as crawler access and structured data can be picked up within days to weeks. New content usually takes a couple of months to be crawled and trusted. AI answers change on their own schedule, so expect steady improvement rather than a switch flipping.</p>

<h3>Does GEO work for local businesses?</h3>
<p>Yes. Questions like “best dentist in Leeds” or “Shopify agency in Berlin” are being answered by AI assistants. They lean on your Google Business Profile, reviews, consistent business details and pages that answer local questions clearly.</p>

<p>Want a second opinion on your own site? Send us your URL through the <a href="/contact">contact page</a> and we will reply with the three changes that would help you most in AI search.</p>
`;

/* ------------------------------------------------------------------ Export */

export const LOCAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'local-shopify-agency-cost-uk-2026',
    title: 'How Much Does a Shopify Agency Cost in the UK in 2026?',
    slug: 'shopify-agency-cost-uk-2026',
    excerpt:
      'What UK brands actually pay for Shopify design and development in 2026, from template tweaks to custom builds, with real numbers and the red flags to avoid.',
    content: shopifyAgencyCostUkContent.trim(),
    date: '2026-12-29T09:00:00.000Z',
    updated: '2026-12-29T09:00:00.000Z',
    coverImage: UNSPLASH('photo-1556742049-0cfed4f6a45d'),
    category: 'E-commerce',
    tags: ['Shopify', 'Pricing', 'United Kingdom', 'E-commerce', 'Agency'],
    readingTime: 9,
    author: AUTHOR,
    faqs: shopifyAgencyCostUkFaqs,
  },
  {
    id: 'local-web-design-agency-cost-europe-2026',
    title: 'How Much Does a Web Design Agency Cost in Europe in 2026?',
    slug: 'web-design-agency-cost-europe-2026',
    excerpt:
      'What European businesses pay a web design agency in 2026 by project type and scope, what drives the quote, and the questions to ask before signing.',
    content: webDesignCostEuropeContent.trim(),
    date: '2026-12-28T09:00:00.000Z',
    updated: '2026-12-28T09:00:00.000Z',
    coverImage: UNSPLASH('photo-1467232004584-a241de8bcf5d'),
    category: 'Web Development',
    tags: ['Web Design', 'Pricing', 'Europe', 'Small Business', 'Agency'],
    readingTime: 9,
    author: AUTHOR,
    faqs: webDesignCostEuropeFaqs,
  },
  {
    id: 'local-shopify-store-setup-germany-2026',
    title: 'Shopify Store Setup in Germany: VAT, Language & Checkout',
    slug: 'shopify-store-setup-germany-2026',
    excerpt:
      'What German shoppers expect in 2026: correct VAT and invoices, a German checkout, DHL and DPD shipping, clear cancellation rules and the pages you must have.',
    content: shopifyGermanyContent.trim(),
    date: '2026-12-27T09:00:00.000Z',
    updated: '2026-12-27T09:00:00.000Z',
    coverImage: UNSPLASH('photo-1522542550221-31fd19575a2d'),
    category: 'E-commerce',
    tags: ['Shopify', 'Germany', 'E-commerce', 'VAT', 'Conversion'],
    readingTime: 9,
    author: AUTHOR,
    faqs: shopifyGermanyFaqs,
  },
  {
    id: 'local-get-found-in-ai-search-geo-guide-2026',
    title: 'How to Get Your Business Found in AI Search: 2026 GEO Guide',
    slug: 'get-found-in-ai-search-geo-guide-2026',
    excerpt:
      'A practical, jargon-free guide to generative engine optimisation: how to get quoted by ChatGPT, Perplexity, Gemini and Google AI Overviews in 2026.',
    content: geoGuideContent.trim(),
    date: '2026-12-26T09:00:00.000Z',
    updated: '2026-12-26T09:00:00.000Z',
    coverImage: UNSPLASH('photo-1562577309-4932fdd64cd1'),
    category: 'Digital Marketing',
    tags: ['SEO', 'GEO', 'AI Search', 'Content Marketing', 'Digital Marketing'],
    readingTime: 9,
    author: AUTHOR,
    faqs: geoGuideFaqs,
  },
];
