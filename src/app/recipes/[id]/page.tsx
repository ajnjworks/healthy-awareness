import type { Metadata } from 'next';
import RecipeDetailClient from './RecipeDetailClient';
import { getAllRecipeIds, getRecipeById } from '@/utils/recipeHelper';
import { getRecipeMetadata } from '@/utils/seoMetadata';

export function generateStaticParams() {
  return getAllRecipeIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return getRecipeMetadata(id);
}

export default async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getRecipeById(decodeURIComponent(id || ''));
  return <RecipeDetailClient initialRecipe={recipe} />;
}
