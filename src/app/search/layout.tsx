import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Search Foods & Nutrients',
  description: 'Search across 970+ foods, vitamins, minerals, and health benefits.',
  path: '/search',
  keywords: ['search foods'],
  noIndex: true,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
