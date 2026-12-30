import type { Metadata } from 'next';
import ContactUsClient from '../../contact-us/ContactUsClient';
import hiContactData from '../../../data/locales/hi/contactUsData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'संपर्क करें — सुझाव, प्रतिक्रिया और साझेदारी प्रस्ताव',
  description:
    'किसी पोषण सुझाव, सुधार अनुरोध या साझेदारी के लिए Healthy Awareness की संपादकीय टीम से संपर्क करें।',
  path: '/hi/contact-us',
  locale: 'hi_IN',
  keywords: [
    'संपर्क करें healthy awareness',
    'पोषण सुझाव',
    'स्वास्थ्य सहयोग',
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

export default function HindiContactUsPage() {
  return <ContactUsClient contactData={hiContactData} locale="hi" />;
}
