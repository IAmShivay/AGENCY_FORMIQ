import type { Metadata } from 'next';
import SectionIndex from '@/components/portfolio/SectionIndex';
import PageSeoContent from '@/components/seo/PageSeoContent';
import { SECTIONS } from '@/lib/portfolio-cases';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Website Case Studies & Examples',
  description:
    'Website case studies from FormiqStudio: corporate sites, Shopify stores and web platforms built with Next.js, React and Shopify for growing brands.',
  path: SECTIONS.websites.route,
});

export default function Page() {
  return (
    <>
      <SectionIndex
        section="websites"
        title={<>Website <span className="text-primary">development</span></>}
        intro='Sites and web platforms we have designed and built, each written up as a case study.'
        cta={{ title: 'Ready to build a site that earns its keep?', subtitle: 'Tell us what you sell and where you sell it. You get a clear scope, timeline and fixed price.', primary: 'Start a project' }}
      />
      <PageSeoContent path="/portfolio/websites" />
    </>
  );
}
