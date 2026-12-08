import { cn } from '@/lib/utils';

// Same API as shadcn/ui's Skeleton. Pulses unless the user prefers reduced motion (index.css).
function Skeleton({ className, ...props }) {
  return <div data-slot="skeleton" aria-hidden="true" className={cn('animate-pulse rounded-md bg-surface-2', className)} {...props} />;
}

export { Skeleton };
