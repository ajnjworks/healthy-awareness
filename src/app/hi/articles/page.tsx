import type { Metadata } from 'next';
import ArticlesClient from '../../articles/ArticlesClient';
import hiArticlesData from '../../../data/locales/hi/articlesData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'स्वास्थ्य एवं पोषण लेख — विज्ञान-आधारित व्यावहारिक मार्गदर्शिका',
  description:
    'ब्लड शुगर नियंत्रण, हृदय स्वास्थ्य, फाइबर, हाइड्रेशन, नींद और प्राकृतिक रोग प्रतिरोधक क्षमता पर स्पष्ट एवं प्रमाणित लेख पढ़ें।',
  path: '/hi/articles',
  locale: 'hi_IN',
  keywords: [
    'पोषण लेख',
    'स्वास्थ्य मार्गदर्शन',
    'सुपरफूड्स',
    'पाचन स्वास्थ्य',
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

export default function HindiArticlesPage() {
  return <ArticlesClient articlesRaw={hiArticlesData} locale="hi" />;
}
