import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Health & Nutrition Articles — Evidence-Based Guides',
  description: 'Read research-backed guides on blood sugar balance, heart health, gut wellness, soaking nuts & millets, and immunity.',
  path: '/articles',
  keywords: ['nutrition articles', 'healthy eating guides', 'wellness blog'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/articles/`,
    es: `${SITE_URL}/es/articles/`,
    hi: `${SITE_URL}/hi/articles/`,
    ta: `${SITE_URL}/ta/articles/`,
    'x-default': `${SITE_URL}/articles/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
