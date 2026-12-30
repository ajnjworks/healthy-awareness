import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HindiCategoryClient from './HindiCategoryClient';
import {
  getAllHindiCategorySlugs,
  getHindiCategoryFoods,
  getHindiCategoryLinks,
  getHindiCategoryMeta,
} from '@/utils/hindiCategoryHelper';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllHindiCategorySlugs().map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = getHindiCategoryMeta(category);
  if (!meta) return {};

  return createPageMetadata({
    title: `${meta.name} — पोषण मार्गदर्शन, लाभ और कैलोरी`,
    description: meta.description,
    path: `/hi/healthy-foods/${meta.slug}`,
    locale: 'hi_IN',
    keywords: [...meta.keywords, meta.name, 'पौष्टिक आहार', 'Healthy Awareness'],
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

export default async function HindiCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = getHindiCategoryMeta(category);
  if (!meta) {
    notFound();
  }

  const foods = getHindiCategoryFoods(meta.slug);
  const allCategories = getHindiCategoryLinks();

  return (
    <HindiCategoryClient
      meta={meta}
      foods={foods}
      allCategories={allCategories}
    />
  );
}
