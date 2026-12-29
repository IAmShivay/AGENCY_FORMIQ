import type { Metadata } from 'next';
import MobileAppDevelopment from "@/components/mobile";
import { buildPageMetadata } from '@/lib/seo';
import PageSeoContent from '@/components/seo/PageSeoContent';

export const metadata: Metadata = buildPageMetadata({
  title: 'Mobile App Development',
  description:
    'Cross-platform mobile app development for iOS and Android with React Native — product strategy, UX/UI design, development, launch and growth.',
  path: '/mobile',
});

export default function MobileAppDevelopmentPage() {
  return <>
      <MobileAppDevelopment  />
      <PageSeoContent path="/mobile" />
    </>;
}