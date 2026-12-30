import type { Metadata } from 'next';
import DisclaimerClient from '../../disclaimer/DisclaimerClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'चिकित्सकीय एवं पोषण अस्वीकरण',
  description:
    'Healthy Awareness पर प्रकाशित पोषण मार्गदर्शन, पेशेवर चिकित्सीय सलाह और संदर्भ मूल्यों की शैक्षिक सीमाओं को पढ़ें।',
  path: '/hi/disclaimer',
  locale: 'hi_IN',
  keywords: ['अस्वीकरण', 'चिकित्सकीय सूचना', 'पोषण अस्वीकरण'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/disclaimer/`,
    es: `${SITE_URL}/es/disclaimer/`,
    hi: `${SITE_URL}/hi/disclaimer/`,
    ta: `${SITE_URL}/ta/disclaimer/`,
    'x-default': `${SITE_URL}/disclaimer/`,
  },
});

export default function HindiDisclaimerPage() {
  return <DisclaimerClient locale="hi" />;
}
