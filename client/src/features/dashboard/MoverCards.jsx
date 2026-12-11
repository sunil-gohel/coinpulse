import { TrendingDown, TrendingUp } from "lucide-react";
import { CoinCell } from "@/components/shared/CoinCell";
import { PnlValue } from "@/components/shared/PnlValue";
import { CoinLink } from "@/features/market/CoinLink";

function MoverCard({ label, icon: Icon, mover, holdings }) {
  const holding = mover && holdings.find((h) => h.coinId === mover.coinId);
  return (
    <div className="rounded-xl bg-surface p-4">
      <p className="flex items-center gap-2 text-xs text-text-muted">
        <Icon className="size-4" aria-hidden="true" />
        {label}
      </p>
      {holding ? (
        <CoinLink
          coin={{
            id: holding.coinId,
            name: holding.name,
            symbol: holding.symbol,
          }}
          className="mt-2 flex items-center justify-between gap-3 rounded"
        >
          <span className="min-w-0">
            <CoinCell
              image={holding.image}
              name={holding.name}
              symbol={holding.symbol}
            />
          </span>
          <PnlValue
            value={holding.unrealisedPnL}
            percent={holding.pnlPercent}
            className="text-sm"
          />
        </CoinLink>
      ) : (
        // The server sends null when nothing is up (or down): say so instead of an empty card.
        <p className="mt-2 text-sm text-text-muted">
          {label === "Top gainer"
            ? "No coin is in profit."
            : "No coin is at a loss."}
        </p>
      )}
    </div>
  );
}

/** USER_FLOWS Flow 8.5: kept small, A17 (gainer/loser is useful) is still unvalidated. */
export function MoverCards({ summary, holdings }) {
  return (
    <div className="grid gap-3">
      <MoverCard
        label="Top gainer"
        icon={TrendingUp}
        mover={summary.topGainer}
        holdings={holdings}
      />
      <MoverCard
        label="Top loser"
        icon={TrendingDown}
        mover={summary.topLoser}
        holdings={holdings}
      />
    </div>
  );
}
