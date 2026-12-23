import type { Metadata } from 'next';
import ProductDetailClient from '../../../../healthy-foods/[id]/ProductDetailClient';
import {
  getHindiFoodStaticParams,
  getHindiFoodMetadata,
  resolveHindiFoodDetailProps,
} from '@/utils/hindiFoodResolver';

export const dynamicParams = false;

export function generateStaticParams() {
  return getHindiFoodStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; id: string }>;
}): Promise<Metadata> {
  const { category, id } = await params;
  return getHindiFoodMetadata(id, category);
}

export default async function HindiFoodDetailPage({
  params,
}: {
  params: Promise<{ category: string; id: string }>;
}) {
  const { id } = await params;
  const resolved = resolveHindiFoodDetailProps(id);

  return (
    <ProductDetailClient
      foodKeyProp={resolved.foodKey}
      initialDetailRecord={resolved.detailRecord}
      initialSimilarFoods={resolved.similarFoods}
      initialComparedTarget={resolved.comparedTarget}
      initialComparedCompetitor={resolved.comparedCompetitor}
      locale="hi"
    />
  );
}
