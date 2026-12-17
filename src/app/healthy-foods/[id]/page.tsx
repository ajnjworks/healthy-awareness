import type { Metadata } from 'next';
import ProductDetailClient from './ProductDetailClient';
import productDetailsData from '../../../data/productDetailsData.json';
import { getFoodDetailMetadata } from '@/utils/seoMetadata';
import { resolveFoodDetailProps } from '@/utils/foodDetailResolver';

export function generateStaticParams() {
  return Object.keys(productDetailsData).map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return getFoodDetailMetadata(id);
}

export default async function HealthyFoodDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resolved = resolveFoodDetailProps(id);
  return (
    <ProductDetailClient
      foodKeyProp={resolved.foodKey}
      initialDetailRecord={resolved.detailRecord}
      initialSimilarFoods={resolved.similarFoods}
      initialComparedTarget={resolved.comparedTarget}
      initialComparedCompetitor={resolved.comparedCompetitor}
    />
  );
}
