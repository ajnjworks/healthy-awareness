import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Medical & Nutritional Disclaimer',
  description: 'Read important educational boundaries regarding dietary information, medical guidance, and nutritional reference values.',
  path: '/disclaimer',
  keywords: ['medical disclaimer', 'nutrition disclaimer'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
