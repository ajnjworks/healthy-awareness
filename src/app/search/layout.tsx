import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoBase';
import siteStats from '@/data/siteStats.json';

export const metadata: Metadata = createPageMetadata({
  title: 'Search Foods & Nutrients',
  description: `Search across ${siteStats.totalFoods}+ foods, vitamins, minerals, and health benefits.`,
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
