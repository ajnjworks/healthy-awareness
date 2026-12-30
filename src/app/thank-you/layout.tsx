import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Thank You',
  description: 'Thank you for contacting Healthy Awareness.',
  path: '/thank-you',
  keywords: [],
  noIndex: true,
  languages: {
    en: `${SITE_URL}/thank-you/`,
    es: `${SITE_URL}/es/thank-you/`,
    hi: `${SITE_URL}/hi/thank-you/`,
    ta: `${SITE_URL}/ta/thank-you/`,
    'x-default': `${SITE_URL}/thank-you/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
