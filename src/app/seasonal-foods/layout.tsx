import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Seasonal Foods Calendar — Summer, Monsoon, Autumn & Winter Produce',
  description: 'Eat in sync with nature using our seasonal produce calendar highlighting peak flavor, local availability, and immunity benefits.',
  path: '/seasonal-foods',
  keywords: ['seasonal foods', 'seasonal produce calendar'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
