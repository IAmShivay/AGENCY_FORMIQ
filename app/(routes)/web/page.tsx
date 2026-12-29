import type { Metadata } from 'next';
import ProcessPage from "@/components/web";
import { buildPageMetadata } from '@/lib/seo';
import PageSeoContent from '@/components/seo/PageSeoContent';

export const metadata: Metadata = buildPageMetadata({
  title: 'Web Development',
  description:
    'Custom web development with React, Next.js and modern frameworks: fast, SEO-friendly websites and web apps designed, built and supported in-house.',
  path: '/web',
});

export default function WebDevelopmentPage() {
  return <>
      <ProcessPage />
      <PageSeoContent path="/web" />
    </>;
}