import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoBase';
import siteStats from '@/data/siteStats.json';

export const metadata: Metadata = createPageMetadata({
  title: `All Healthy Foods — Explore ${siteStats.categoriesCount} Nutrient-Rich Categories`,
  description: `Browse ${siteStats.totalFoods}+ fruits, vegetables, leafy greens, millets, pulses, seeds, seafood, and whole foods with trusted nutrition scores.`,
  path: '/healthy-foods',
  keywords: ['healthy foods', 'nutrition guide', 'food categories', 'superfoods'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
