import { getPublisherById } from '@/lib/data';
import { notFound } from 'next/navigation';

export default function PublisherDetailPage({
  params,
}: {
  params: { id: number };
}) {
  const publisher = getPublisherById(params.id);

  if (!publisher) notFound();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">{publisher.name}</h1>
      <p className="mt-2">Country: {publisher.country}</p>
      <p>Founded: {publisher.foundedYear}</p>
    </div>
  );
}