import { redirect } from 'next/navigation';
import { getCategoryStaticParams } from '@/utils/generateCategoryStaticParams';

export function generateStaticParams() {
  return getCategoryStaticParams('pulses');
}

export default async function PulsesProductRedirect({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/healthy-foods/pulses/${id}`);
}
