import { env } from '../config/env.js';
import { MarketSnapshot } from '../models/market-snapshot-model.js';
import { AppError } from '../utils/app-error.js';
import { cached } from '../utils/cache.js';
import { coingecko } from './coingecko-client.js';

const MARKETS_KEY = 'markets:usd:top100';
const STALE_TTL = 30; // While CoinGecko is down, retry at most every 30 s instead of on every request.
const NOT_FOUND_TTL = 600; // Cache unknown ids too, so random ids cannot burn the API budget.
const SEARCH_TTL = 3600;
const chartTtl = (days) => (days === 1 ? 600 : 3600);
const SPARKLINE_POINTS = 40; // Enough detail for a 100×32px line; 168 hourly points were ~75% of the payload.

const upstreamError = () =>
  new AppError(502, 'Market data is temporarily unavailable, please try again shortly', 'UPSTREAM_ERROR');
const coinNotFound = () => new AppError(404, 'Coin not found', 'NOT_FOUND');

function shortDescription(html = '') {
  const text = html.replace(/<[^>]+>/g, '').trim();
  if (text.length <= 300) return text;
  const cut = text.slice(0, 300);
  const lastSentenceEnd = cut.lastIndexOf('. ');
  return lastSentenceEnd > 100 ? cut.slice(0, lastSentenceEnd + 1) : `${cut}…`;
}

// Evenly spaced samples that always keep the first and last price, so the 7d trend colour stays correct.
function downsample(values, size = SPARKLINE_POINTS) {
  if (values.length <= size) return values;
  const step = (values.length - 1) / (size - 1);
  return Array.from({ length: size }, (_, i) => values[Math.round(i * step)]);
}

const toCoin = (c) => ({
  id: c.id,
  symbol: c.symbol.toUpperCase(),
  name: c.name,
  image: c.image,
  currentPrice: c.current_price,
  marketCap: c.market_cap,
  marketCapRank: c.market_cap_rank,
  change24h: c.price_change_percentage_24h_in_currency ?? c.price_change_percentage_24h,
  change7d: c.price_change_percentage_7d_in_currency,
  sparkline7d: downsample(c.sparkline_in_7d?.price ?? []),
});

const toCoinDetail = (c) => {
  const m = c.market_data;
  return {
    id: c.id,
    symbol: c.symbol.toUpperCase(),
    name: c.name,
    image: c.image?.large,
    description: shortDescription(c.description?.en),
    currentPrice: m.current_price?.usd,
    marketCap: m.market_cap?.usd,
    marketCapRank: c.market_cap_rank,
    totalVolume: m.total_volume?.usd,
    high24h: m.high_24h?.usd,
    low24h: m.low_24h?.usd,
    ath: m.ath?.usd,
    athDate: m.ath_date?.usd,
    circulatingSupply: m.circulating_supply,
    maxSupply: m.max_supply,
    change24h: m.price_change_percentage_24h,
    change7d: m.price_change_percentage_7d,
    change30d: m.price_change_percentage_30d,
  };
};

// Returns null for a 404 so the "not found" answer can be cached like any other.
async function getOrNull(path, params) {
  try {
    const { data } = await coingecko.get(path, { params });
    return data;
  } catch (error) {
    if (error.status === 404) return null;
    console.warn(error.message);
    throw upstreamError();
  }
}

async function fetchMarkets() {
  try {
    const { data } = await coingecko.get('/coins/markets', {
      params: {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: 100,
        page: 1,
        sparkline: true,
        price_change_percentage: '24h,7d',
      },
    });
    const fetchedAt = new Date();
    try {
      await MarketSnapshot.updateOne({ key: MARKETS_KEY }, { data, fetchedAt }, { upsert: true });
    } catch (error) {
      console.error(`Could not save market snapshot: ${error.message}`);
    }
    return { coins: data.map(toCoin), stale: false, updatedAt: fetchedAt };
  } catch (error) {
    console.warn(`${error.message}; serving the last saved snapshot`);
    const snapshot = await MarketSnapshot.findOne({ key: MARKETS_KEY }).lean();
    if (!snapshot) throw upstreamError();
    return { coins: snapshot.data.map(toCoin), stale: true, updatedAt: snapshot.fetchedAt };
  }
}

/** Top 100 coins by market cap: { coins, stale, updatedAt } */
export function getTopMarkets() {
  return cached(MARKETS_KEY, (result) => (result.stale ? STALE_TTL : env.CACHE_TTL_MARKETS), fetchMarkets);
}

/**
 * Market data for specific coins (the watchlist), in the same shape as the top-100 list.
 * Most ids are in the cached top 100; only the rest cost one extra CoinGecko call, cached too.
 * If that extra call fails, those coins are left out and the result is marked stale.
 */
export async function getMarketsByIds(ids) {
  const top = await getTopMarkets();
  const byId = new Map(top.coins.map((coin) => [coin.id, coin]));
  const missing = ids.filter((id) => !byId.has(id));
  let { stale } = top;

  if (missing.length > 0) {
    try {
      const extra = await cached(`markets:ids:${[...missing].sort().join(',')}`, env.CACHE_TTL_MARKETS, async () => {
        const { data } = await coingecko.get('/coins/markets', {
          params: { vs_currency: 'usd', ids: missing.join(','), sparkline: true, price_change_percentage: '24h,7d' },
        });
        return data.map(toCoin);
      });
      extra.forEach((coin) => byId.set(coin.id, coin));
    } catch (error) {
      console.warn(`Watchlist coins outside the top 100 unavailable: ${error.message}`);
      stale = true;
    }
  }

  const coins = ids.map((id) => byId.get(id)).filter(Boolean);
  return { coins, stale, updatedAt: top.updatedAt };
}

/** True when CoinGecko knows this id. Top-100 ids are answered from cache. */
export async function coinExists(id) {
  const { coins } = await getTopMarkets();
  if (coins.some((coin) => coin.id === id)) return true;
  try {
    await getCoinDetail(id);
    return true;
  } catch (error) {
    if (error.code === 'NOT_FOUND') return false;
    throw error;
  }
}

export async function getCoinDetail(id) {
  const detail = await cached(
    `coin:${id}`,
    (value) => (value ? env.CACHE_TTL_COIN_DETAIL : NOT_FOUND_TTL),
    async () => {
      const data = await getOrNull(`/coins/${encodeURIComponent(id)}`, {
        localization: false,
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
        sparkline: false,
      });
      return data && toCoinDetail(data);
    },
  );
  if (!detail) throw coinNotFound();
  return detail;
}

/** Price history: { prices: [[timestampMs, price], ...] }. `days` is one of 1, 7, 30, 365. */
export async function getCoinChart(id, days) {
  const chart = await cached(
    `chart:${id}:${days}`,
    (value) => (value ? chartTtl(days) : NOT_FOUND_TTL),
    async () => {
      const data = await getOrNull(`/coins/${encodeURIComponent(id)}/market_chart`, { vs_currency: 'usd', days });
      return data && { prices: data.prices };
    },
  );
  if (!chart) throw coinNotFound();
  return chart;
}

/** Search any coin, including ones outside the top 100: { results } */
export function searchCoins(query) {
  const q = query.trim().toLowerCase();
  return cached(`search:${q}`, SEARCH_TTL, async () => {
    const data = await getOrNull('/search', { query: q });
    const results = (data?.coins ?? []).map((c) => ({
      id: c.id,
      symbol: c.symbol.toUpperCase(),
      name: c.name,
      thumb: c.thumb,
    }));
    return { results };
  });
}
