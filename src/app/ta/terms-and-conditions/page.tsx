import type { Metadata } from 'next';
import TermsClient from '../../terms-and-conditions/TermsClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'விதிமுறைகள் மற்றும் நிபந்தனைகள்',
  description:
    'Healthy Awareness தளத்தின் ஊட்டச்சத்து தகவல்கள் மற்றும் கல்விப் பயன்பாடு தொடர்பான விதிமுறைகள் மற்றும் நிபந்தனைகளைப் படியுங்கள்.',
  path: '/ta/terms-and-conditions',
  locale: 'ta_IN',
  keywords: ['விதிமுறைகள் மற்றும் நிபந்தனைகள்', 'பயன்பாட்டு விதிமுறைகள்'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/terms-and-conditions/`,
    es: `${SITE_URL}/es/terms-and-conditions/`,
    hi: `${SITE_URL}/hi/terms-and-conditions/`,
    ta: `${SITE_URL}/ta/terms-and-conditions/`,
    'x-default': `${SITE_URL}/terms-and-conditions/`,
  },
});

export default function TamilTermsPage() {
  return <TermsClient locale="ta" />;
}
