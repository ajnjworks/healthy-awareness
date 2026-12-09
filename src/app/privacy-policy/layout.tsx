import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Privacy Policy',
  description: 'Learn how Healthy Awareness handles privacy, theme preferences, and analytics with minimal data collection.',
  path: '/privacy-policy',
  keywords: ['privacy policy'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
