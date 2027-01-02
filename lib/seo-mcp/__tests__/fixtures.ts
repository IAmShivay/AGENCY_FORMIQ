/** Deterministic HTML fixtures shared by the SEO MCP tests. */

export const GOOD_TITLE = 'Shopify Development Agency for UK Brands | FormiqStudio';
export const GOOD_DESCRIPTION =
  'FormiqStudio builds high-converting Shopify stores for UK and European brands — fixed quotes, 15-day launches and a team that ships fast.';
export const GOOD_URL = 'https://www.formiqstudio.in/shopify';

const FILLER =
  'We design conversion-focused Shopify storefronts with fast page loads, clean product pages, smart collections and a checkout flow tested for UK shoppers. ';

const GOOD_JSONLD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': 'https://www.formiqstudio.in/#professional-service',
      name: 'FormiqStudio',
      url: 'https://www.formiqstudio.in',
      telephone: '+91-8918349445',
      email: 'hello@formiqstudio.in',
      address: { '@type': 'PostalAddress', addressLocality: 'Durgapur', addressCountry: 'IN' },
      areaServed: [{ '@type': 'Country', name: 'United Kingdom' }, { '@type': 'Country', name: 'Germany' }],
      sameAs: [
        'https://www.linkedin.com/company/formiqstudio',
        'https://www.instagram.com/formiqstudio_/',
        'https://www.youtube.com/@formiq-studio',
      ],
    },
    {
      '@type': 'Article',
      headline: 'Shopify Development Agency for UK Brands',
      author: { '@type': 'Person', name: 'Shivay Sharma' },
      datePublished: '2026-01-10',
      dateModified: '2026-01-15',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Do you work with UK brands remotely?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes, FormiqStudio works remotely with UK and European brands.' },
        },
      ],
    },
  ],
};

/** A page that should pass almost every SEO + GEO check. */
export function goodPageHtml(): string {
  return `<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8" />
  <title>${GOOD_TITLE}</title>
  <meta name="description" content="${GOOD_DESCRIPTION}" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="canonical" href="${GOOD_URL}" />
  <link rel="alternate" hreflang="en-GB" href="${GOOD_URL}" />
  <link rel="alternate" hreflang="en" href="${GOOD_URL}" />
  <meta property="og:title" content="${GOOD_TITLE}" />
  <meta property="og:description" content="${GOOD_DESCRIPTION}" />
  <meta property="og:image" content="https://www.formiqstudio.in/og/shopify.png" />
  <meta property="og:url" content="${GOOD_URL}" />
  <meta name="twitter:card" content="summary_large_image" />
  <script type="application/ld+json">${JSON.stringify(GOOD_JSONLD)}</script>
</head>
<body>
  <header>
    <nav>
      <a href="/">Home</a>
      <a href="/services">Services</a>
      <a href="/shopify">Shopify</a>
      <a href="/portfolio">Portfolio</a>
      <a href="/contact">Contact</a>
      <a href="https://www.linkedin.com/company/formiqstudio">LinkedIn</a>
    </nav>
  </header>
  <main>
    <h1>Shopify Development Agency for UK Brands</h1>
    <p>FormiqStudio builds fast, conversion-focused Shopify stores for UK and European brands. Fixed quotes, clear timelines and a team that ships in about 15 days.</p>
    <h2>What we build</h2>
    <ul>
      <li>Custom Shopify themes and storefronts</li>
      <li>Product, collection and checkout optimisation</li>
      <li>Analytics, email and CRM integrations</li>
    </ul>
    <h2>How much does a Shopify store cost in the UK?</h2>
    <p>Every project is scoped and quoted as a fixed price in GBP before work starts, so you know the cost upfront.</p>
    <table>
      <thead><tr><th>Package</th><th>Typical timeline</th><th>Billing</th></tr></thead>
      <tbody><tr><td>Launch store</td><td>15 days</td><td>GBP</td></tr><tr><td>Growth store</td><td>4–6 weeks</td><td>GBP</td></tr></tbody>
    </table>
    <h2>Why UK and European brands choose FormiqStudio</h2>
    <p>${FILLER.repeat(12)}</p>
    <img src="/images/shopify-storefront.png" alt="Shopify storefront built by FormiqStudio for a UK brand" />
    <h2>How the process works</h2>
    <p>${FILLER.repeat(12)}</p>
    <p>${FILLER.repeat(10)}</p>
    <section>
      <h2>FAQs</h2>
      <h3>Do you work with UK brands remotely?</h3>
      <p>Yes. FormiqStudio works with clients across the UK, Ireland, Germany, the Netherlands, France and Sweden. Calls are in English and updates are shared asynchronously.</p>
      <h3>How long does a Shopify build take?</h3>
      <p>Most marketing stores go live in around 15 days; larger builds run in clear milestones.</p>
    </section>
  </main>
  <footer>© FormiqStudio</footer>
</body>
</html>`;
}

/** A thin, broken page that should fail most SEO + GEO checks. */
export function thinPageHtml(): string {
  return `<!doctype html>
<html>
<head>
  <title>Hi</title>
  <meta name="robots" content="noindex, follow" />
  <script type="application/ld+json">{ not valid json </script>
</head>
<body>
  <p>Tiny page.</p>
  <img src="/a.png" />
  <img src="/b.png" alt="" />
  <img src="/c.png" alt="" />
</body>
</html>`;
}

export const ROBOTS_ALLOW_ALL = `# AI friendly robots file
User-agent: *
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-Web
User-agent: PerplexityBot
User-agent: Googlebot
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: Bingbot
User-agent: CCBot
User-agent: Amazonbot
Allow: /
Disallow: /api/
Sitemap: https://www.formiqstudio.in/sitemap.xml
`;

export const ROBOTS_BLOCK_AI = `User-agent: *
Allow: /

User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

Sitemap: https://www.formiqstudio.in/sitemap.xml
`;

export const LLMS_GOOD = `# FormiqStudio — llms.txt

> FormiqStudio is an independent design and development studio for growing brands in the UK, Germany, the Netherlands and wider Europe.

## Services
- [Web design](https://www.formiqstudio.in/web)
- [Shopify](https://www.formiqstudio.in/shopify)
- [Mobile apps](https://www.formiqstudio.in/mobile)

## Work
- [ClearCRM](https://www.formiqstudio.in/work/clearcrm)
- [NULLFORGE](https://www.formiqstudio.in/work/nullforge)

## Insights
- [Guide](https://www.formiqstudio.in/blog/guide)

## Contact
- [Contact](https://www.formiqstudio.in/contact)
- [About](https://www.formiqstudio.in/about)
- [Portfolio](https://www.formiqstudio.in/portfolio)
`;
