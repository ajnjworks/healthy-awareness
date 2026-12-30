import type { Metadata } from 'next';
import AboutUsClient from '../../about-us/AboutUsClient';
import taAboutData from '../../../data/locales/ta/aboutUsData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'எங்களைப் பற்றி — ஊட்டச்சத்து விழிப்புணர்வு & ஆரோக்கிய கல்வியில் எங்கள் நோக்கம்',
  description:
    'முழு குடும்பத்திற்குமான நம்பகமான ஊட்டச்சத்து விவரங்கள், ஆரோக்கிய மதிப்பெண்கள் மற்றும் எளிய உணவு வழிகாட்டுதல்களை Healthy Awareness எவ்வாறு வழங்குகிறது என்பதை அறிக.',
  path: '/ta/about-us',
  locale: 'ta_IN',
  keywords: [
    'Healthy Awareness பற்றி',
    'ஊட்டச்சத்து நோக்கம்',
    'ஆரோக்கிய கல்வி',
    'நல்ல உணவுப் பழக்கங்கள்',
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

export default function TamilAboutUsPage() {
  return <AboutUsClient aboutData={taAboutData} locale="ta" />;
}
