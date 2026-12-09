import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Fruits — Vitamins, Antioxidants & Nutrition Facts',
  description: 'Explore 116 whole fruits with vitamin profiles, fiber content, health scores, glycemic awareness, and best eating times.',
  path: '/healthy-foods/fruits',
  keywords: ['fruits nutrition', 'antioxidants', 'vitamins', 'fresh fruits'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
