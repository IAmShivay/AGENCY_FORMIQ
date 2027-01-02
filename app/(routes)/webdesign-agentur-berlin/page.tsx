import type { Metadata } from 'next';
import MarketLandingPage from '@/components/seo/MarketLandingPage';
import { MARKET_PAGES } from '@/content/seo/market-pages';
import { buildPageMetadata } from '@/lib/seo';

const page = MARKET_PAGES['/webdesign-agentur-berlin'];

export const metadata: Metadata = buildPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  absoluteTitle: true,
  locale: page.locale ?? 'de_DE',
  imageAlt: 'FormiqStudio: Webdesign Agentur für Berlin',
  keywords: [
    'webdesign agentur berlin',
    'webdesign berlin',
    'shopify agentur berlin',
    'webentwicklung agentur berlin',
    'website design berlin',
  ],
});

export default function WebdesignAgenturBerlinPage() {
  return (
    <MarketLandingPage
      content={page}
      ctaTitle="Bereit für Ihre Website oder Ihren Shopify-Shop?"
      ctaSubtitle="Erzählen Sie uns, was Sie anbieten und welche Märkte Sie bedienen. Sie erhalten ein Festpreisangebot in Euro, einen Meilensteinplan und eine klare Antwort, ob Sie überhaupt eine neue Website brauchen."
      breadcrumbLabel="Webdesign Agentur Berlin"
      breadcrumbHomeLabel="Startseite"
    />
  );
}
