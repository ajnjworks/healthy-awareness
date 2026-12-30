import type { Metadata } from 'next';
import CompareFoodsClient from '../../compare-foods/CompareFoodsClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Comparar Alimentos Lado a Lado — Calorías, Proteínas y Salud',
  description:
    'Compara dos alimentos lado a lado por calorías, proteínas, fibra, grasas saludables, minerales y puntuación general de salud.',
  path: '/es/compare-foods',
  locale: 'es_ES',
  image: '/images/banners/compare-foods.webp',
  keywords: [
    'comparar alimentos',
    'calorías y proteínas',
    'comparador nutricional',
    'Healthy Awareness',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/compare-foods/`,
    es: `${SITE_URL}/es/compare-foods/`,
    hi: `${SITE_URL}/hi/compare-foods/`,
    ta: `${SITE_URL}/ta/compare-foods/`,
    'x-default': `${SITE_URL}/compare-foods/`,
  },
});

export default function SpanishCompareFoodsPage() {
  return <CompareFoodsClient locale="es" />;
}
