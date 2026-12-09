import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Spinach & Leafy Greens',
  description: 'Explore spinach and leafy greens nutrition.',
  path: '/healthy-foods/greens',
  keywords: ['spinach', 'greens'],
  noIndex: true,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
