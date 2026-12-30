import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SpanishCategoryClient from './SpanishCategoryClient';
import {
  getAllSpanishCategorySlugs,
  getSpanishCategoryFoods,
  getSpanishCategoryLinks,
  getSpanishCategoryMeta,
} from '@/utils/spanishCategoryHelper';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSpanishCategorySlugs().map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = getSpanishCategoryMeta(category);
  if (!meta) return {};

  return createPageMetadata({
    title: `${meta.name} — Guías Nutricionales, Beneficios y Calorías`,
    description: meta.description,
    path: `/es/healthy-foods/${meta.slug}`,
    locale: 'es_ES',
    keywords: [...meta.keywords, meta.name, 'alimentos saludables', 'Healthy Awareness'],
    image: meta.bannerImage,
    languages: {
      en: `${SITE_URL}/healthy-foods/${meta.slug}/`,
      es: `${SITE_URL}/es/healthy-foods/${meta.slug}/`,
      hi: `${SITE_URL}/hi/healthy-foods/${meta.slug}/`,
      ta: `${SITE_URL}/ta/healthy-foods/${meta.slug}/`,
      'x-default': `${SITE_URL}/healthy-foods/${meta.slug}/`,
    },
  });
}

export default async function SpanishCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = getSpanishCategoryMeta(category);
  if (!meta) {
    notFound();
  }

  const foods = getSpanishCategoryFoods(meta.slug);
  const allCategories = getSpanishCategoryLinks();

  return (
    <SpanishCategoryClient
      meta={meta}
      foods={foods}
      allCategories={allCategories}
    />
  );
}
