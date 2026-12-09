import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Vegetables — Minerals, Phytonutrients & Nutrition Facts',
  description: 'Discover 100+ whole vegetables including roots, gourds, brassicas, and culinary fungi with calories, fiber, and preparation tips.',
  path: '/healthy-foods/vegetables',
  keywords: ['vegetables nutrition', 'phytonutrients', 'dietary fiber'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
