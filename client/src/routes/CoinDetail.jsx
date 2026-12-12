import { lazy, Suspense } from 'react';
import { ArrowLeft, SearchX, TriangleAlert } from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router';
import { EmptyState } from '@/components/shared/EmptyState';
import { ChartCardSkeleton, StatCardSkeleton } from '@/components/shared/Skeletons';
import { Skeleton } from '@/components/ui/skeleton';
import { CoinGeckoAttribution } from '@/features/market/CoinGeckoAttribution';
import { CoinHeader } from '@/features/market/CoinHeader';
import { CoinStats } from '@/features/market/CoinStats';
import { coinBackLink } from '@/features/market/coin-paths';
import { useCoin } from '@/features/market/use-coin';
import { YourPosition } from '@/features/portfolio/YourPosition';
import { useHoldings } from '@/features/portfolio/use-portfolio';
import { useAuth } from '@/hooks/use-auth';

// Recharts is the biggest dependency; the price and stats render first, the chart when it arrives.
const PriceChart = lazy(() => import('@/features/market/PriceChart').then((m) => ({ default: m.PriceChart })));

// 400 means the id is not even a valid CoinGecko id, so for the user it is "not found" too.
const isNotFound = (error) => error?.status === 404 || error?.status === 400;

function CoinDetailSkeleton() {
  return (
    <div role="status" aria-label="Loading coin" className="space-y-6">
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 rounded-full" />
        <Skeleton className="h-7 w-40" />
      </div>
      <Skeleton className="h-80 w-full rounded-xl" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export default function CoinDetail() {
  const { id } = useParams();
  const back = coinBackLink(useLocation().state);
  const { data: coin, isPending, isError, error, refetch } = useCoin(id);
  // D6: "Your position" sits above the chart, so wait for holdings too (they load in parallel).
  // Without this the card popped in later and pushed the chart down (CLS 0.105 when logged in).
  const { user } = useAuth();
  const holdings = useHoldings({ enabled: Boolean(user) });
  const isWaitingForPosition = Boolean(user) && holdings.isPending;

  let content;
  if (isPending || isWaitingForPosition) content = <CoinDetailSkeleton />;
  else if (isNotFound(error)) {
    content = (
      <EmptyState
        icon={SearchX}
        message={`We couldn't find a coin called '${id}'.`}
        action={{ label: `Back to ${back.label.toLowerCase()}`, to: back.to }}
      />
    );
  } else if (isError) {
    content = (
      <EmptyState
        icon={TriangleAlert}
        message={error.message}
        action={{ label: 'Try again', onClick: () => refetch() }}
      />
    );
  } else {
    content = (
      <div className="space-y-6">
        <CoinHeader coin={coin} />
        <YourPosition coinId={coin.id} />
        <Suspense fallback={<ChartCardSkeleton label="Loading price chart" chartClassName="h-60 w-full sm:h-80" />}>
          <PriceChart coin={coin} />
        </Suspense>
        <CoinStats coin={coin} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to={back.to}
        className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-sm text-text-muted hover:text-text"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {back.label}
      </Link>
      {content}
      <CoinGeckoAttribution />
    </div>
  );
}
