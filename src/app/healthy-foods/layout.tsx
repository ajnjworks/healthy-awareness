import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'All Healthy Foods — Explore 18 Nutrient-Rich Categories',
  description: 'Browse 970+ verified fruits, vegetables, leafy greens, millets, pulses, seeds, seafood, and whole foods with USDA & ICMR-NIN nutrition scores.',
  path: '/healthy-foods',
  keywords: ['healthy foods', 'nutrition database', 'food categories', 'superfoods'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
