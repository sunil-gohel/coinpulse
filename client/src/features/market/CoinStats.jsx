import { StatCard } from '@/components/shared/StatCard';
import { formatCompactCurrency, formatCompactNumber, formatCurrency, formatQuantity } from '@/lib/format';

const fullDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' });
const formatDate = (iso) => (iso ? fullDate.format(new Date(iso)) : undefined);
const formatSupply = (value, symbol) => (value == null ? '—' : `${formatQuantity(Math.round(value))} ${symbol}`);
const formatCompactSupply = (value, symbol) => (value == null ? '—' : `${formatCompactNumber(value)} ${symbol}`);

// DESIGN.md §9 wants full numbers here, but "$1,928,683,099.00" cannot fit a 2-column card at 360px.
// Below 640px we show the compact form instead.
function Responsive({ full, compact }) {
  if (full === compact) return full;
  return (
    <>
      <span className="sm:hidden">{compact}</span>
      <span className="hidden sm:inline">{full}</span>
    </>
  );
}

// USER_FLOWS Flow 5.3. DESIGN.md §9: detail views show full numbers, not compact ones.
export function CoinStats({ coin }) {
  const stats = [
    {
      label: 'Market cap',
      value: <Responsive full={formatCurrency(coin.marketCap)} compact={formatCompactCurrency(coin.marketCap)} />,
    },
    {
      label: 'Volume (24h)',
      value: <Responsive full={formatCurrency(coin.totalVolume)} compact={formatCompactCurrency(coin.totalVolume)} />,
    },
    { label: '24h high', value: formatCurrency(coin.high24h) },
    { label: '24h low', value: formatCurrency(coin.low24h) },
    { label: 'All-time high', value: formatCurrency(coin.ath), hint: formatDate(coin.athDate) },
    {
      label: 'Circulating supply',
      value: (
        <Responsive
          full={formatSupply(coin.circulatingSupply, coin.symbol)}
          compact={formatCompactSupply(coin.circulatingSupply, coin.symbol)}
        />
      ),
      hint: coin.maxSupply ? `Max ${formatCompactSupply(coin.maxSupply, coin.symbol)}` : 'No max supply',
    },
  ];

  return (
    <section aria-labelledby="coin-stats-heading">
      <h2 id="coin-stats-heading" className="sr-only">
        Statistics
      </h2>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} valueClassName="text-base break-words md:text-xl" />
        ))}
      </div>
    </section>
  );
}
