import type { Metadata } from 'next';
import ProductDetailClient from '../../../../healthy-foods/[id]/ProductDetailClient';
import {
  getSpanishFoodStaticParams,
  getSpanishFoodMetadata,
  resolveSpanishFoodDetailProps,
} from '@/utils/spanishFoodResolver';

export const dynamicParams = false;

export function generateStaticParams() {
  return getSpanishFoodStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; id: string }>;
}): Promise<Metadata> {
  const { category, id } = await params;
  return getSpanishFoodMetadata(id, category);
}

export default async function SpanishFoodDetailPage({
  params,
}: {
  params: Promise<{ category: string; id: string }>;
}) {
  const { id } = await params;
  const resolved = resolveSpanishFoodDetailProps(id);

  return (
    <ProductDetailClient
      foodKeyProp={resolved.foodKey}
      initialDetailRecord={resolved.detailRecord}
      initialSimilarFoods={resolved.similarFoods}
      initialComparedTarget={resolved.comparedTarget}
      initialComparedCompetitor={resolved.comparedCompetitor}
      locale="es"
    />
  );
}
