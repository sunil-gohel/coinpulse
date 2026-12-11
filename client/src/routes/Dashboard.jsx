import { Link } from 'react-router';
import { TriangleAlert, Wallet } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { StatCardSkeleton, TableSkeleton } from '@/components/shared/Skeletons';
import { AllocationDonut } from '@/features/dashboard/AllocationDonut';
import { DashboardStats } from '@/features/dashboard/DashboardStats';
import { MoverCards } from '@/features/dashboard/MoverCards';
import { CoinGeckoAttribution } from '@/features/market/CoinGeckoAttribution';
import { StaleBanner } from '@/features/market/StaleBanner';
import { AddTransactionButton } from '@/features/portfolio/AddTransactionButton';
import { HoldingsTable } from '@/features/portfolio/HoldingsTable';
import { HowCalculated } from '@/features/portfolio/HowCalculated';
import { useTransactionDialog } from '@/features/portfolio/transaction-dialog-context';
import { useHoldings, usePortfolioSummary } from '@/features/portfolio/use-portfolio';

const TOP_HOLDINGS = 5;

function DashboardSkeleton() {
  return (
    <div role="status" aria-label="Loading dashboard" className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
      <TableSkeleton rows={TOP_HOLDINGS} columns={6} />
    </div>
  );
}

function DashboardContent({ summary, holdings }) {
  return (
    <div className="space-y-6">
      {summary.stale && <StaleBanner updatedAt={summary.updatedAt} />}
      <DashboardStats summary={summary} />
      <HowCalculated />

      <section aria-labelledby="top-holdings-title" className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 id="top-holdings-title" className="text-base font-semibold">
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

      {/* Two columns from lg: the donut, then the slot reserved for "Exposure by theme" (TASKS N1).
          Until N1 is built the gainer/loser cards sit there, so the row is never half empty. */}
      <div className="grid gap-6 lg:grid-cols-2">
        <AllocationDonut allocation={summary.allocation} />
        <MoverCards summary={summary} holdings={holdings} />
      </div>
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
