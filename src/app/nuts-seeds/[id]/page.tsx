import { redirect } from 'next/navigation';
import { getCategoryStaticParams } from '@/utils/generateCategoryStaticParams';

export function generateStaticParams() {
  return getCategoryStaticParams('nuts-seeds');
}

export default async function NutsSeedsProductRedirect({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/healthy-foods/nuts-seeds/${id}`);
}
