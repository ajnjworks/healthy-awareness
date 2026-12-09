import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Dry Fruits, Nuts & Seeds — Healthy Fats & Omega Nutrition',
  description: 'Explore almonds, walnuts, pistachios, dried berries, dates, and seeds with omega profiles, soaking guidance, and daily portions.',
  path: '/healthy-foods/nuts-seeds',
  keywords: ['nuts', 'dry fruits', 'healthy fats', 'omega 3'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
