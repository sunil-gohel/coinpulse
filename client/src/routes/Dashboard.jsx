import { lazy, Suspense } from 'react';
import { Link } from 'react-router';
import { TriangleAlert, Wallet } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { ChartCardSkeleton, StatCardSkeleton, TableSkeleton } from '@/components/shared/Skeletons';
import { AllocationBreakdown } from '@/features/dashboard/AllocationBreakdown';
import { MoverCards } from '@/features/dashboard/MoverCards';
import { PnlCard } from '@/features/dashboard/PnlCard';
import { ValueHero } from '@/features/dashboard/ValueHero';
import { CoinGeckoAttribution } from '@/features/market/CoinGeckoAttribution';
import { StaleBanner } from '@/features/market/StaleBanner';
import { AddTransactionButton } from '@/features/portfolio/AddTransactionButton';
import { HoldingsTable } from '@/features/portfolio/HoldingsTable';
import { HowCalculated } from '@/features/portfolio/HowCalculated';
import { useTransactionDialog } from '@/features/portfolio/transaction-dialog-context';
import { useHoldings, usePortfolioSummary } from '@/features/portfolio/use-portfolio';

// Recharts is the biggest dependency; the totals render first, the chart when it arrives.
const ValueChart = lazy(() => import('@/features/dashboard/ValueChart').then((m) => ({ default: m.ValueChart })));

const TOP_HOLDINGS = 5;

function DashboardSkeleton() {
  return (
    <div role="status" aria-label="Loading dashboard" className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <StatCardSkeleton />
        </div>
        <div className="lg:col-span-5">
          <StatCardSkeleton />
        </div>
      </div>
      <TableSkeleton rows={TOP_HOLDINGS} columns={6} />
    </div>
  );
}

// D2 (Phase D): Dashboard B on desktop, a Dashboard A start on mobile. The DOM order is the mobile
// order (total value first, then P/L), and `lg:order-*` swaps the two cards on wide screens.
function DashboardContent({ summary, holdings }) {
  return (
    <div className="space-y-6 lg:space-y-8">
      {summary.stale && <StaleBanner updatedAt={summary.updatedAt} />}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:order-2 lg:col-span-5 [&>section]:h-full">
          <ValueHero summary={summary} holdingsCount={holdings.length} />
        </div>
        <div className="lg:order-1 lg:col-span-7">
          <PnlCard summary={summary} />
        </div>
      </div>
      <HowCalculated />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Suspense fallback={<ChartCardSkeleton label="Loading value chart" chartClassName="h-50 w-full sm:h-65" />}>
            <ValueChart />
          </Suspense>
        </div>
        {/* This column is also the slot reserved for "Exposure by theme" (TASKS N1). */}
        <div className="space-y-6 lg:col-span-4">
          <AllocationBreakdown allocation={summary.allocation} />
          <MoverCards summary={summary} holdings={holdings} />
        </div>
      </div>

      {/* Full width: the holdings table needs 7 columns, which do not fit in 8 of 12. */}
      <section aria-labelledby="top-holdings-title" className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 id="top-holdings-title" className="font-semibold">
            Top holdings
          </h2>
          <Link
            to="/portfolio"
            className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm text-text underline underline-offset-4 hover:text-text-muted"
          >
            View all
          </Link>
        </div>
        <HoldingsTable holdings={holdings.slice(0, TOP_HOLDINGS)} caption="Top holdings" />
      </section>
    </div>
  );
}

// USER_FLOWS Flow 8: numbers first, then top holdings, then allocation (research F4, A13).
export default function Dashboard() {
  const summaryQuery = usePortfolioSummary();
  const holdingsQuery = useHoldings();
  const { open } = useTransactionDialog();

  const summary = summaryQuery.data;
  const holdings = holdingsQuery.data?.holdings;
  const failed = [summaryQuery, holdingsQuery].find((q) => q.isError && !q.data);

  let content;
  if (failed) {
    content = (
      <EmptyState
        icon={TriangleAlert}
        message={failed.error.message}
        action={{ label: 'Try again', onClick: () => failed.refetch() }}
      />
    );
  } else if (!summary || !holdings) {
    content = <DashboardSkeleton />;
  } else if (holdings.length === 0) {
    content = (
      <EmptyState
        icon={Wallet}
        message="Your portfolio is empty. Add your first transaction."
        hint="No exchange login needed: you type your trades, we do the maths."
        action={{ label: 'Add transaction', onClick: () => open() }}
      />
    );
  } else {
    content = <DashboardContent summary={summary} holdings={holdings} />;
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="mt-1 text-sm text-text-muted">Your whole portfolio at a glance.</p>
        </div>
        {holdings?.length > 0 && <AddTransactionButton />}
      </div>
      {content}
      <CoinGeckoAttribution />
    </section>
  );
}
