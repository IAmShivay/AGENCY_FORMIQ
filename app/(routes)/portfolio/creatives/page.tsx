import type { Metadata } from 'next';
import SectionIndex from '@/components/portfolio/SectionIndex';
import PageSeoContent from '@/components/seo/PageSeoContent';
import { SECTIONS } from '@/lib/portfolio-cases';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Creative Design Case Studies',
  description:
    'Creative design case studies from FormiqStudio: brand identities, social media creatives, print collateral and campaign assets built to stay on-brand.',
  path: SECTIONS.creatives.route,
});

export default function Page() {
  return (
    <>
      <SectionIndex
        section="creatives"
        title={<>Creative <span className="text-primary">design</span></>}
        intro='Brand identity, social content, video and marketing collateral that keeps a brand consistent everywhere.'
        cta={{ title: 'Need creatives your audience remembers?', subtitle: 'From brand identity to social content, we design assets your team can reuse every week.', primary: 'Start a project' }}
      />
      <PageSeoContent path="/portfolio/creatives" />
    </>
  );
}
