import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Compare Foods Side-by-Side — Macros, Vitamins & Health Score',
  description: 'Compare any two foods side by side by calories, protein, fiber, vitamins, minerals, glycemic profile, and overall health score.',
  path: '/compare-foods',
  keywords: ['compare foods', 'food comparison tool', 'nutrition comparison'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
