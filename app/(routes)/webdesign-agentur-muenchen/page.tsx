import type { Metadata } from 'next';
import MarketLandingPage from '@/components/seo/MarketLandingPage';
import { MARKET_PAGES } from '@/content/seo/market-pages';
import { buildPageMetadata } from '@/lib/seo';

const page = MARKET_PAGES['/webdesign-agentur-muenchen'];

export const metadata: Metadata = buildPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  absoluteTitle: true,
  locale: page.locale ?? 'de_DE',
  imageAlt: 'FormiqStudio: Webdesign Agentur für München',
  keywords: [
    'webdesign münchen',
    'webdesign agentur münchen',
    'shopify agentur münchen',
    'ecommerce agentur münchen',
    'website design münchen',
    'webentwicklung münchen',
  ],
});

export default function WebdesignAgenturMuenchenPage() {
  return (
    <MarketLandingPage
      content={page}
      ctaTitle="Bereit für Ihren Website- oder Shopify-Auftritt in München?"
      ctaSubtitle="Erzählen Sie uns, was Sie anbieten und welche Märkte Sie bedienen. Sie erhalten ein Festpreisangebot in Euro, einen Meilensteinplan und eine klare Antwort, ob Sie überhaupt eine neue Website brauchen."
      breadcrumbLabel="Webdesign Agentur München"
      breadcrumbHomeLabel="Startseite"
    />
  );
}
