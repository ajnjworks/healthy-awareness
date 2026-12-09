import type { Metadata } from 'next';
import RecipeDetailPage, { generateStaticParams as baseStaticParams } from '../../recipes/[id]/page';
import { getRecipeMetadata } from '@/utils/seoMetadata';

export const generateStaticParams = baseStaticParams;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    ...getRecipeMetadata(id),
    robots: { index: false, follow: true },
  };
}

export default RecipeDetailPage;
