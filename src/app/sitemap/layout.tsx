import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Site Directory & HTML Sitemap',
  description: 'Navigate every food category, wellness tool, recipe, article, and nutritional guide on Healthy Awareness.',
  path: '/sitemap',
  keywords: ['sitemap', 'directory'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
