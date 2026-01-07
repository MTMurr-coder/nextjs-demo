export default function LoadingSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="p-4 space-y-2">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="h-6 bg-gray-300 dark:bg-zinc-700 rounded animate-pulse"
        ></div>
      ))}
    </div>
  );
}