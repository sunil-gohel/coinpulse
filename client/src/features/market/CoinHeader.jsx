import { ChangePill } from '@/components/shared/ChangePill';
import { formatCurrency } from '@/lib/format';
import { AddTransactionButton } from '@/features/portfolio/AddTransactionButton';
import { WatchlistStar } from '@/features/watchlist/WatchlistStar';

// USER_FLOWS Flow 5.1: logo, name, symbol, rank, price and 24h change.
export function CoinHeader({ coin }) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        {coin.image && <img src={coin.image} alt="" width={40} height={40} className="size-10 shrink-0 rounded-full" />}
        <div className="min-w-0">
          <h1 className="flex flex-wrap items-baseline gap-x-2 text-2xl font-semibold">
            <span className="truncate">{coin.name}</span>
            <span className="text-base font-normal text-text-muted uppercase">{coin.symbol}</span>
          </h1>
          {coin.marketCapRank && (
            <span className="mt-1 inline-block rounded-md bg-surface-2 px-2 py-0.5 text-xs text-text-muted tabular-nums">
              Rank #{coin.marketCapRank}
            </span>
          )}
          {/* USER_FLOWS Flow 5.4: ☆ Watchlist and + Add transaction (coin pre-filled). */}
          <div className="mt-3 flex flex-wrap gap-2">
            <WatchlistStar coin={coin} variant="button" />
            <AddTransactionButton coin={coin} />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
        <p className="text-3xl font-semibold tabular-nums">{formatCurrency(coin.currentPrice)}</p>
        <ChangePill value={coin.change24h} className="text-sm" />
      </div>
    </header>
  );
}
