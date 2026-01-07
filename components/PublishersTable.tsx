'use client';

import { Publisher, getAllPublishers } from '@/lib/data';
import Link from 'next/link';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

// Skeleton for the table
function LoadingSkeleton({ rows = 5 }) {
  return (
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-2">&nbsp;</th>
          <th className="p-2">&nbsp;</th>
          <th className="p-2">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: rows }).map((_, i) => (
          <tr key={i} className="border-t">
            <td className="p-2">
              <div className="h-6 bg-gray-300 dark:bg-zinc-700 rounded animate-pulse"></div>
            </td>
            <td className="p-2">
              <div className="h-6 bg-gray-300 dark:bg-zinc-700 rounded animate-pulse"></div>
            </td>
            <td className="p-2">
              <div className="h-6 bg-gray-300 dark:bg-zinc-700 rounded animate-pulse"></div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function PublishersTable() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [publishers, setPublishers] = useState<Publisher[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate fetching data with fake delay
  useEffect(() => {
    setIsLoading(true);
    const timeout = setTimeout(() => {
      setPublishers(getAllPublishers()); // fetch data
      setIsLoading(false);
    }, 800); // 800ms fake loading
    return () => clearTimeout(timeout);
  }, [pathname]); // refresh loader on route change

  // While loading, show skeleton
  if (isLoading || !publishers) return <LoadingSkeleton rows={5} />;

  const query = searchParams.get('q') ?? '';
  const sort = searchParams.get('sort') ?? 'name';
  const order = searchParams.get('order') ?? 'asc';

  // Filtering
  let filtered = publishers.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  // Sorting
  filtered.sort((a, b) => {
    const aVal = a[sort as keyof Publisher];
    const bVal = b[sort as keyof Publisher];
    if (aVal < bVal) return order === 'asc' ? -1 : 1;
    if (aVal > bVal) return order === 'asc' ? 1 : -1;
    return 0;
  });

  // Update URL query params
  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.push(`/publishers?${params.toString()}`);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Publishers</h1>

      {/* Filter */}
      <input
        value={query}
        onChange={e => updateParam('q', e.target.value)}
        placeholder="Search publishers..."
        className="border px-3 py-2 mb-4 w-full max-w-sm"
      />

      {/* Table */}
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="cursor-pointer p-2" onClick={() => updateParam('sort', 'name')}>Name</th>
            <th className="cursor-pointer p-2" onClick={() => updateParam('sort', 'country')}>Country</th>
            <th className="cursor-pointer p-2" onClick={() => updateParam('sort', 'foundedYear')}>Founded</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan={3} className="text-center p-4">No publishers found.</td>
            </tr>
          ) : (
            filtered.map(p => (
              <tr key={p.id} className="border-t">
                <td className="p-2">
                  <Link href={`/publishers/${p.id}`} className="text-blue-600">{p.name}</Link>
                </td>
                <td className="p-2">{p.country}</td>
                <td className="p-2">{p.foundedYear}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
