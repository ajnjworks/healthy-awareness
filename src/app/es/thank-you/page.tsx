import type { Metadata } from 'next';
import ThankYouClient from '../../thank-you/ThankYouClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: '¡Gracias!',
  description: 'Gracias por ponerte en contacto con Healthy Awareness.',
  path: '/es/thank-you',
  locale: 'es_ES',
  keywords: [],
  noIndex: true,
  languages: {
    en: `${SITE_URL}/thank-you/`,
    es: `${SITE_URL}/es/thank-you/`,
    hi: `${SITE_URL}/hi/thank-you/`,
    ta: `${SITE_URL}/ta/thank-you/`,
    'x-default': `${SITE_URL}/thank-you/`,
  },
});

export default function SpanishThankYouPage() {
  return <ThankYouClient locale="es" />;
}
