import type { Metadata } from 'next';
import ProductDetailClient from '../../../../healthy-foods/[id]/ProductDetailClient';
import {
  getTamilFoodStaticParams,
  getTamilFoodMetadata,
  resolveTamilFoodDetailProps,
} from '@/utils/tamilFoodResolver';

export const dynamicParams = false;

export function generateStaticParams() {
  return getTamilFoodStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; id: string }>;
}): Promise<Metadata> {
  const { category, id } = await params;
  return getTamilFoodMetadata(id, category);
}

export default async function TamilFoodDetailPage({
  params,
}: {
  params: Promise<{ category: string; id: string }>;
}) {
  const { id } = await params;
  const resolved = resolveTamilFoodDetailProps(id);

  return (
    <ProductDetailClient
      foodKeyProp={resolved.foodKey}
      initialDetailRecord={resolved.detailRecord}
      initialSimilarFoods={resolved.similarFoods}
      initialComparedTarget={resolved.comparedTarget}
      initialComparedCompetitor={resolved.comparedCompetitor}
      locale="ta"
    />
  );
}
