import { useSearchParams } from 'react-router';
import { ReceiptText, TriangleAlert, Wallet } from 'lucide-react';
import { DensityToggle } from '@/components/shared/DensityToggle';
import { EmptyState } from '@/components/shared/EmptyState';
import { Pagination } from '@/components/shared/Pagination';
import { SegmentedControl } from '@/components/shared/SegmentedControl';
import { CardListSkeleton, TableSkeleton } from '@/components/shared/Skeletons';
import { CoinGeckoAttribution } from '@/features/market/CoinGeckoAttribution';
import { StaleBanner } from '@/features/market/StaleBanner';
import { AddTransactionButton } from '@/features/portfolio/AddTransactionButton';
import { HoldingsTable } from '@/features/portfolio/HoldingsTable';
import { HowCalculated } from '@/features/portfolio/HowCalculated';
import { TransactionsTable } from '@/features/portfolio/TransactionsTable';
import { useTransactionDialog } from '@/features/portfolio/transaction-dialog-context';
import { useHoldings, useTransactions } from '@/features/portfolio/use-portfolio';
import { useMediaQuery } from '@/hooks/use-media-query';
import { cn } from '@/lib/utils';

const TABS = [
  { value: 'holdings', label: 'Holdings' },
  { value: 'transactions', label: 'Transactions' },
];
const toPage = (value) => Math.max(1, Number.parseInt(value, 10) || 1);

function Loading() {
  const isTable = useMediaQuery('(min-width: 640px)');
  return isTable ? <TableSkeleton rows={5} columns={6} /> : <CardListSkeleton rows={4} />;
}

function ErrorState({ query }) {
  return (
    <EmptyState
      icon={TriangleAlert}
      message={query.error.message}
      action={{ label: 'Try again', onClick: () => query.refetch() }}
    />
  );
}

function HoldingsTab({ onAdd }) {
  const query = useHoldings();
  if (query.isPending) return <Loading />;
  if (query.isError && !query.data) return <ErrorState query={query} />;
  if (query.data.holdings.length === 0) {
    return (
      <EmptyState
        icon={Wallet}
        message="Your portfolio is empty. Add your first transaction."
        action={{ label: 'Add transaction', onClick: onAdd }}
      />
    );
  }
  return (
    <div className="space-y-4">
      {query.data.stale && <StaleBanner updatedAt={query.data.updatedAt} />}
      <HoldingsTable holdings={query.data.holdings} />
      <HowCalculated />
    </div>
  );
}

function TransactionsTab({ page, coinId, onPageChange, onCoinChange, onAdd }) {
  const query = useTransactions({ page, coinId });
  const coins = useHoldings().data?.holdings ?? [];
  if (query.isPending) return <Loading />;
  if (query.isError && !query.data) return <ErrorState query={query} />;

  const { transactions, total, limit } = query.data;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        {(coins.length > 1 || coinId) && (
          <label className="flex items-center gap-3 text-sm text-text-muted">
            Coin
            <select
              value={coinId ?? ''}
              onChange={(event) => onCoinChange(event.target.value || null)}
              className="h-11 rounded-lg border border-border bg-surface-2 px-3 text-text"
            >
              <option value="">All coins</option>
              {coins.map((h) => (
                <option key={h.coinId} value={h.coinId}>
                  {h.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {transactions.length > 0 && <DensityToggle className="ml-auto" />}
      </div>
      {transactions.length === 0 ? (
        <EmptyState
          icon={ReceiptText}
          message="No transactions yet."
          action={{ label: 'Add transaction', onClick: onAdd }}
        />
      ) : (
        <div
          aria-busy={query.isPlaceholderData}
          className={cn('transition-opacity', query.isPlaceholderData && 'opacity-60')}
        >
          <TransactionsTable transactions={transactions} />
        </div>
      )}
      <Pagination
        page={page}
        totalPages={Math.ceil(total / limit)}
        onPageChange={onPageChange}
        label="Transaction pages"
      />
    </div>
  );
}

// USER_FLOWS Flow 7: Holdings (default) and Transactions tabs; tab, page and coin filter live in the URL.
export default function Portfolio() {
  const [params, setParams] = useSearchParams();
  const { open } = useTransactionDialog();
  const tab = params.get('tab') === 'transactions' ? 'transactions' : 'holdings';

  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
    setParams(next);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Portfolio</h1>
          <p className="mt-1 text-sm text-text-muted">What you hold, what you paid and every trade you logged.</p>
        </div>
        <AddTransactionButton />
      </div>
      <SegmentedControl
        label="Portfolio view"
        value={tab}
        onChange={(next) => update({ tab: next === 'transactions' ? next : null, page: null, coin: null })}
        options={TABS}
        className="max-w-xs bg-surface"
      />
      {tab === 'holdings' ? (
        <HoldingsTab onAdd={() => open()} />
      ) : (
        <TransactionsTab
          page={toPage(params.get('page'))}
          coinId={params.get('coin')}
          onPageChange={(page) => update({ page: page > 1 ? String(page) : null })}
          onCoinChange={(coin) => update({ coin, page: null })}
          onAdd={() => open()}
        />
      )}
      <CoinGeckoAttribution />
    </section>
  );
}
