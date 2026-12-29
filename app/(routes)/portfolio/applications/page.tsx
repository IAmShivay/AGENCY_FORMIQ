import type { Metadata } from 'next';
import SectionIndex from '@/components/portfolio/SectionIndex';
import PageSeoContent from '@/components/seo/PageSeoContent';
import { SECTIONS } from '@/lib/portfolio-cases';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Web & Mobile App Case Studies',
  description:
    'Application case studies from FormiqStudio: SaaS tools, CRMs, dashboards and mobile apps designed, built and launched for growing businesses.',
  path: SECTIONS.applications.route,
});

export default function Page() {
  return (
    <>
      <SectionIndex
        section="applications"
        title={<>Application <span className="text-primary">portfolio</span></>}
        intro='Web and mobile products we have designed, built and shipped, from first prototype to launch.'
        cta={{ title: 'Have an application idea?', subtitle: 'Tell us the workflow it needs to fix. We scope the smallest useful release first, then grow it.', primary: 'Start your project' }}
      />
      <PageSeoContent path="/portfolio/applications" />
    </>
  );
}
