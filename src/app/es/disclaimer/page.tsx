import type { Metadata } from 'next';
import DisclaimerClient from '../../disclaimer/DisclaimerClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Aviso Legal y Nutricional',
  description:
    'Lee las pautas educativas sobre el uso de información alimentaria, asesoramiento médico profesional y valores de referencia nutricional.',
  path: '/es/disclaimer',
  locale: 'es_ES',
  keywords: ['aviso legal', 'descargo médico nutricional'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/disclaimer/`,
    es: `${SITE_URL}/es/disclaimer/`,
    hi: `${SITE_URL}/hi/disclaimer/`,
    ta: `${SITE_URL}/ta/disclaimer/`,
    'x-default': `${SITE_URL}/disclaimer/`,
  },
});

export default function SpanishDisclaimerPage() {
  return <DisclaimerClient locale="es" />;
}
