import type { Metadata } from 'next';
import PrivacyPolicyClient from '../../privacy-policy/PrivacyPolicyClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'தனியுரிமைக் கொள்கை',
  description:
    'குறைந்தபட்ச தரவு சேகரிப்புடன் உங்கள் தனியுரிமை, உலாவல் விருப்பங்கள் மற்றும் பகுப்பாய்வுத் தரவுகளை Healthy Awareness எவ்வாறு பாதுகாக்கிறது என்பதை அறிக.',
  path: '/ta/privacy-policy',
  locale: 'ta_IN',
  keywords: ['தனியுரிமைக் கொள்கை', 'Healthy Awareness தனியுரிமை'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/privacy-policy/`,
    es: `${SITE_URL}/es/privacy-policy/`,
    hi: `${SITE_URL}/hi/privacy-policy/`,
    ta: `${SITE_URL}/ta/privacy-policy/`,
    'x-default': `${SITE_URL}/privacy-policy/`,
  },
});

export default function TamilPrivacyPolicyPage() {
  return <PrivacyPolicyClient locale="ta" />;
}
