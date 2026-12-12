import { Skeleton } from '@/components/ui/skeleton';

// DESIGN.md §5: every loading list or card shows a skeleton, never a blank screen.
// The wrapper announces "Loading" once; the grey blocks themselves are hidden from screen readers.
function Loading({ label = 'Loading', className, children }) {
  return (
    <div role="status" aria-label={label} className={className}>
      {children}
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <Loading className="rounded-xl bg-surface p-4 md:p-6">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="mt-3 h-8 w-36" />
      <Skeleton className="mt-4 h-5 w-16" />
    </Loading>
  );
}

export function TableSkeleton({ rows = 8, columns = 5 }) {
  return (
    <Loading className="overflow-hidden rounded-xl bg-surface">
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="flex items-center gap-6 border-b border-border px-4 py-3 last:border-b-0">
          <Skeleton className="size-6 shrink-0 rounded-full" />
          <Skeleton className="h-4 w-32" />
          {Array.from({ length: columns - 1 }, (_, col) => (
            <Skeleton key={col} className="ml-auto h-4 w-16" />
          ))}
        </div>
      ))}
    </Loading>
  );
}

export function CardListSkeleton({ rows = 6 }) {
  return (
    <Loading className="space-y-2">
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="flex items-center gap-3 rounded-xl bg-surface p-4">
          <Skeleton className="size-6 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-3 w-16" />
          </div>
          <Skeleton className="h-8 w-20" />
        </div>
      ))}
    </Loading>
  );
}

/** Route-level fallback while a page's code chunk downloads (router.jsx lazy routes). */
export function PageSkeleton() {
  return (
    <Loading label="Loading page" className="space-y-6">
      <div>
        <Skeleton className="h-7 w-40" />
        <Skeleton className="mt-2 h-4 w-64 max-w-full" />
      </div>
      <div className="rounded-xl bg-surface p-4 md:p-6">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="mt-3 h-10 w-48" />
      </div>
      <Skeleton className="h-64 w-full rounded-xl" />
    </Loading>
  );
}

/** Same size as a chart card, shown while Recharts downloads, so the page does not jump when it arrives. */
export function ChartCardSkeleton({ label = 'Loading chart', chartClassName }) {
  return (
    <Loading label={label} className="rounded-xl bg-surface p-4 md:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-9 w-full sm:w-44" />
      </div>
      <Skeleton className={chartClassName} />
    </Loading>
  );
}
