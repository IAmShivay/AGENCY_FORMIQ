import type { Metadata } from 'next';
import ShopifyDevelopmentPage from "@/components/shopify";
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Shopify Development',
  description:
    'Custom Shopify development: store setup and migration, theme development, app integrations, speed optimization and conversion-focused store design.',
  path: '/shopify',
});

export default function ShopifyPage() {
    return <ShopifyDevelopmentPage  />;
  }