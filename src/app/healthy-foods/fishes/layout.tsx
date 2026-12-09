import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Fishes & Seafood — Marine Omega-3 EPA/DHA & Mercury Awareness',
  description: 'Explore freshwater and ocean fish, shellfish, and roe rated for Omega-3 fatty acids, selenium, protein, and safe intake.',
  path: '/healthy-foods/fishes',
  keywords: ['fishes', 'seafood', 'omega 3', 'lean protein'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
