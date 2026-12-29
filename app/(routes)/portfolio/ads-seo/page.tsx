import type { Metadata } from 'next';
import SectionIndex from '@/components/portfolio/SectionIndex';
import PageSeoContent from '@/components/seo/PageSeoContent';
import { SECTIONS } from '@/lib/portfolio-cases';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Ads & SEO Case Studies',
  description:
    'Ads and SEO case studies from FormiqStudio: Google Ads, Meta campaigns, technical SEO and local search work measured on leads and revenue.',
  path: SECTIONS['ads-seo'].route,
});

export default function Page() {
  return (
    <>
      <SectionIndex
        section="ads-seo"
        title={<>Ads &amp; <span className="text-primary">SEO</span></>}
        intro='Meta, Google and search campaigns, measured on the numbers that matter to the business.'
        cta={{ title: 'Ready for campaigns that report on revenue?', subtitle: 'Book a free audit of your current search and paid campaigns and see what we would fix first.', primary: 'Get a free audit' }}
      />
      <PageSeoContent path="/portfolio/ads-seo" />
    </>
  );
}
