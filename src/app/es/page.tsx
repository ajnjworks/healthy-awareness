import type { Metadata } from 'next';
import HomeClient from '../HomeClient';
import {
  formatFoodForDailyPick,
  getInitialTrendingFoods,
} from '../../utils/dynamicHomeData';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Healthy Awareness — Nutrición, Calorías y Beneficios de Alimentos Naturales',
  description:
    'Descubre datos nutricionales reales, puntuaciones de salud, comparaciones y beneficios comprobados de frutas, verduras, frutos secos, cereales y superalimentos.',
  path: '/es',
  locale: 'es_ES',
  keywords: [
    'nutrición',
    'alimentos saludables',
    'beneficios de frutas y verduras',
    'comparar alimentos',
    'calorías y proteínas',
    'Healthy Awareness',
  ],
  languages: {
    en: SITE_URL,
    es: `${SITE_URL}/es/`,
    hi: `${SITE_URL}/hi/`,
    ta: `${SITE_URL}/ta/`,
    'x-default': SITE_URL,
  },
});

export default function SpanishHomePage() {
  const initialDailyPick = formatFoodForDailyPick('almonds', 'es');
  const initialTrendingFoods = getInitialTrendingFoods(initialDailyPick.id, false, 'es');

  return (
    <HomeClient
      locale="es"
      initialDailyPick={initialDailyPick}
      initialTrendingFoods={initialTrendingFoods}
    />
  );
}
