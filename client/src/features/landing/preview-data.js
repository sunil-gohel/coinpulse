// Landing preview only: round sample numbers, labelled as a sample on the page. The landing is
// public, so it never calls the API (and never CoinGecko) just to draw a picture.
export const SAMPLE_HOLDINGS = [
  { symbol: 'BTC', name: 'Bitcoin', quantity: 0.1, price: 64000 },
  { symbol: 'ETH', name: 'Ethereum', quantity: 1.5, price: 2400 },
  { symbol: 'SOL', name: 'Solana', quantity: 20, price: 120 },
].map((h) => ({ ...h, value: h.quantity * h.price }));

export const SAMPLE_TOTAL = SAMPLE_HOLDINGS.reduce((sum, h) => sum + h.value, 0);

/** A smooth, deterministic upward line for the preview chart (illustrative, not real prices). */
export const SAMPLE_TREND = Array.from({ length: 48 }, (_, i) => {
  const wave = Math.sin(i / 3) * 2 + Math.sin(i / 7 + 1) * 3;
  return 100 + wave + i * 0.35;
});

// "P/L, with the math showing": one coin, round numbers, no fees. Checked against the server's
// replayTransactions (average cost method): avg 50,000, realised +5,000, cost of what is left 37,500.
export const WORKED_EXAMPLE = {
  buys: [
    { quantity: 0.5, price: 40000 },
    { quantity: 0.5, price: 60000 },
  ],
  sell: { quantity: 0.25, price: 70000 },
  priceNow: 64000,
};
