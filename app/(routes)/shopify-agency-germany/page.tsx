import type { Metadata } from 'next';
import MarketLandingPage from '@/components/seo/MarketLandingPage';
import { MARKET_PAGES } from '@/content/seo/market-pages';
import { buildPageMetadata } from '@/lib/seo';

const page = MARKET_PAGES['/shopify-agency-germany'];

export const metadata: Metadata = buildPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  absoluteTitle: true,
  locale: 'en_GB',
  imageAlt: 'FormiqStudio: Shopify agency for Germany',
  keywords: [
    'Shopify agency Germany',
    'Shopify Agentur Deutschland',
    'Shopify development Germany',
    'Shopify store setup Germany',
    'German Shopify checkout',
    'Shopify Shop erstellen Deutschland',
  ],
});

export default function ShopifyAgencyGermanyPage() {
  return (
    <MarketLandingPage
      content={page}
      ctaTitle="Ready to launch your German store?"
      ctaSubtitle="Send your product range and target countries. You get a fixed quote in EUR, a scope that names the legal pages and payments, and a 5–8 week timeline."
      breadcrumbLabel="Shopify agency for Germany"
    />
  );
}
