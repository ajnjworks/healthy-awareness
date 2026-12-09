import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Health & Nutrition Articles — Evidence-Based Guides',
  description: 'Read research-backed guides on blood sugar balance, heart health, gut wellness, soaking nuts & millets, and immunity.',
  path: '/articles',
  keywords: ['nutrition articles', 'healthy eating guides', 'wellness blog'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
