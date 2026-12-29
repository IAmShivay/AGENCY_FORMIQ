import type { Metadata } from 'next';
import Portfolio from '@/components/Portfolio';
import { buildPageMetadata } from '@/lib/seo';
import PageSeoContent from '@/components/seo/PageSeoContent';

export const metadata: Metadata = buildPageMetadata({
  title: 'Portfolio & Case Studies',
  description:
    'Selected work by FormiqStudio: brand identities, websites, Shopify stores and digital products built for growing brands in India, the UK, the UAE and beyond.',
  path: '/portfolio',
});

export default function PortfolioPage() {
  return <>
      <Portfolio />
      <PageSeoContent path="/portfolio" />
    </>;
}