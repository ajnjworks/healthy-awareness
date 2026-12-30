import type { Metadata } from 'next';
import ThankYouClient from '../../thank-you/ThankYouClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'நன்றி!',
  description: 'Healthy Awareness தளத்தைத் தொடர்பு கொண்டமைக்கு நன்றி.',
  path: '/ta/thank-you',
  locale: 'ta_IN',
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

export default function TamilThankYouPage() {
  return <ThankYouClient locale="ta" />;
}
