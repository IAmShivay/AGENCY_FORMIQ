import type { Metadata } from 'next';
import MarketLandingPage from '@/components/seo/MarketLandingPage';
import { MARKET_PAGES } from '@/content/seo/market-pages';
import { buildPageMetadata } from '@/lib/seo';

const page = MARKET_PAGES['/web-design-durgapur'];

export const metadata: Metadata = buildPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  absoluteTitle: true,
  locale: 'en_IN',
  imageAlt: 'FormiqStudio: web design agency in Durgapur',
  keywords: [
    'web design agency in Durgapur',
    'web design company in Durgapur',
    'website development company in Durgapur',
    'Shopify store development Durgapur',
    'Google Business Profile setup Durgapur',
    'website design West Bengal',
  ],
});

export default function WebDesignDurgapurPage() {
  return (
    <MarketLandingPage
      content={page}
      ctaTitle="Ready to build your Durgapur website?"
      ctaSubtitle="Tell us what you sell and who buys from you. You get a fixed quote in INR, a page-by-page scope and a milestone plan before you pay anything."
      breadcrumbLabel="Web design in Durgapur"
    />
  );
}
