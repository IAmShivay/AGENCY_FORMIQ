/**
 * Blog SEO helpers shared by the post route: clean SERP titles for legacy posts
 * whose full H1 gets truncated, and a small set of contextual links from each
 * article to the service and market pages that go with it.
 *
 * House rules: prices mirror lib/pricing.ts, every href must be a live route,
 * and descriptions stay plain and factual.
 */

/** Final document titles (30–60 characters) for posts whose full title is too long for a SERP. */
export const BLOG_TITLE_OVERRIDES: Readonly<Record<string, string>> = {
  'landing-page-design-7-elements-convert-visitors-customers':
    'Landing Page Design: 7 Elements That Convert Visitors',
  'website-speed-optimization-slow-website-losing-customers':
    'Website Speed Optimization: Why Slow Sites Lose Customers',
  'whatsapp-marketing-local-businesses-guide-2026':
    'WhatsApp Marketing for Local Businesses: 2026 Guide',
  'google-ads-vs-facebook-ads-which-better-business':
    'Google Ads vs Facebook Ads: Which Is Better for Business?',
  '5-signs-business-needs-new-website': "5 Signs Your Business Needs a New Website | FormiqStudio",
  'instagram-marketing-local-businesses-10-post-ideas':
    'Instagram Marketing for Local Businesses: 10 Post Ideas',
  'google-my-business-optimization-rank-1-google-maps':
    'Google Business Profile: How to Get Found on Google Maps',
  'facebook-ads-local-businesses-complete-guide-beginners':
    "Facebook Ads for Local Businesses: A Beginner's Guide",
};

export function getBlogTitleOverride(slug: string): string | undefined {
  return BLOG_TITLE_OVERRIDES[slug];
}

export interface BlogRelatedLink {
  href: string;
  label: string;
  description: string;
}

const LINK_CATALOG = {
  web: {
    href: '/web',
    label: 'Web development',
    description: 'Fast, conversion-focused marketing sites and web apps built with Next.js, React and TypeScript.',
  },
  shopify: {
    href: '/shopify',
    label: 'Shopify development',
    description: 'Custom Shopify storefronts, theme development, checkout and market setup, and migrations.',
  },
  marketing: {
    href: '/marketing',
    label: 'Marketing & SEO',
    description: 'SEO audits, content plans, Google Ads, Meta ads and social media.',
  },
  marketplace: {
    href: '/ecommerce-marketplace',
    label: 'Marketplace management',
    description: 'Amazon, Flipkart and Meesho account setup, product listings, catalogue management and ads.',
  },
  europe: {
    href: '/europe',
    label: 'Web design for Europe',
    description: 'Websites and Shopify stores for European brands with fixed EUR or GBP quotes.',
  },
  uk: {
    href: '/web-design-uk',
    label: 'Web design for UK businesses',
    description: 'Fixed-price websites from £4,300, written in British English and invoiced in GBP.',
  },
  germany: {
    href: '/shopify-agency-germany',
    label: 'Shopify agency for Germany',
    description: 'Shopify stores from €6,500 with German checkout, 19% VAT and the legal pages shoppers expect.',
  },
  australia: {
    href: '/web-design-australia',
    label: 'Web design for Australia',
    description: 'Fixed-price websites from A$8,200 and Shopify stores from A$10,700, invoiced in AUD.',
  },
  durgapur: {
    href: '/web-design-durgapur',
    label: 'Web design in Durgapur',
    description: 'Websites from ₹90,000, Shopify stores from ₹1,20,000 and brand identity from ₹60,000.',
  },
  services: {
    href: '/services',
    label: 'Services and pricing',
    description: 'All studio services with starting prices in EUR, GBP, USD, AED, AUD and INR.',
  },
  websites: {
    href: '/portfolio/websites',
    label: 'Website case studies',
    description: 'Websites, storefronts and web platforms designed and built by FormiqStudio.',
  },
  contact: {
    href: '/contact',
    label: 'Get a fixed quote',
    description: 'Tell us what you need and book a free 30-minute call.',
  },
} satisfies Record<string, BlogRelatedLink>;

type LinkKey = keyof typeof LINK_CATALOG;

/** Curated service links for each published post, most specific first. */
const RELATED_LINKS_BY_SLUG: Readonly<Record<string, readonly LinkKey[]>> = {
  'shopify-agency-cost-uk-2026': ['shopify', 'uk', 'europe', 'services'],
  'web-design-agency-cost-europe-2026': ['web', 'europe', 'uk', 'services'],
  'shopify-store-setup-germany-2026': ['shopify', 'germany', 'europe', 'services'],
  'get-found-in-ai-search-geo-guide-2026': ['marketing', 'web', 'europe', 'services'],
  'landing-page-design-7-elements-convert-visitors-customers': ['web', 'marketing', 'websites', 'contact'],
  'social-media-content-calendar-plan-30-days': ['marketing', 'services', 'web', 'contact'],
  'website-speed-optimization-slow-website-losing-customers': ['web', 'services', 'websites', 'contact'],
  'how-to-get-more-google-reviews-business-ethically': ['marketing', 'durgapur', 'services', 'contact'],
  'ecommerce-india-how-to-start-selling-online-2026': ['shopify', 'marketplace', 'durgapur', 'services'],
  'whatsapp-marketing-local-businesses-guide-2026': ['marketing', 'durgapur', 'services', 'contact'],
  'how-to-choose-right-digital-marketing-agency-kolkata': ['marketing', 'services', 'web', 'contact'],
  'google-ads-vs-facebook-ads-which-better-business': ['marketing', 'services', 'web', 'contact'],
  '5-signs-business-needs-new-website': ['web', 'services', 'websites', 'contact'],
  'seo-small-businesses-simple-guide': ['marketing', 'web', 'services', 'contact'],
  'instagram-marketing-local-businesses-10-post-ideas': ['marketing', 'durgapur', 'services', 'contact'],
  'business-website-cost-india-2026': ['web', 'durgapur', 'services', 'contact'],
  'google-my-business-optimization-rank-1-google-maps': ['marketing', 'durgapur', 'services', 'contact'],
  'facebook-ads-local-businesses-complete-guide-beginners': ['marketing', 'durgapur', 'services', 'contact'],
  'why-every-local-business-kolkata-needs-website-2026': ['web', 'durgapur', 'services', 'contact'],
};

/** Fallbacks for posts added later in the CMS, matched on category and tags. */
const CATEGORY_FALLBACK: Record<string, readonly LinkKey[]> = {
  'Web Development': ['web', 'services', 'websites', 'contact'],
  'Digital Marketing': ['marketing', 'services', 'web', 'contact'],
  'E-commerce': ['shopify', 'services', 'web', 'contact'],
  Design: ['web', 'services', 'websites', 'contact'],
  Technology: ['web', 'services', 'websites', 'contact'],
};

const TAG_LINK_RULES: ReadonlyArray<{ pattern: RegExp; link: LinkKey }> = [
  { pattern: /\b(shopify|e-?commerce)\b/i, link: 'shopify' },
  { pattern: /\b(germany|german)\b/i, link: 'germany' },
  { pattern: /\b(uk|united kingdom|british)\b/i, link: 'uk' },
  { pattern: /\b(europe|european)\b/i, link: 'europe' },
  { pattern: /\b(australia|australian)\b/i, link: 'australia' },
  { pattern: /\b(kolkata|durgapur|india|local business|local seo|local marketing)\b/i, link: 'durgapur' },
  {
    pattern: /\b(seo|google ads|facebook ads|meta ads|instagram|social media|whatsapp|marketing|advertising|ppc)\b/i,
    link: 'marketing',
  },
  {
    pattern: /\b(web design|web development|website|website speed|website cost|website redesign|landing page|conversion|core web vitals|ux design)\b/i,
    link: 'web',
  },
];

/**
 * Four contextual links to service and market pages for a blog post: the
 * curated set when we have one, otherwise derived from its category and tags.
 */
export function getRelatedServices(post: { slug: string; category: string; tags: string[] }): BlogRelatedLink[] {
  const curated = RELATED_LINKS_BY_SLUG[post.slug];
  const keys: LinkKey[] = curated ? [...curated] : [];

  if (keys.length === 0) {
    for (const tag of post.tags) {
      for (const rule of TAG_LINK_RULES) {
        if (rule.pattern.test(tag) && !keys.includes(rule.link)) keys.push(rule.link);
      }
    }
    for (const link of CATEGORY_FALLBACK[post.category] ?? ['services', 'web', 'marketing', 'contact']) {
      if (!keys.includes(link)) keys.push(link);
    }
  }

  for (const filler of ['services', 'contact', 'web'] as const) {
    if (keys.length >= 4) break;
    if (!keys.includes(filler)) keys.push(filler);
  }

  return keys.slice(0, 4).map((key) => LINK_CATALOG[key]);
}
