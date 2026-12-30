import type { Metadata } from 'next';
import TermsClient from '../../terms-and-conditions/TermsClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'नियम एवं शर्तें',
  description:
    'Healthy Awareness की पोषण जानकारी और शैक्षिक उपयोग से संबंधित नियमों एवं शर्तों को पढ़ें।',
  path: '/hi/terms-and-conditions',
  locale: 'hi_IN',
  keywords: ['नियम एवं शर्तें', 'उपयोग की शर्तें'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/terms-and-conditions/`,
    es: `${SITE_URL}/es/terms-and-conditions/`,
    hi: `${SITE_URL}/hi/terms-and-conditions/`,
    ta: `${SITE_URL}/ta/terms-and-conditions/`,
    'x-default': `${SITE_URL}/terms-and-conditions/`,
  },
});

export default function HindiTermsPage() {
  return <TermsClient locale="hi" />;
}
