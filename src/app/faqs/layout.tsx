import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Frequently Asked Questions (FAQs)',
  description: 'Answers on how Healthy Awareness calculates health scores, compiles nutrition reference data, and rates daily foods.',
  path: '/faqs',
  keywords: ['nutrition faqs', 'health score explained'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/faqs/`,
    es: `${SITE_URL}/es/faqs/`,
    hi: `${SITE_URL}/hi/faqs/`,
    ta: `${SITE_URL}/ta/faqs/`,
    'x-default': `${SITE_URL}/faqs/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
