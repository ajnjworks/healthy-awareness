import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Healthy Beverages & Cold-Pressed Juices — Teas, Tonics & Juices',
  description: 'Explore cold-pressed fruit/vegetable juices, herbal infusions, green teas, chaas, and hydrating tonics with vitamin & sugar balance.',
  path: '/healthy-foods/beverages',
  keywords: ['cold pressed juice', 'herbal tea', 'healthy drinks', 'hydrating tonics'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
