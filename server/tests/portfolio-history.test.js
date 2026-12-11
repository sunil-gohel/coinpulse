import { describe, expect, it } from 'vitest';
import { buildTimeline, buildValueHistory, priceAt, rangeStart } from '../src/services/portfolio-history.js';

const day = (n) => Date.UTC(2026, 0, n); // Jan n, 2026, 00:00 UTC
const tx = (coinId, type, quantity, pricePerCoin, date) => ({
  coinId,
  symbol: coinId.toUpperCase(),
  coinName: coinId,
  type,
  quantity,
  pricePerCoin,
  fee: 0,
  date: new Date(date),
});

/*
 * Hand-calculated example (worked out on paper):
 *   Jan 1 buy 1 BTC @ 100 · Jan 3 buy 10 ETH @ 10 · Jan 5 sell 0.5 BTC @ 150
 *   BTC prices 100, 110, 120, 130, 150 (Jan 1–5), live price 160 now · ETH 10, 12, 11, 9 (Jan 3–6)
 *
 *   Jan 1  1 BTC × 100                         = 100   invested 100
 *   Jan 2  1 BTC × 110                         = 110   invested 100
 *   Jan 3  1 × 120 + 10 ETH × 10               = 220   invested 200
 *   Jan 4  1 × 130 + 10 × 12                   = 250   invested 200
 *   Jan 5  0.5 × 150 + 10 × 11                 = 185   invested 0.5 × 100 + 100 = 150
 *   Jan 6  0.5 × 160 (live) + 10 × 9           = 170   invested 150
 */
const TRANSACTIONS = [
  tx('btc', 'buy', 1, 100, day(1)),
  tx('eth', 'buy', 10, 10, day(3)),
  tx('btc', 'sell', 0.5, 150, day(5)),
];
const PRICES = new Map([
  ['btc', [[day(1), 100], [day(2), 110], [day(3), 120], [day(4), 130], [day(5), 150]]],
  ['eth', [[day(3), 10], [day(4), 12], [day(5), 11], [day(6), 9]]],
]);
const TIMELINE = [1, 2, 3, 4, 5, 6].map(day);

describe('buildValueHistory', () => {
  it('matches the hand-calculated example', () => {
    const points = buildValueHistory(TRANSACTIONS, PRICES, TIMELINE, new Map([['btc', 160]]));
    expect(points.map((p) => p.value)).toEqual([100, 110, 220, 250, 185, 170]);
    expect(points.map((p) => p.invested)).toEqual([100, 100, 200, 200, 150, 150]);
    expect(points.some((p) => p.partial)).toBe(false);
  });

  it('marks a point partial instead of counting a coin without a price as zero', () => {
    const onlyBtc = new Map([['btc', PRICES.get('btc')]]);
    const [jan4] = buildValueHistory(TRANSACTIONS, onlyBtc, [day(4)]);
    expect(jan4).toEqual({ t: day(4), value: 130, invested: 200, partial: true });
  });
});

describe('priceAt', () => {
  const series = PRICES.get('btc');
  it('returns the last price at or before t', () => {
    expect(priceAt(series, day(3))).toBe(120);
    expect(priceAt(series, day(3) + 1000)).toBe(120);
    expect(priceAt(series, day(9))).toBe(150);
  });
  it('returns null before the series starts or without a series', () => {
    expect(priceAt(series, day(1) - 1)).toBeNull();
    expect(priceAt(undefined, day(2))).toBeNull();
  });
  it('uses the first price when t is just before the series starts (within the grace window)', () => {
    expect(priceAt(series, day(1) - 60_000, 3_600_000)).toBe(100);
    expect(priceAt(series, day(1) - 7_200_000, 3_600_000)).toBeNull();
  });
});

describe('timeline helpers', () => {
  it('spaces points evenly and includes both ends', () => {
    expect(buildTimeline(0, 100, 5)).toEqual([0, 25, 50, 75, 100]);
  });
  it('starts at the first trade when it is newer than the range', () => {
    expect(rangeStart(TRANSACTIONS, 'all', day(6))).toBe(day(1));
    expect(rangeStart(TRANSACTIONS, '1w', day(20))).toBe(day(13));
  });
});
