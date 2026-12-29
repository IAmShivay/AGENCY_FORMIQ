import type { Metadata } from 'next';
import Services from '@/components/Services';
import { buildPageMetadata } from '@/lib/seo';
import PageSeoContent from '@/components/seo/PageSeoContent';

export const metadata: Metadata = buildPageMetadata({
  title: 'Web, Shopify & Marketing Services',
  description:
    'Brand identity, custom websites, Shopify stores, mobile apps, AI agents and digital marketing — designed and built in-house by FormiqStudio.',
  path: '/services',
});

export default function ServicesPage() {
  return <>
      <Services headingLevel="h1" />
      <PageSeoContent path="/services" />
    </>;
}