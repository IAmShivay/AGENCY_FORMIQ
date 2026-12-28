import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Marketplace Management',
  description:
    'E-commerce marketplace management for Amazon, Flipkart and Meesho — account setup, product listings, catalogue management, advertising and analytics.',
  path: '/ecommerce-marketplace',
});

export default function EcommerceMarketplaceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
