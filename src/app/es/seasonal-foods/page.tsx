import type { Metadata } from 'next';
import SeasonalFoodsClient from '../../seasonal-foods/SeasonalFoodsClient';
import esSeasonalData from '../../../data/locales/es/seasonalData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Alimentos de Temporada — Calendario de Frutas y Verduras por Estación',
  description:
    'Come en armonía con cada estación usando nuestra guía de alimentos de temporada con frutas y verduras frescas para verano, lluvias e invierno.',
  path: '/es/seasonal-foods',
  locale: 'es_ES',
  keywords: [
    'alimentos de temporada',
    'frutas de estación',
    'calendario nutricional',
    'Healthy Awareness',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/seasonal-foods/`,
    es: `${SITE_URL}/es/seasonal-foods/`,
    hi: `${SITE_URL}/hi/seasonal-foods/`,
    ta: `${SITE_URL}/ta/seasonal-foods/`,
    'x-default': `${SITE_URL}/seasonal-foods/`,
  },
});

export default function SpanishSeasonalFoodsPage() {
  return <SeasonalFoodsClient seasonalRaw={esSeasonalData} locale="es" />;
}
