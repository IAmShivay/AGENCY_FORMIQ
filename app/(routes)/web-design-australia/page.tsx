import type { Metadata } from 'next';
import MarketLandingPage from '@/components/seo/MarketLandingPage';
import { MARKET_PAGES } from '@/content/seo/market-pages';
import { buildPageMetadata } from '@/lib/seo';

const page = MARKET_PAGES['/web-design-australia'];

export const metadata: Metadata = buildPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  absoluteTitle: true,
  locale: 'en_AU',
  imageAlt: 'FormiqStudio: web design agency for Australian businesses',
  keywords: [
    'web design agency Australia',
    'website design Australia',
    'web development agency Australia',
    'Australian website design pricing',
    'custom website Australia',
    'Shopify agency Australia',
  ],
});

export default function WebDesignAustraliaPage() {
  return (
    <MarketLandingPage
      content={page}
      ctaTitle="Ready to build your Australian website?"
      ctaSubtitle="Send a short brief or book a free call in your afternoon. You get a fixed quote in AUD, a page-by-page scope and a milestone plan before you pay anything."
      breadcrumbLabel="Web design for Australia"
    />
  );
}
