import type { Metadata } from 'next';
import AboutUsClient from '../../about-us/AboutUsClient';
import hiAboutData from '../../../data/locales/hi/aboutUsData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'हमारे बारे में — पोषण जागरूकता और स्वास्थ्य शिक्षा का हमारा मिशन',
  description:
    'जानें कि Healthy Awareness पूरे परिवार के लिए विश्वसनीय पोषण विवरण, स्वास्थ्य स्कोर और सरल आहार मार्गदर्शन कैसे प्रस्तुत करता है।',
  path: '/hi/about-us',
  locale: 'hi_IN',
  keywords: [
    'healthy awareness हमारे बारे में',
    'पोषण मिशन',
    'स्वास्थ्य शिक्षा',
    'स्वस्थ आदतें',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/about-us/`,
    es: `${SITE_URL}/es/about-us/`,
    hi: `${SITE_URL}/hi/about-us/`,
    ta: `${SITE_URL}/ta/about-us/`,
    'x-default': `${SITE_URL}/about-us/`,
  },
});

export default function HindiAboutUsPage() {
  return <AboutUsClient aboutData={hiAboutData} locale="hi" />;
}
