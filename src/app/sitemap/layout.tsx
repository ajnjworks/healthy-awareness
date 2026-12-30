import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Site Directory & HTML Sitemap',
  description: 'Navigate every food category, wellness tool, recipe, article, and nutritional guide on Healthy Awareness.',
  path: '/sitemap',
  keywords: ['sitemap', 'directory'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/sitemap/`,
    es: `${SITE_URL}/es/sitemap/`,
    hi: `${SITE_URL}/hi/sitemap/`,
    ta: `${SITE_URL}/ta/sitemap/`,
    'x-default': `${SITE_URL}/sitemap/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
