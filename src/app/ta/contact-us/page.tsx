import type { Metadata } from 'next';
import ContactUsClient from '../../contact-us/ContactUsClient';
import taContactData from '../../../data/locales/ta/contactUsData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'தொடர்பு கொள்ள — கருத்துகள், திருத்தங்கள் & ஒத்துழைப்பு',
  description:
    'ஊட்டச்சத்துப் பரிந்துரைகள், தரவுத் திருத்தங்கள் அல்லது ஆரோக்கியம் சார்ந்த ஒத்துழைப்புகளுக்கு Healthy Awareness ஆசிரியர் குழுவைத் தொடர்பு கொள்ளுங்கள்.',
  path: '/ta/contact-us',
  locale: 'ta_IN',
  keywords: [
    'தொடர்பு கொள்ள Healthy Awareness',
    'ஊட்டச்சத்து கருத்துகள்',
    'ஆரோக்கிய ஒத்துழைப்பு',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/contact-us/`,
    es: `${SITE_URL}/es/contact-us/`,
    hi: `${SITE_URL}/hi/contact-us/`,
    ta: `${SITE_URL}/ta/contact-us/`,
    'x-default': `${SITE_URL}/contact-us/`,
  },
});

export default function TamilContactUsPage() {
  return <ContactUsClient contactData={taContactData} locale="ta" />;
}
