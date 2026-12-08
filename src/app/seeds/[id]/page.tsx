import { redirect } from 'next/navigation';
import { getCategoryStaticParams } from '@/utils/generateCategoryStaticParams';

export function generateStaticParams() {
  return getCategoryStaticParams('seeds');
}

export default async function SeedsProductRedirect({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/healthy-foods/seeds/${id}`);
}
