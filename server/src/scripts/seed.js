// Demo account for reviewers (DATABASE_SCHEMA.md "Seed data"). Run: npm run seed
// Safe to re-run: resets the demo user's password and replaces all of its transactions.
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Transaction } from '../models/transaction-model.js';
import { User } from '../models/user-model.js';
import { getCoinChart, getMarketsByIds } from '../services/market-service.js';
import { buildHoldings, buildSummary, replayTransactions } from '../services/portfolio-math.js';

const DEMO_USER = { name: 'Demo User', email: 'demo@coinpulse.dev', password: 'Demo@1234' };
const BCRYPT_COST = 10; // same as auth-controller
const FEE_RATE = 0.001; // 0.1%, a typical exchange fee

/*
 * Prices are real daily closes from CoinGecko. Dates are picked by rule ("cheapest day 3–14 days
 * ago") rather than fixed, so the story still holds whenever the seed runs:
 * early buys, profit taken near a peak, and a recent dip buy. Usually that leaves some coins up and
 * some down, plus realised profit.
 */
const PLAN = [
  { coinId: 'bitcoin', type: 'buy', quantity: 0.06, window: [88, 84], pick: 'low', note: 'First buy' },
  { coinId: 'ethereum', type: 'buy', quantity: 1.2, window: [86, 82], pick: 'low', note: '' },
  { coinId: 'solana', type: 'buy', quantity: 15, window: [85, 80], pick: 'low', note: '' },
  { coinId: 'bitcoin', type: 'buy', quantity: 0.04, window: [80, 74], pick: 'low', note: 'Monthly DCA' },
  { coinId: 'solana', type: 'sell', quantity: 15, window: [79, 60], pick: 'high', note: 'Took profit' },
  { coinId: 'bitcoin', type: 'sell', quantity: 0.03, window: [72, 55], pick: 'high', note: 'Took some profit' },
  { coinId: 'ethereum', type: 'buy', quantity: 0.8, window: [50, 40], pick: 'low', note: 'Monthly DCA' },
  { coinId: 'bitcoin', type: 'buy', quantity: 0.02, window: [45, 35], pick: 'low', note: 'Monthly DCA' },
  { coinId: 'ethereum', type: 'buy', quantity: 0.5, window: [25, 15], pick: 'low', note: '' },
  { coinId: 'solana', type: 'buy', quantity: 20, window: [14, 3], pick: 'low', note: 'Bought the dip' },
  { coinId: 'bitcoin', type: 'buy', quantity: 0.03, window: [14, 3], pick: 'low', note: 'Bought the dip' },
];

const roundPrice = (price) => Number(price.toPrecision(6));

// Daily points from the 365-day chart; [from, to] are days ago, `pick` chooses the cheapest/priciest.
function pickDay(prices, [from, to], pick) {
  const days = prices.slice(prices.length - 1 - from, prices.length - to);
  const better = (a, b) => (pick === 'low' ? a[1] < b[1] : a[1] > b[1]);
  const [time, price] = days.reduce((best, day) => (better(day, best) ? day : best));
  return { date: new Date(time + 12 * 60 * 60 * 1000), price: roundPrice(price) }; // midday UTC, not midnight
}

async function buildTransactions(userId) {
  const coinIds = [...new Set(PLAN.map((step) => step.coinId))];
  const { coins } = await getMarketsByIds(coinIds);
  const coinById = new Map(coins.map((coin) => [coin.id, coin]));
  const charts = new Map();
  for (const id of coinIds) charts.set(id, (await getCoinChart(id, 365)).prices);

  return PLAN.map(({ coinId, type, quantity, window, pick, note }) => {
    const coin = coinById.get(coinId);
    if (!coin) throw new Error(`No market data for ${coinId}`);
    const { date, price } = pickDay(charts.get(coinId), window, pick);
    return {
      userId,
      coinId,
      symbol: coin.symbol.toUpperCase(),
      coinName: coin.name,
      image: coin.image,
      type,
      quantity,
      pricePerCoin: price,
      fee: Math.round(quantity * price * FEE_RATE * 100) / 100,
      date,
      note,
    };
  });
}

async function upsertDemoUser() {
  const passwordHash = await bcrypt.hash(DEMO_USER.password, BCRYPT_COST);
  return User.findOneAndUpdate(
    { email: DEMO_USER.email },
    { name: DEMO_USER.name, passwordHash, currency: 'usd' },
    { upsert: true, returnDocument: 'after', runValidators: true, setDefaultsOnInsert: true },
  );
}

async function printSummary(transactions) {
  const positions = replayTransactions(transactions);
  const { coins } = await getMarketsByIds(positions.map((p) => p.coinId));
  const holdings = buildHoldings(positions, new Map(coins.map((coin) => [coin.id, coin])));
  const summary = buildSummary(holdings, positions);
  for (const h of holdings)
    console.log(`  ${h.symbol.padEnd(4)} ${h.quantity} → P/L ${h.unrealisedPnL} (${h.pnlPercent}%)`);
  console.log(`  value ${summary.totalValue}, unrealised ${summary.unrealisedPnL}, realised ${summary.realisedPnL}`);
}

async function seed() {
  await connectDB();
  const user = await upsertDemoUser();
  const transactions = await buildTransactions(user._id);
  replayTransactions(transactions); // throws before writing if a sell would exceed the holding

  await Transaction.deleteMany({ userId: user._id });
  await Transaction.insertMany(transactions);
  console.log(`Demo user ${DEMO_USER.email} ready with ${transactions.length} transactions:`);
  await printSummary(transactions);
}

try {
  await seed();
} catch (error) {
  console.error('Seed failed:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
