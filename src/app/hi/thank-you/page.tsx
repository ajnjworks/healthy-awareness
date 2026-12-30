import type { Metadata } from 'next';
import ThankYouClient from '../../thank-you/ThankYouClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'धन्यवाद!',
  description: 'Healthy Awareness से संपर्क करने के लिए धन्यवाद।',
  path: '/hi/thank-you',
  locale: 'hi_IN',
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

export default function HindiThankYouPage() {
  return <ThankYouClient locale="hi" />;
}
