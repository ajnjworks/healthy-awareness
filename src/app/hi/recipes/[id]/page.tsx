import type { Metadata } from 'next';
import RecipeDetailClient from '../../../recipes/[id]/RecipeDetailClient';
import {
  getAllHindiRecipeIds,
  getHindiRecipeById,
  getHindiRecipeMetadata,
} from '@/utils/hindiContentResolver';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllHindiRecipeIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return getHindiRecipeMetadata(id);
}

export default async function HindiRecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getHindiRecipeById(decodeURIComponent(id || ''));
  return <RecipeDetailClient initialRecipe={recipe} locale="hi" />;
}
