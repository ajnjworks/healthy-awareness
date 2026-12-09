import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Scheduled Maintenance',
  description: 'Healthy Awareness is currently undergoing brief scheduled maintenance.',
  path: '/maintenance',
  keywords: [],
  noIndex: true,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
