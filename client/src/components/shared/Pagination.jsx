import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// 44px buttons (h-11) so they are easy to hit with a thumb on a 360px screen.
export function Pagination({ page, totalPages, onPageChange, label = 'Pagination' }) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label={label} className="flex items-center justify-between gap-2 sm:justify-center sm:gap-4">
      <Button
        variant="outline"
        className="h-11 min-w-11 px-3"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        aria-label="Previous page"
      >
        <ChevronLeft className="size-5" aria-hidden="true" />
        <span className="hidden sm:inline">Previous</span>
      </Button>
      <p className="text-sm text-text-muted tabular-nums">
        Page <span className="text-text">{page}</span> of {totalPages}
      </p>
      <Button
        variant="outline"
        className="h-11 min-w-11 px-3"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        aria-label="Next page"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="size-5" aria-hidden="true" />
      </Button>
    </nav>
  );
}
