import type { Metadata } from 'next';
import DigitalSolutionsServices from "@/components/genral";
import { buildPageMetadata } from '@/lib/seo';
import PageSeoContent from '@/components/seo/PageSeoContent';

export const metadata: Metadata = buildPageMetadata({
  title: 'Digital Marketing',
  description:
    'Digital marketing services that deliver results: SEO, social media, email marketing and content strategy, planned and managed by FormiqStudio.',
  path: '/marketing',
});

export default function DigitalMarketingPage() {
    return <>
      <DigitalSolutionsServices />
      <PageSeoContent path="/marketing" />
    </>;
}