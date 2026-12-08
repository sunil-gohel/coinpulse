// Development-only (used by /design): glass surfaces over busy, scrolling content.
import { ChartLine, LayoutDashboard, Star } from 'lucide-react';

const ROWS = Array.from({ length: 14 }, (_, i) => ({
  name: ['Bitcoin', 'Ethereum', 'Solana', 'Cardano', 'Ripple', 'Dogecoin', 'Polkadot'][i % 7],
  change: i % 3 === 0 ? -1.2 - i / 10 : 2.4 + i / 10,
}));

const TABS = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'Markets', icon: ChartLine },
  { label: 'Watchlist', icon: Star },
];

export function GlassPreview() {
  return (
    <div
      data-testid="glass-preview"
      className="relative h-96 overflow-y-auto rounded-xl border border-border bg-bg"
    >
      <div className="glass sticky top-0 z-10 flex h-14 items-center justify-between border-b px-4">
        <span className="font-semibold">Sticky glass header</span>
        <span className="text-sm text-glass-text-muted">Scroll the list</span>
      </div>

      <ul className="space-y-2 p-4 pb-24">
        {ROWS.map((row, i) => (
          <li key={i} className="flex items-center justify-between rounded-xl bg-surface-2 px-4 py-3">
            <span className="font-medium">{row.name}</span>
            <span className={row.change >= 0 ? 'text-profit' : 'text-loss'}>
              {row.change >= 0 ? '+' : ''}
              {row.change.toFixed(2)}%
            </span>
            <span className="rounded-lg bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">Buy</span>
          </li>
        ))}
      </ul>

      <div className="sticky bottom-3 z-10 mx-4 -mt-20">
        <div className="glass grid grid-cols-3 gap-1 rounded-full border p-1.5">
          {TABS.map(({ label, icon: Icon, active }) => (
            <span
              key={label}
              className={
                active
                  ? 'flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full glass-pill text-xs font-medium text-primary'
                  : 'flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full text-xs font-medium text-glass-text-muted'
              }
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
