import { Info } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * USER_FLOWS Flow 8.2 — research F1: the most common complaint about trackers is a P/L number
 * nobody can check. This says in plain words how ours is made. <details> works without JS
 * and is keyboard and screen-reader friendly out of the box.
 */
export function HowCalculated({ className }) {
  return (
    <details className={cn('group rounded-xl border border-border bg-surface px-4 py-3 text-sm', className)}>
      <summary className="flex min-h-6 cursor-pointer list-none items-center gap-2 text-text-muted hover:text-text [&::-webkit-details-marker]:hidden">
        <Info className="size-4 shrink-0" aria-hidden="true" />
        How is this calculated?
      </summary>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-text-muted">
        <li>
          <span className="text-text">Avg buy price</span> = everything you paid for a coin, fees included, ÷ the coins
          you bought (average cost method). Selling does not change it.
        </li>
        <li>
          <span className="text-text">Invested</span> = avg buy price × the coins you still hold.
        </li>
        <li>
          <span className="text-text">P/L</span> = value now − invested. Profit from coins you already sold is counted
          separately as realised P/L.
        </li>
        <li>
          <span className="text-text">24h change</span> counts only coins you held for the whole last 24 hours.
        </li>
        <li>Every number comes from your own transactions. Edit any of them on the Transactions tab.</li>
      </ul>
    </details>
  );
}
