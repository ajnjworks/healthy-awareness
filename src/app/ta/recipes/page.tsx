import type { Metadata } from 'next';
import RecipesClient, { type RecipeItem } from '../../recipes/RecipesClient';
import taAllRecipesData from '../../../data/locales/ta/allRecipesIndexTa.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'சத்தான சமையல் குறிப்புகள் — புதிய சாலட்கள், ஸ்மூத்திகள் & சமச்சீர் உணவுகள்',
  description:
    'உணவு வகை, ஆரோக்கிய இலக்கு மற்றும் இயற்கைப் பொருட்களின் அடிப்படையில் தேர்ந்தெடுக்கப்பட்ட விரைவான மற்றும் சத்தான சமையல் குறிப்புகளைக் காண்க.',
  path: '/ta/recipes',
  locale: 'ta_IN',
  keywords: [
    'சத்தான சமையல்',
    'ஆரோக்கிய உணவுகள்',
    'சமச்சீர் உணவு',
    'பசுமை ஸ்மூத்தி',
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

export default function TamilRecipesPage() {
  return <RecipesClient recipesRaw={taAllRecipesData as RecipeItem[]} locale="ta" />;
}
