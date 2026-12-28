import type { Metadata } from 'next';
import Contact from '@/components/Contact';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact',
  description:
    'Tell us about your project. Book a discovery call or send a brief and get a fixed quote from FormiqStudio, usually within a few days.',
  path: '/contact',
});

export default function ContactPage() {
  return <Contact />;
}