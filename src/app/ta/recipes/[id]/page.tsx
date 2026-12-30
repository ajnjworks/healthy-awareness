import type { Metadata } from 'next';
import RecipeDetailClient from '../../../recipes/[id]/RecipeDetailClient';
import {
  getAllTamilRecipeIds,
  getTamilRecipeById,
  getTamilRecipeMetadata,
} from '@/utils/tamilContentResolver';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTamilRecipeIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return getTamilRecipeMetadata(id);
}

export default async function TamilRecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getTamilRecipeById(decodeURIComponent(id || ''));
  return <RecipeDetailClient initialRecipe={recipe} locale="ta" />;
}
