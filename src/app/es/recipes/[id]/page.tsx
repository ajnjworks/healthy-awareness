import type { Metadata } from 'next';
import RecipeDetailClient from '../../../recipes/[id]/RecipeDetailClient';
import {
  getAllSpanishRecipeIds,
  getSpanishRecipeById,
  getSpanishRecipeMetadata,
} from '@/utils/spanishContentResolver';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSpanishRecipeIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return getSpanishRecipeMetadata(id);
}

export default async function SpanishRecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getSpanishRecipeById(decodeURIComponent(id || ''));
  return <RecipeDetailClient initialRecipe={recipe} locale="es" />;
}
