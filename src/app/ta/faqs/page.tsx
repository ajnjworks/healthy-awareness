import type { Metadata } from 'next';
import FaqsClient from '../../faqs/FaqsClient';
import taFaqsData from '../../../data/locales/ta/faqsData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'அடிக்கடி கேட்கப்படும் கேள்விகள் — ஊட்டச்சத்து விவரங்கள் & ஆரோக்கிய மதிப்பெண் வழிகாட்டி',
  description:
    'Healthy Awareness தளத்தில் ஆரோக்கிய மதிப்பெண்கள், ஊட்டச்சத்து தகவல்கள், சமையல் குறிப்புகள் மற்றும் உணவு ஒப்பீட்டுக் கருவி குறித்த அனைத்து முக்கியக் கேள்விகளுக்கான தெளிவான பதில்கள்.',
  path: '/ta/faqs',
  locale: 'ta_IN',
  keywords: [
    'ஊட்டச்சத்து கேள்விகள்',
    'ஆரோக்கிய மதிப்பெண்',
    'உணவு ஒப்பீடு',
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

export default function TamilFaqsPage() {
  return <FaqsClient faqsData={taFaqsData} locale="ta" />;
}
