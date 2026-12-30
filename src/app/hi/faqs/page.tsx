import type { Metadata } from 'next';
import FaqsClient from '../../faqs/FaqsClient';
import hiFaqsData from '../../../data/locales/hi/faqsData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'सामान्य प्रश्न (FAQs) — पोषण तथ्य और स्वास्थ्य स्कोर मार्गदर्शन',
  description:
    'Healthy Awareness में स्वास्थ्य स्कोर, पोषण आँकड़ों, व्यंजनों और आहार तुलना टूल से जुड़े सभी प्रमुख प्रश्नों के स्पष्ट उत्तर।',
  path: '/hi/faqs',
  locale: 'hi_IN',
  keywords: [
    'पोषण प्रश्न उत्तर',
    'स्वास्थ्य स्कोर',
    'आहार तुलना',
    'Healthy Awareness',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/faqs/`,
    es: `${SITE_URL}/es/faqs/`,
    hi: `${SITE_URL}/hi/faqs/`,
    ta: `${SITE_URL}/ta/faqs/`,
    'x-default': `${SITE_URL}/faqs/`,
  },
});

export default function HindiFaqsPage() {
  return <FaqsClient faqsData={hiFaqsData} locale="hi" />;
}
