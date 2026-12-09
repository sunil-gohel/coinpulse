import { describe, expect, it } from 'vitest';
import {
  InsufficientQuantityError,
  buildHoldings,
  buildSummary,
  replayTransactions,
} from '../src/services/portfolio-math.js';

const tx = (coinId, symbol, type, quantity, pricePerCoin, date, fee = 0) => ({
  coinId,
  symbol,
  coinName: symbol,
  type,
  quantity,
  pricePerCoin,
  fee,
  date: new Date(date),
});

/*
 * Hand-calculated example (ACCEPTANCE_CRITERIA F6). Every number below was worked out on paper.
 *
 * BTC
 *   Oct 1  buy  0.5 @ 40,000 + fee 10  → cost 20,010            qty 0.5  avg 40,020
 *   Oct 5  buy  0.5 @ 50,000 + fee 10  → cost 25,010, total 45,020  qty 1.0  avg 45,020
 *   Oct 10 sell 0.4 @ 60,000 − fee 12  → proceeds 23,988, cost of coins sold 0.4 × 45,020 = 18,008
 *                                        realised = 23,988 − 18,008 = 5,980          qty 0.6  avg 45,020
 *   Now price 55,000 (+10% in 24h): cost basis 0.6 × 45,020 = 27,012, value 33,000,
 *   unrealised 5,988, P/L 5,988 / 27,012 = 22.17%
 *
 * ETH (closed position)
 *   Oct 2  buy  2 @ 2,000 → avg 2,000;  Oct 12 sell 2 @ 1,500 → realised (1,500 − 2,000) × 2 = −1,000, qty 0
 *
 * SOL
 *   Oct 3  buy 10 @ 100 → cost 1,000. Now 80 (−20% in 24h): value 800, unrealised −200, −20%
 *
 * Portfolio
 *   total value 33,000 + 800 = 33,800      total cost 27,012 + 1,000 = 28,012
 *   unrealised 5,788 → 5,788 / 28,012 = 20.66%       realised 5,980 − 1,000 = 4,980
 *   24h: BTC 0.6 × (55,000 − 50,000) = +3,000; SOL 10 × (80 − 100) = −200 → +2,800
 *        value 24h ago 33,800 − 2,800 = 31,000 → 2,800 / 31,000 = 9.03%
 *   allocation: BTC 33,000 / 33,800 = 97.6%, SOL 800 / 33,800 = 2.4%
 */
const HISTORY = [
  tx('bitcoin', 'BTC', 'sell', 0.4, 60_000, '2026-10-10', 12), // out of order on purpose
  tx('bitcoin', 'BTC', 'buy', 0.5, 40_000, '2026-10-01', 10),
  tx('bitcoin', 'BTC', 'buy', 0.5, 50_000, '2026-10-05', 10),
  tx('ethereum', 'ETH', 'buy', 2, 2_000, '2026-10-02'),
  tx('ethereum', 'ETH', 'sell', 2, 1_500, '2026-10-12'),
  tx('solana', 'SOL', 'buy', 10, 100, '2026-10-03'),
];
const MARKETS = new Map([
  ['bitcoin', { currentPrice: 55_000, change24h: 10 }],
  ['ethereum', { currentPrice: 1_800, change24h: 1 }],
  ['solana', { currentPrice: 80, change24h: -20 }],
]);

describe('hand-calculated portfolio example', () => {
  const positions = replayTransactions(HISTORY);
  const holdings = buildHoldings(positions, MARKETS);
  const summary = buildSummary(holdings, positions);
  const btc = holdings.find((h) => h.coinId === 'bitcoin');
  const sol = holdings.find((h) => h.coinId === 'solana');

  it('computes BTC quantity, average price, cost basis, value and P/L', () => {
    expect(btc.quantity).toBeCloseTo(0.6, 10);
    expect(btc.avgBuyPrice).toBeCloseTo(45_020, 6);
    expect(btc.costBasis).toBe(27_012);
    expect(btc.currentValue).toBe(33_000);
    expect(btc.unrealisedPnL).toBe(5_988);
    expect(btc.pnlPercent).toBe(22.17);
  });

  it('computes a losing position', () => {
    expect(sol).toMatchObject({ quantity: 10, avgBuyPrice: 100, costBasis: 1_000, currentValue: 800 });
    expect(sol.unrealisedPnL).toBe(-200);
    expect(sol.pnlPercent).toBe(-20);
  });

  it('hides coins with zero quantity but keeps their realised P/L', () => {
    expect(holdings.map((h) => h.coinId)).toEqual(['bitcoin', 'solana']); // sorted by value
    expect(positions.find((p) => p.coinId === 'ethereum').realisedPnL).toBeCloseTo(-1_000, 6);
  });

  it('computes the portfolio summary', () => {
    expect(summary).toMatchObject({
      totalValue: 33_800,
      totalCost: 28_012,
      unrealisedPnL: 5_788,
      unrealisedPnLPercent: 20.66,
      realisedPnL: 4_980,
      change24hValue: 2_800,
      change24hPercent: 9.03,
      topGainer: { coinId: 'bitcoin', pnlPercent: 22.17 },
      topLoser: { coinId: 'solana', pnlPercent: -20 },
    });
  });

  it('splits allocation into percentages that add up to 100', () => {
    expect(summary.allocation).toEqual([
      { coinId: 'bitcoin', symbol: 'BTC', value: 33_000, percent: 97.6 },
      { coinId: 'solana', symbol: 'SOL', value: 800, percent: 2.4 },
    ]);
  });
});

describe('quantity checks', () => {
  it('rejects selling more than is held, saying how much is held', () => {
    const history = [
      tx('bitcoin', 'BTC', 'buy', 0.6, 50_000, '2026-10-01'),
      tx('bitcoin', 'BTC', 'sell', 1, 60_000, '2026-10-02'),
    ];
    expect(() => replayTransactions(history)).toThrow(InsufficientQuantityError);
    expect(() => replayTransactions(history)).toThrow('You only hold 0.6 BTC');
  });

  it('checks each sell at its own date, not against the final balance', () => {
    const backdatedSell = [
      tx('bitcoin', 'BTC', 'buy', 1, 50_000, '2026-10-10'),
      tx('bitcoin', 'BTC', 'sell', 1, 60_000, '2026-10-01'),
    ];
    expect(() => replayTransactions(backdatedSell)).toThrow('You only hold 0 BTC');
  });

  it('treats floating-point leftovers as zero (0.1 + 0.2 − 0.3)', () => {
    const history = [
      tx('bitcoin', 'BTC', 'buy', 0.1, 1, '2026-10-01'),
      tx('bitcoin', 'BTC', 'buy', 0.2, 1, '2026-10-02'),
      tx('bitcoin', 'BTC', 'sell', 0.3, 1, '2026-10-03'),
    ];
    const positions = replayTransactions(history);
    expect(positions[0].quantity).toBe(0);
    expect(buildHoldings(positions, new Map())).toEqual([]);
  });

  it('orders same-day transactions by when they were entered', () => {
    const buy = { ...tx('bitcoin', 'BTC', 'buy', 1, 100, '2026-10-01'), createdAt: new Date('2026-10-01T10:00Z') };
    const sell = { ...tx('bitcoin', 'BTC', 'sell', 1, 120, '2026-10-01'), createdAt: new Date('2026-10-01T11:00Z') };
    expect(() => replayTransactions([sell, buy])).not.toThrow();
  });
});

describe('edge cases', () => {
  it('gives no P/L % for a free (price 0) coin instead of dividing by zero', () => {
    const positions = replayTransactions([tx('airdrop', 'AIR', 'buy', 100, 0, '2026-10-01')]);
    const [holding] = buildHoldings(positions, new Map([['airdrop', { currentPrice: 2, change24h: 0 }]]));
    expect(holding).toMatchObject({ costBasis: 0, currentValue: 200, unrealisedPnL: 200, pnlPercent: null });
  });

  it('leaves value and P/L empty when a price is missing, and keeps it out of the totals', () => {
    const positions = replayTransactions([tx('rare-coin', 'RARE', 'buy', 5, 10, '2026-10-01')]);
    const holdings = buildHoldings(positions, new Map());
    expect(holdings[0]).toMatchObject({ costBasis: 50, currentValue: null, unrealisedPnL: null, pnlPercent: null });
    expect(buildSummary(holdings, positions)).toMatchObject({ totalValue: 0, totalCost: 0, allocation: [] });
  });

  it('groups everything after the 6 largest holdings into "Others"', () => {
    const ids = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const history = ids.map((id) => tx(id, id.toUpperCase(), 'buy', 1, 1, '2026-10-01'));
    const markets = new Map(ids.map((id, i) => [id, { currentPrice: 80 - i * 10, change24h: 0 }])); // 80, 70, … 10
    const positions = replayTransactions(history);
    const { allocation } = buildSummary(buildHoldings(positions, markets), positions);
    expect(allocation.map((s) => s.symbol)).toEqual(['A', 'B', 'C', 'D', 'E', 'F', 'Others']);
    expect(allocation.at(-1).value).toBe(30); // 20 + 10
    // In tenths of a percent: 222.2, 194.4, 166.7, 138.9, 111.1, 83.3, 83.3 → floors add up to 997.
    // The 3 spare tenths go to the biggest remainders (.89, .67, .44): 138.9, 166.7 and 194.4 round up.
    expect(allocation.map((s) => s.percent)).toEqual([22.2, 19.5, 16.7, 13.9, 11.1, 8.3, 8.3]);
    const total = allocation.reduce((sum, s) => sum + s.percent, 0);
    expect(total).toBeCloseTo(100, 10);
  });

  it('has no top gainer or loser when nothing is up or down', () => {
    const positions = replayTransactions([tx('bitcoin', 'BTC', 'buy', 1, 100, '2026-10-01')]);
    const summary = buildSummary(buildHoldings(positions, new Map([['bitcoin', { currentPrice: 100 }]])), positions);
    expect(summary.topGainer).toBeNull();
    expect(summary.topLoser).toBeNull();
  });

  it('returns zeros for an empty portfolio', () => {
    expect(buildSummary([], [])).toMatchObject({
      totalValue: 0,
      unrealisedPnLPercent: null,
      allocation: [],
      topGainer: null,
    });
  });
});

/*
 * 24 h change only counts coins held for the whole 24 h (found in the competitor audit: a coin bought
 * a minute ago showed a 24 h gain). Now = Dec 9 12:00, so the window starts Dec 8 12:00.
 * BTC price 55,000, +10% in 24 h → 50,000 yesterday. SOL price 80, −20% → 100 yesterday.
 */
describe('24h change', () => {
  const NOW = new Date('2026-12-09T12:00:00Z');
  const markets = new Map([
    ['bitcoin', { currentPrice: 55_000, change24h: 10 }],
    ['solana', { currentPrice: 80, change24h: -20 }],
  ]);
  const summarise = (history) => {
    const positions = replayTransactions(history, NOW);
    return buildSummary(buildHoldings(positions, markets), positions);
  };

  it('is zero for coins bought today', () => {
    const summary = summarise([tx('solana', 'SOL', 'buy', 10, 79, '2026-12-09T11:59:00Z')]);
    expect(summary).toMatchObject({ change24hValue: 0, change24hPercent: null });
  });

  it('counts only the quantity held since yesterday', () => {
    // BTC: 1 held since Dec 1, 0.5 more bought this morning → 1 × (55,000 − 50,000) = +5,000
    // SOL: all bought this morning → 0.   Base: 1 × 50,000 → 5,000 / 50,000 = 10%
    const summary = summarise([
      tx('bitcoin', 'BTC', 'buy', 1, 40_000, '2026-12-01'),
      tx('bitcoin', 'BTC', 'buy', 0.5, 54_000, '2026-12-09T09:00:00Z'),
      tx('solana', 'SOL', 'buy', 10, 90, '2026-12-09T09:00:00Z'),
    ]);
    expect(summary).toMatchObject({ change24hValue: 5_000, change24hPercent: 10 });
  });

  it('uses the smallest holding in the window when coins were sold and bought back', () => {
    // 1 BTC → sell 0.6 at 10:00 (0.4 left) → buy 0.6 at 11:00 (1 again). Only 0.4 was held all day:
    // 0.4 × 5,000 = +2,000
    const summary = summarise([
      tx('bitcoin', 'BTC', 'buy', 1, 40_000, '2026-12-01'),
      tx('bitcoin', 'BTC', 'sell', 0.6, 52_000, '2026-12-09T10:00:00Z'),
      tx('bitcoin', 'BTC', 'buy', 0.6, 53_000, '2026-12-09T11:00:00Z'),
    ]);
    expect(summary).toMatchObject({ change24hValue: 2_000, change24hPercent: 10 });
  });
});
