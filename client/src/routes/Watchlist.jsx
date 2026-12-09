import { Star, TriangleAlert } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { CardListSkeleton, TableSkeleton } from '@/components/shared/Skeletons';
import { CoinGeckoAttribution } from '@/features/market/CoinGeckoAttribution';
import { MarketsTable } from '@/features/market/MarketsTable';
import { StaleBanner } from '@/features/market/StaleBanner';
import { useWatchlist } from '@/features/watchlist/use-watchlist';
import { useMediaQuery } from '@/hooks/use-media-query';

const WATCHLIST_MAX = 50; // enforced by the API; shown here so the limit is never a surprise

function WatchlistContent({ query }) {
  const isTable = useMediaQuery('(min-width: 640px)');
  const { data, isPending, isError, error, refetch } = query;

  if (isPending) return isTable ? <TableSkeleton rows={6} columns={6} /> : <CardListSkeleton rows={5} />;
  if (isError && !data) {
    return (
      <EmptyState
        icon={TriangleAlert}
        message={error.message}
        action={{ label: 'Try again', onClick: () => refetch() }}
      />
    );
  }
  // USER_FLOWS Flow 9.3
  if (data.coinIds.length === 0) {
    return (
      <EmptyState
        icon={Star}
        message="No coins yet. Browse markets to add some."
        action={{ label: 'Go to markets', to: '/markets' }}
      />
    );
  }

  const missing = data.coinIds.length - data.coins.length;
  return (
    <div className="space-y-4">
      {data.stale && <StaleBanner updatedAt={data.updatedAt} />}
      <MarketsTable coins={data.coins} caption="Your watchlist" />
      {missing > 0 && (
        <p className="text-sm text-text-muted">
          {missing === 1 ? '1 coin' : `${missing} coins`} could not be loaded right now. Try again in a few minutes.
        </p>
      )}
    </div>
  );
}

// USER_FLOWS Flow 9: saved coins in the market table format; ☆ removes with Undo.
export default function Watchlist() {
  const query = useWatchlist();
  const count = query.data?.coinIds.length;

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Watchlist</h1>
        <p className="mt-1 text-sm text-text-muted">
          {count === undefined ? 'Coins you are keeping an eye on.' : `${count} of ${WATCHLIST_MAX} coins`}
        </p>
      </div>
      <WatchlistContent query={query} />
      <CoinGeckoAttribution />
    </section>
  );
}
