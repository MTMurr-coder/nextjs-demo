import { getAllPublishers } from '@/lib/data';
import PublishersTable from '@/components/PublishersTable';

export default function PublishersPage() {
  // Fetch all publishers from lib/data
  const publishers = getAllPublishers();

  // Pass the array to the client component
  return <PublishersTable publishers={publishers} />;
}