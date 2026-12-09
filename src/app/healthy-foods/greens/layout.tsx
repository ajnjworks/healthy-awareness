import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Spinach & Leafy Greens (Keeraigal) — Nutrition & Health Benefits',
  description: 'Explore traditional keeraigal, spinach, moringa leaves, and salad greens rich in iron, folate, vitamin K, and chlorophyll.',
  path: '/healthy-foods/greens',
  keywords: ['spinach', 'keeraigal', 'leafy greens', 'iron rich foods'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
