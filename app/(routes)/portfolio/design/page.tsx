import type { Metadata } from 'next';
import SectionIndex from '@/components/portfolio/SectionIndex';
import PageSeoContent from '@/components/seo/PageSeoContent';
import { SECTIONS } from '@/lib/portfolio-cases';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Brand & Product Design Case Studies',
  description:
    'Design case studies from FormiqStudio: brand identity, UI/UX, packaging and design systems that help growing businesses look consistent everywhere.',
  path: SECTIONS.design.route,
});

export default function Page() {
  return (
    <>
      <SectionIndex
        section="design"
        title={<>Design <span className="text-primary">portfolio</span></>}
        intro='Brand identities, interfaces and packaging, made to be recognised at a glance.'
        cta={{ title: 'Ready to sharpen how your brand looks?', subtitle: 'Tell us where your brand is seen today. We will show you what to keep and what to fix.', primary: 'Start a project' }}
      />
      <PageSeoContent path="/portfolio/design" />
    </>
  );
}
