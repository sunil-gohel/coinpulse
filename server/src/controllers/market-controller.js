import { getCoinChart, getCoinDetail, getTopMarkets, searchCoins } from '../services/market-service.js';

const matches = (coin, term) =>
  coin.name.toLowerCase().includes(term) || coin.symbol.toLowerCase().includes(term);

// Search and pagination run on the cached top-100 list, so they never cost a CoinGecko call.
export async function listCoins(req, res) {
  const { page, perPage, search } = req.validated.query;
  const { coins, stale, updatedAt } = await getTopMarkets();

  const term = search?.toLowerCase();
  const filtered = term ? coins.filter((coin) => matches(coin, term)) : coins;
  const start = (page - 1) * perPage;

  res.json({
    success: true,
    data: { coins: filtered.slice(start, start + perPage), page, perPage, total: filtered.length, stale, updatedAt },
  });
}

export async function getCoin(req, res) {
  const coin = await getCoinDetail(req.validated.params.id);
  res.json({ success: true, data: coin });
}

export async function getChart(req, res) {
  const chart = await getCoinChart(req.validated.params.id, req.validated.query.days);
  res.json({ success: true, data: chart });
}

export async function search(req, res) {
  const results = await searchCoins(req.validated.query.q);
  res.json({ success: true, data: results });
}
