import type { Metadata } from 'next';
import ArticlesClient from '../../articles/ArticlesClient';
import taArticlesData from '../../../data/locales/ta/articlesData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'ஆரோக்கியம் & ஊட்டச்சத்துக் கட்டுரைகள் — அறிவியல் ஆதாரப்பூர்வ வழிகாட்டி',
  description:
    'இரத்த சர்க்கரை கட்டுப்பாடு, இதய நலம், நார்ச்சத்து, நீர்ச்சத்து, நல்ல தூக்கம் மற்றும் இயற்கை நோய் எதிர்ப்பு சக்தி பற்றிய தெளிவான கட்டுரைகளைப் படியுங்கள்.',
  path: '/ta/articles',
  locale: 'ta_IN',
  keywords: [
    'ஊட்டச்சத்து கட்டுரைகள்',
    'ஆரோக்கிய வழிகாட்டி',
    'சூப்பர்ஃபுட்ஸ்',
    'செரிமான நலம்',
    'Healthy Awareness',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/articles/`,
    es: `${SITE_URL}/es/articles/`,
    hi: `${SITE_URL}/hi/articles/`,
    ta: `${SITE_URL}/ta/articles/`,
    'x-default': `${SITE_URL}/articles/`,
  },
});

export default function TamilArticlesPage() {
  return <ArticlesClient articlesRaw={taArticlesData} locale="ta" />;
}
