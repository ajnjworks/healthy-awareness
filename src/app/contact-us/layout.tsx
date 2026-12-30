import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact Us — Suggestions, Data Corrections & Collaborations',
  description: 'Reach out to the Healthy Awareness editorial team for nutritional data feedback, corrections, or wellness partnerships.',
  path: '/contact-us',
  keywords: ['contact healthy awareness', 'nutrition feedback'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/contact-us/`,
    es: `${SITE_URL}/es/contact-us/`,
    hi: `${SITE_URL}/hi/contact-us/`,
    ta: `${SITE_URL}/ta/contact-us/`,
    'x-default': `${SITE_URL}/contact-us/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
