import type { Metadata } from 'next';
import RecipeDetailClient from './RecipeDetailClient';
import { getAllRecipeIds } from '@/utils/recipeHelper';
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

export default function RecipeDetailPage() {
  return <RecipeDetailClient />;
}
