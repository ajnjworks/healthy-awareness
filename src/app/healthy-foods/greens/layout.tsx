import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Spinach & Leafy Greens — Nutrition & Health Benefits',
  description: 'Explore traditional leafy greens, spinach, moringa leaves, and salad greens rich in iron, folate, vitamin K, and chlorophyll.',
  path: '/healthy-foods/greens',
  keywords: ['spinach', 'leafy greens', 'moringa leaves', 'iron rich foods'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
