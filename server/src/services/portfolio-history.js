// Pure maths for the portfolio value chart (D2). No database or network, so it is unit tested.
import { replayTransactions, sortChronologically } from './portfolio-math.js';

const DAY_MS = 24 * 60 * 60 * 1000;
const money = (value) => Math.round(value * 100) / 100;
// CoinGecko's "last 7 days" series can start a few minutes after our "now − 7 days", so a point
// that early still uses the first price instead of being marked partial.
const SERIES_START_GRACE_MS = 6 * 60 * 60 * 1000;

/**
 * 1W / 1M use CoinGecko's hourly 7- and 30-day charts; ALL uses the daily 365-day chart, so
 * history goes back at most one year (the free Demo plan's limit). `points` keeps the payload small.
 */
export const HISTORY_RANGES = {
  '1w': { chartDays: 7, spanDays: 7, points: 84 },
  '1m': { chartDays: 30, spanDays: 30, points: 90 },
  all: { chartDays: 365, spanDays: 365, points: 120 },
};

/** Evenly spaced timestamps from `start` to `end` (both included). */
export function buildTimeline(start, end, points) {
  if (end <= start) return [end];
  const step = (end - start) / (points - 1);
  return Array.from({ length: points }, (_, i) => Math.round(start + i * step));
}

/**
 * The last known price at or before `t` (binary search over [[timestampMs, price], ...]).
 * Before the series starts: the first price if within `graceMs`, otherwise null.
 */
export function priceAt(series, t, graceMs = 0) {
  if (!series?.length) return null;
  if (t < series[0][0]) return t >= series[0][0] - graceMs ? series[0][1] : null;
  let lo = 0;
  let hi = series.length - 1;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (series[mid][0] <= t) lo = mid;
    else hi = mid - 1;
  }
  return series[lo][1];
}

/** First timestamp of the chart: the range start, or the first trade if that is later. */
export function rangeStart(transactions, range, now) {
  const first = Math.min(...transactions.map((tx) => new Date(tx.date).getTime()));
  return Math.max(now - HISTORY_RANGES[range].spanDays * DAY_MS, first);
}

/**
 * Portfolio value and invested amount at each timestamp: replay the trades made up to `t`
 * (average cost method, same as the summary), then price each open position at `t`.
 * `priceSeries`: Map coinId → [[timestampMs, price], ...] (oldest first).
 * `latestPrices`: Map coinId → current price, used for the last point so the chart ends on the
 * same total value as the dashboard. A coin with no price at `t` is left out of that point's value
 * (never counted as zero) and the point gets `partial: true`.
 */
export function buildValueHistory(transactions, priceSeries, timeline, latestPrices = new Map()) {
  const sorted = sortChronologically(transactions);
  let included = 0;

  return timeline.map((t, index) => {
    while (included < sorted.length && new Date(sorted[included].date).getTime() <= t) included += 1;
    const isLast = index === timeline.length - 1;
    let value = 0;
    let invested = 0;
    let partial = false;

    for (const p of replayTransactions(sorted.slice(0, included), new Date(t))) {
      if (p.quantity <= 0) continue;
      invested += p.costBasis;
      const latest = isLast ? latestPrices.get(p.coinId) : undefined;
      const price = latest ?? priceAt(priceSeries.get(p.coinId), t, SERIES_START_GRACE_MS);
      if (price == null) partial = true;
      else value += p.quantity * price;
    }

    return { t, value: money(value), invested: money(invested), ...(partial && { partial: true }) };
  });
}
