import type { Metadata } from 'next';
import HealthyFoodsClient from '../../healthy-foods/HealthyFoodsClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';
import siteStats from '@/data/siteStats.json';

export const metadata: Metadata = createPageMetadata({
  title: `Alimentos Saludables — Explora ${siteStats.categoriesCount} Categorías Nutritivas`,
  description: `Descubre más de ${siteStats.totalFoods} frutas, verduras, hojas verdes, legumbres, semillas, frutos secos, pescados y alimentos naturales con su valor nutricional.`,
  path: '/es/healthy-foods',
  locale: 'es_ES',
  keywords: [
    'alimentos saludables',
    'categorías de alimentos',
    'nutrición',
    'superalimentos',
    'Healthy Awareness',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/`,
    es: `${SITE_URL}/es/healthy-foods/`,
    hi: `${SITE_URL}/hi/healthy-foods/`,
    ta: `${SITE_URL}/ta/healthy-foods/`,
    'x-default': `${SITE_URL}/healthy-foods/`,
  },
});

export default function SpanishHealthyFoodsPage() {
  return <HealthyFoodsClient locale="es" />;
}
