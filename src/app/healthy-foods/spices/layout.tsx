import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Spices & Culinary Herbs — Curcumin, Antioxidants & Medicinal Spices',
  description: 'Discover turmeric, black pepper, Ceylon cinnamon, cardamom, cloves, and sacred culinary herbs rich in bioactive polyphenols.',
  path: '/healthy-foods/spices',
  keywords: ['indian spices', 'herbs', 'curcumin', 'antioxidant spices'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
