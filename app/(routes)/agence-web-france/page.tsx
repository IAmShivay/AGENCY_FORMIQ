import type { Metadata } from 'next';
import MarketLandingPage from '@/components/seo/MarketLandingPage';
import { MARKET_PAGES } from '@/content/seo/market-pages';
import { buildPageMetadata } from '@/lib/seo';

const page = MARKET_PAGES['/agence-web-france'];

export const metadata: Metadata = buildPageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  absoluteTitle: true,
  locale: page.locale ?? 'fr_FR',
  imageAlt: 'FormiqStudio : agence web et Shopify pour les entreprises en France',
  keywords: [
    'agence web france',
    'création de site web',
    'agence shopify france',
    'agence e-commerce',
    'refonte de site web',
    'agence web paris',
    'agence web lyon',
    'agence web marseille',
    'agence web bordeaux',
  ],
});

export default function AgenceWebFrancePage() {
  return (
    <MarketLandingPage
      content={page}
      ctaTitle="Prêt à lancer votre site ou votre boutique Shopify ?"
      ctaSubtitle="Parlez-nous de votre activité et des marchés que vous visez. Vous recevez un devis fixe en euros, un planning par étapes et une réponse claire : faut-il vraiment un nouveau site ?"
      breadcrumbLabel="Agence web France"
      breadcrumbHomeLabel="Accueil"
    />
  );
}
