import type { Metadata } from 'next';
import MarketLandingPage from '@/components/seo/MarketLandingPage';
import { MARKET_PAGES } from '@/content/seo/market-pages';
import { buildPageMetadata } from '@/lib/seo';

const page = MARKET_PAGES['/web-design-uk'];

export const metadata: Metadata = buildPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  absoluteTitle: true,
  locale: 'en_GB',
  imageAlt: 'FormiqStudio: web design agency for UK businesses',
  keywords: [
    'web design agency UK',
    'website design UK',
    'web development agency UK',
    'UK website design pricing',
    'custom website UK',
    'Shopify agency UK',
  ],
});

export default function WebDesignUkPage() {
  return (
    <MarketLandingPage
      content={page}
      ctaTitle="Ready to build your UK website?"
      ctaSubtitle="Send a short brief or book a free call in your morning. You get a fixed quote in GBP, a page-by-page scope and a milestone plan before you pay anything."
      breadcrumbLabel="Web design for the UK"
    />
  );
}
