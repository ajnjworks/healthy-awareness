import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Seafood & Fish',
  description: 'Explore fish and seafood nutrition.',
  path: '/healthy-foods/fishes',
  keywords: ['seafood'],
  noIndex: true,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
