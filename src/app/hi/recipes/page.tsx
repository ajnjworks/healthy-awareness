import type { Metadata } from 'next';
import RecipesClient, { type RecipeItem } from '../../recipes/RecipesClient';
import hiAllRecipesData from '../../../data/locales/hi/allRecipesIndexHi.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'पौष्टिक व्यंजन — ताज़े सलाद, स्मूदी और संतुलित भोजन',
  description:
    'भोजन के प्रकार, स्वास्थ्य लक्ष्य और प्राकृतिक सामग्री के आधार पर चुने गए त्वरित व पौष्टिक व्यंजनों का संग्रह देखें।',
  path: '/hi/recipes',
  locale: 'hi_IN',
  keywords: [
    'पौष्टिक व्यंजन',
    'हेल्दी रेसिपी',
    'संतुलित भोजन',
    'ग्रीन स्मूदी',
    'Healthy Awareness',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/recipes/`,
    es: `${SITE_URL}/es/recipes/`,
    hi: `${SITE_URL}/hi/recipes/`,
    ta: `${SITE_URL}/ta/recipes/`,
    'x-default': `${SITE_URL}/recipes/`,
  },
});

export default function HindiRecipesPage() {
  return <RecipesClient recipesRaw={hiAllRecipesData as RecipeItem[]} locale="hi" />;
}
