import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Page Not Found',
  description: 'The requested page could not be found on Healthy Awareness.',
  path: '/404',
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
