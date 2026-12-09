import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Spinach & Keeraigal',
  description: 'Explore traditional leafy greens and keeraigal.',
  path: '/healthy-foods/greens',
  keywords: ['keeraigal', 'greens'],
  noIndex: true,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
