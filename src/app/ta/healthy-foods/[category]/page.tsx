import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TamilCategoryClient from './TamilCategoryClient';
import {
  getAllTamilCategorySlugs,
  getTamilCategoryFoods,
  getTamilCategoryLinks,
  getTamilCategoryMeta,
} from '@/utils/tamilCategoryHelper';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTamilCategorySlugs().map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = getTamilCategoryMeta(category);
  if (!meta) return {};

  return createPageMetadata({
    title: `${meta.name} — ஊட்டச்சத்து வழிகாட்டி, நன்மைகள் & கலோரிகள்`,
    description: meta.description,
    path: `/ta/healthy-foods/${meta.slug}`,
    locale: 'ta_IN',
    keywords: [...meta.keywords, meta.name, 'ஆரோக்கிய உணவு', 'Healthy Awareness'],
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

export default async function TamilCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = getTamilCategoryMeta(category);
  if (!meta) {
    notFound();
  }

  const foods = getTamilCategoryFoods(meta.slug);
  const allCategories = getTamilCategoryLinks();

  return (
    <TamilCategoryClient
      meta={meta}
      foods={foods}
      allCategories={allCategories}
    />
  );
}
