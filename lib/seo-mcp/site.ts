/**
 * Public facts about FormiqStudio. Kept in one place so generated JSON-LD,
 * llms.txt drafts and content briefs stay consistent with the live site.
 */
export const STUDIO = {
  name: 'FormiqStudio',
  url: 'https://www.formiqstudio.in',
  email: 'hello@formiqstudio.in',
  phone: '+91-8918349445',
  whatsapp: 'https://wa.me/919832078313',
  founder: 'Shivay Sharma',
  priceRange: '$$',
  logoUrl: 'https://www.formiqstudio.in/brand/formiq-logo.svg',
  description:
    'Independent design and development studio. Brand identity, websites, Shopify stores, AI automations and growth marketing for growing brands across the UK, Europe, the US, the UAE and India.',
  openingHours: 'Mo-Sa 10:00-19:00',
  address: {
    street: 'Arrah Kalinagar',
    city: 'Durgapur',
    region: 'West Bengal',
    postalCode: '713212',
    country: 'IN',
  },
  sameAs: [
    'https://www.instagram.com/formiqstudio_/',
    'https://www.linkedin.com/company/formiqstudio',
    'https://www.youtube.com/@formiq-studio',
    'https://www.facebook.com/formiqstudio',
  ],
  /** Markets the studio already states it works with. */
  clientRegions: ['United Kingdom', 'Europe', 'United States', 'United Arab Emirates', 'India'],
  /** European markets to prioritise for traffic. */
  europeCountries: [
    'United Kingdom',
    'Ireland',
    'Germany',
    'Netherlands',
    'France',
    'Sweden',
    'Denmark',
    'Switzerland',
    'Belgium',
    'Austria',
    'Spain',
    'Italy',
    'Norway',
    'Finland',
    'Poland',
    'Portugal',
  ],
  services: [
    { name: 'Web design & development', url: 'https://www.formiqstudio.in/web', description: 'Fast, conversion-focused marketing sites and web apps built with Next.js, React and TypeScript.' },
    { name: 'Shopify & e-commerce', url: 'https://www.formiqstudio.in/shopify', description: 'Shopify storefronts, custom themes and checkout flows built to sell.' },
    { name: 'Mobile app development', url: 'https://www.formiqstudio.in/mobile', description: 'Cross-platform mobile apps designed and shipped end to end.' },
    { name: 'AI agents & automation', url: 'https://www.formiqstudio.in/agents', description: 'Custom AI agents, chat assistants and workflow automations for growing teams.' },
    { name: 'Growth marketing & SEO', url: 'https://www.formiqstudio.in/marketing', description: 'SEO, paid social, Google Ads and content that turns traffic into enquiries.' },
  ],
} as const;

/** Live pages that should always be available to AI answer engines. */
export const CORE_PAGES: Array<{ label: string; path: string }> = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Web development', path: '/web' },
  { label: 'Shopify development', path: '/shopify' },
  { label: 'Mobile apps', path: '/mobile' },
  { label: 'AI agents', path: '/agents' },
  { label: 'Marketing & SEO', path: '/marketing' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];
