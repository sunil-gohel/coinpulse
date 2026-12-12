import { useLocation } from 'react-router';
import { Search, SearchX, TriangleAlert } from 'lucide-react';
import { SEARCH_INPUT_ID } from '@/components/layout/KeyboardShortcuts';
import { DensityToggle } from '@/components/shared/DensityToggle';
import { EmptyState } from '@/components/shared/EmptyState';
import { Pagination } from '@/components/shared/Pagination';
import { CardListSkeleton, TableSkeleton } from '@/components/shared/Skeletons';
import { Input } from '@/components/ui/input';
import { CoinGeckoAttribution } from '@/features/market/CoinGeckoAttribution';
import { MarketsTable } from '@/features/market/MarketsTable';
import { StaleBanner } from '@/features/market/StaleBanner';
import { useMarketFilters } from '@/features/market/use-market-filters';
import { MARKETS_PER_PAGE, useMarkets } from '@/features/market/use-markets';
import { useShortcutsSetting } from '@/hooks/use-local-setting';
import { useMediaQuery } from '@/hooks/use-media-query';

function MarketsContent({ query, search, page, setPage }) {
  const isTable = useMediaQuery('(min-width: 640px)');
  const { data, isPending, isError, error, refetch, isPlaceholderData } = query;

  if (isPending) return isTable ? <TableSkeleton rows={10} columns={6} /> : <CardListSkeleton rows={8} />;
  if (isError && !data) {
    return (
      <EmptyState
        icon={TriangleAlert}
        message={error.message}
        action={{ label: 'Try again', onClick: () => refetch() }}
      />
    );
  }
  if (data.total === 0) return <EmptyState icon={SearchX} message={`No coins match '${search}'`} />;

  const totalPages = Math.ceil(data.total / MARKETS_PER_PAGE);
  if (data.coins.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        message={`There is no page ${page}.`}
        action={{ label: 'Go to page 1', onClick: () => setPage(1) }}
      />
    );
  }

  return (
    <div className="space-y-4">
      {data.stale && <StaleBanner updatedAt={data.updatedAt} />}
      <MarketsTable coins={data.coins} isUpdating={isPlaceholderData} />
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} label="Markets pages" />
    </div>
  );
}

export default function Markets() {
  const { search, page, searchInput, onSearchChange, setPage } = useMarketFilters();
  const query = useMarkets({ page, search });
  const [shortcuts] = useShortcutsSetting();
  const focusSearch = useLocation().state?.focusSearch === true; // arrived here by pressing "/"

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Markets</h1>
          <p className="mt-1 text-sm text-text-muted">Top 100 coins by market cap, refreshed every 2 minutes.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative sm:flex-1 lg:w-72 lg:flex-none">
            <label htmlFor={SEARCH_INPUT_ID} className="sr-only">
              Search coins
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <Input
              id={SEARCH_INPUT_ID}
              type="search"
              placeholder="Search by name or symbol"
              autoComplete="off"
              autoFocus={focusSearch}
              aria-keyshortcuts={shortcuts === 'on' ? '/' : undefined}
              maxLength={50}
              value={searchInput}
              onChange={(event) => onSearchChange(event.target.value)}
              className="peer pr-9 pl-9"
            />
            {shortcuts === 'on' && !searchInput && (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border border-border px-1.5 font-sans text-xs text-text-muted peer-focus:hidden lg:block"
              >
                /
              </kbd>
            )}
          </div>
          <DensityToggle />
        </div>
      </div>

      <MarketsContent query={query} search={search} page={page} setPage={setPage} />

      <CoinGeckoAttribution />
    </section>
  );
}
