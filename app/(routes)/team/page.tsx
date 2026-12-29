import type { Metadata } from 'next';
import Team from '@/components/Team';
import PageSeoContent from '@/components/seo/PageSeoContent';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'The Team Behind FormiqStudio — Designers & Developers',
  description:
    'Meet the designers, developers and strategists at FormiqStudio — the people who plan, design, build and support your websites, Shopify stores and apps.',
  path: '/team',
  absoluteTitle: true,
});

export default function TeamPage() {
  return (
    <>
      <Team />
      <PageSeoContent path="/team" />
    </>
  );
}
