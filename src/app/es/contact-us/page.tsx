import type { Metadata } from 'next';
import ContactUsClient from '../../contact-us/ContactUsClient';
import esContactData from '../../../data/locales/es/contactUsData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Contáctanos — Sugerencias, Correcciones y Colaboraciones',
  description:
    'Comunícate con el equipo editorial de Healthy Awareness para enviar sugerencias, reportar datos nutricionales o proponer colaboraciones.',
  path: '/es/contact-us',
  locale: 'es_ES',
  keywords: [
    'contáctanos healthy awareness',
    'sugerencias nutrición',
    'colaboración salud',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/contact-us/`,
    es: `${SITE_URL}/es/contact-us/`,
    hi: `${SITE_URL}/hi/contact-us/`,
    ta: `${SITE_URL}/ta/contact-us/`,
    'x-default': `${SITE_URL}/contact-us/`,
  },
});

export default function SpanishContactUsPage() {
  return <ContactUsClient contactData={esContactData} locale="es" />;
}
