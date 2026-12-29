import type { Metadata } from 'next';
import Contact from '@/components/Contact';
import PageSeoContent from '@/components/seo/PageSeoContent';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact FormiqStudio — Start a Website Project',
  description:
    'Tell us about your project. Book a discovery call or send a brief and get a fixed quote from FormiqStudio, usually within a few days.',
  path: '/contact',
  absoluteTitle: true,
});

export default function ContactPage() {
  return (
    <>
      <Contact />
      <PageSeoContent path="/contact" />
    </>
  );
}
