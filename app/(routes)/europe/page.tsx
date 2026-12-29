import type { Metadata } from 'next';
import MarketLandingPage from '@/components/seo/MarketLandingPage';
import { MARKET_PAGES } from '@/content/seo/market-pages';
import { buildPageMetadata } from '@/lib/seo';

const page = MARKET_PAGES['/europe'];

export const metadata: Metadata = buildPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  absoluteTitle: true,
  locale: 'en_GB',
  imageAlt: 'FormiqStudio: web design and Shopify development for European brands',
  keywords: [
    'web design agency Europe',
    'Shopify agency Europe',
    'website design for European businesses',
    'European web design studio',
    'e-commerce development Europe',
    'multilingual website design Europe',
  ],
});

export default function EuropePage() {
  return (
    <MarketLandingPage
      content={page}
      ctaTitle="Ready to build for European customers?"
      ctaSubtitle="Tell us what you sell and which markets you serve. You get a fixed quote in EUR or GBP, a milestone plan and a clear answer on whether you need a new site at all."
      breadcrumbLabel="Europe"
    />
  );
}
