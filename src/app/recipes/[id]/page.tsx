import RecipeDetailClient from './RecipeDetailClient';
import { getAllRecipeIds } from '@/utils/recipeHelper';

export function generateStaticParams() {
  return getAllRecipeIds().map((id) => ({ id }));
}

export default function RecipeDetailPage() {
  return <RecipeDetailClient />;
}
