import type { Metadata } from 'next';
import Team from '@/components/Team';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Team',
  description:
    'Meet the designers, developers and strategists at FormiqStudio — the people who plan, design, build and support your websites, Shopify stores and apps.',
  path: '/team',
});

export default function TeamPage() {
  return <Team />;
}