import { Search, SearchX, TriangleAlert } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { Pagination } from '@/components/shared/Pagination';
import { CardListSkeleton, TableSkeleton } from '@/components/shared/Skeletons';
import { Input } from '@/components/ui/input';
import { MarketsTable } from '@/features/market/MarketsTable';
import { useMarketFilters } from '@/features/market/use-market-filters';
import { MARKETS_PER_PAGE, useMarkets } from '@/features/market/use-markets';
import { useMediaQuery } from '@/hooks/use-media-query';

function StaleBanner({ updatedAt }) {
  const time = new Date(updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return (
    <p
      role="status"
      className="flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-warning"
    >
      <TriangleAlert className="size-4 shrink-0" aria-hidden="true" />
      Prices may be delayed. Last updated at {time}.
    </p>
  );
}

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

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Markets</h1>
          <p className="mt-1 text-sm text-text-muted">Top 100 coins by market cap, refreshed every 2 minutes.</p>
        </div>
        <div className="relative sm:w-72">
          <label htmlFor="market-search" className="sr-only">
            Search coins
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          />
          <Input
            id="market-search"
            type="search"
            placeholder="Search by name or symbol"
            autoComplete="off"
            maxLength={50}
            value={searchInput}
            onChange={(event) => onSearchChange(event.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <MarketsContent query={query} search={search} page={page} setPage={setPage} />

      <footer className="text-center text-xs text-text-muted">
        Data provided by{' '}
        <a
          href="https://www.coingecko.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-text"
        >
          CoinGecko
        </a>
      </footer>
    </section>
  );
}
