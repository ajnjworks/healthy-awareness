import type { Metadata } from 'next';
import PrivacyPolicyClient from '../../privacy-policy/PrivacyPolicyClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'गोपनीयता नीति',
  description:
    'जानें कि Healthy Awareness न्यूनतम डेटा संग्रह के साथ आपकी निजता, ब्राउज़िंग प्राथमिकताओं और विश्लेषण डेटा की सुरक्षा कैसे करता है।',
  path: '/hi/privacy-policy',
  locale: 'hi_IN',
  keywords: ['गोपनीयता नीति', 'Healthy Awareness निजता'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/privacy-policy/`,
    es: `${SITE_URL}/es/privacy-policy/`,
    hi: `${SITE_URL}/hi/privacy-policy/`,
    ta: `${SITE_URL}/ta/privacy-policy/`,
    'x-default': `${SITE_URL}/privacy-policy/`,
  },
});

export default function HindiPrivacyPolicyPage() {
  return <PrivacyPolicyClient locale="hi" />;
}
