import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Meats & Poultry',
  description: 'Explore meats and poultry nutrition.',
  path: '/healthy-foods/meats',
  keywords: ['meats'],
  noIndex: true,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
