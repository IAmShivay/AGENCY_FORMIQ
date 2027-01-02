import type { Metadata } from 'next';
import MarketLandingPage from '@/components/seo/MarketLandingPage';
import { MARKET_PAGES } from '@/content/seo/market-pages';
import { buildPageMetadata } from '@/lib/seo';

const page = MARKET_PAGES['/website-laten-maken'];

export const metadata: Metadata = buildPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  absoluteTitle: true,
  locale: page.locale ?? 'nl_NL',
  imageAlt: 'FormiqStudio: website en Shopify-webshop laten bouwen voor Nederland',
  keywords: [
    'website laten maken',
    'webdesign bureau nederland',
    'webshop laten maken',
    'webshop laten maken shopify',
    'website laten maken kosten',
    'webdesign amsterdam',
    'webdesign rotterdam',
    'webdesign utrecht',
    'webdesign eindhoven',
  ],
});

export default function WebsiteLatenMakenPage() {
  return (
    <MarketLandingPage
      content={page}
      ctaTitle="Klaar om je website of webshop te laten bouwen?"
      ctaSubtitle="Vertel wat je verkoopt en welke markten je bedient. Je krijgt een vaste prijs in euro's, een plan per mijlpaal en een eerlijk antwoord of je überhaupt een nieuwe site nodig hebt."
      breadcrumbLabel="Website laten maken"
      breadcrumbHomeLabel="Home"
    />
  );
}
