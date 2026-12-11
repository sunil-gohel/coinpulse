// D0 design lab only. A frozen snapshot of the seeded demo account (live API, Dec 10, 2026),
// so variants can be compared side by side without a login or network. Not used by real pages.
export const SNAPSHOT_LABEL = 'Sample data: demo account snapshot, Dec 10, 2026. Not live.';

export const HOLDINGS = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', color: '#F7931A', quantity: 0.12, avgBuy: 69010.44, invested: 8281.25, price: 47593.0, change24h: -6.35 },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', color: '#8A92B2', quantity: 2.5, avgBuy: 2194.49, invested: 5486.24, price: 1469.66, change24h: -2.35 },
  { id: 'solana', name: 'Solana', symbol: 'SOL', color: '#14F195', quantity: 20, avgBuy: 56.63, invested: 1132.62, price: 59.38, change24h: -4.46 },
].map((h) => {
  const value = h.quantity * h.price;
  const pnl = value - h.invested;
  return { ...h, value, pnl, pnlPercent: (pnl / h.invested) * 100 };
});

const totalValue = HOLDINGS.reduce((sum, h) => sum + h.value, 0);
const invested = HOLDINGS.reduce((sum, h) => sum + h.invested, 0);

export const SUMMARY = {
  totalValue,
  invested,
  pnl: totalValue - invested,
  pnlPercent: ((totalValue - invested) / invested) * 100,
  realised: 629.94,
  change24h: -547.65,
  change24hPercent: -4.92,
};

export const ALLOCATION = HOLDINGS.map((h) => ({ ...h, share: (h.value / totalValue) * 100 }));

// Notes and order follow the seed plan (server/src/scripts/seed.js); dates are relative to the snapshot.
export const RECENT_TRANSACTIONS = [
  { id: 't1', type: 'buy', symbol: 'BTC', quantity: 0.03, when: '6 days ago', note: 'Bought the dip' },
  { id: 't2', type: 'buy', symbol: 'SOL', quantity: 20, when: '8 days ago', note: 'Bought the dip' },
  { id: 't3', type: 'buy', symbol: 'ETH', quantity: 0.5, when: '19 days ago', note: '' },
  { id: 't4', type: 'buy', symbol: 'BTC', quantity: 0.02, when: '41 days ago', note: 'Monthly DCA' },
  { id: 't5', type: 'sell', symbol: 'BTC', quantity: 0.03, when: '63 days ago', note: 'Took some profit' },
];

/** Illustrative 7-day shape (not real prices): a smooth, deterministic line ending in the 24h direction. */
export function sampleTrend(seed, direction, points = 32) {
  return Array.from({ length: points }, (_, i) => {
    const wave = Math.sin(i / 3 + seed) * 2 + Math.sin(i / 7 + seed * 2) * 3;
    return 100 + wave + (direction < 0 ? -i * 0.25 : i * 0.25);
  });
}
