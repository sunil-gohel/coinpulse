import { WORKED_EXAMPLE } from './preview-data';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const signed = (value) => `${value >= 0 ? '+' : '−'}${usd.format(Math.abs(value))}`;

function Step({ number, title, children }) {
  return (
    <li className="flex gap-5 border-t border-border py-6">
      <span className="text-sm text-text-muted tabular-nums">0{number}</span>
      <div className="min-w-0">
        <h3 className="font-medium">{title}</h3>
        <p className="mt-1 text-sm text-text-muted tabular-nums">{children}</p>
      </div>
    </li>
  );
}

/**
 * D4, from Landing B: "P/L, with the math showing". One worked example (average cost method, the
 * same as the app), so a visitor can redo every number by hand. The figures are computed here from
 * WORKED_EXAMPLE, never typed in, so the text and the sums cannot drift apart.
 */
export function PnlMath() {
  const { buys, sell, priceNow } = WORKED_EXAMPLE;
  const bought = buys.reduce((sum, b) => sum + b.quantity, 0);
  const paid = buys.reduce((sum, b) => sum + b.quantity * b.price, 0);
  const avg = paid / bought;
  const realised = sell.quantity * (sell.price - avg);
  const left = bought - sell.quantity;
  const invested = left * avg;
  const valueNow = left * priceNow;
  const unrealised = valueNow - invested;

  return (
    <section aria-labelledby="math-title" className="mt-24 md:mt-32">
      <h2 id="math-title" className="text-2xl font-semibold md:text-3xl">
        P/L, with the math showing
      </h2>
      <p className="mt-3 max-w-xl text-text-muted">
        No black box. Here is one coin, start to finish, worked out the way CoinPulse does it. Round numbers, no fees.
      </p>

      <ol className="mt-10 grid gap-x-12 md:grid-cols-2">
        <Step number={1} title="You buy twice">
          {buys.map((b) => `${b.quantity} BTC at ${usd.format(b.price)}`).join(' + ')} = {usd.format(paid)} for {bought}{' '}
          BTC
        </Step>
        <Step number={2} title="Average buy price">
          {usd.format(paid)} ÷ {bought} BTC = {usd.format(avg)} per BTC
        </Step>
        <Step number={3} title="You sell some: realised P/L">
          {sell.quantity} BTC × ({usd.format(sell.price)} − {usd.format(avg)}) = {signed(realised)}. Your average buy
          price does not change.
        </Step>
        <Step number={4} title="What you still hold">
          {left} BTC × {usd.format(avg)} = {usd.format(invested)} invested
        </Step>
      </ol>

      <div className="mt-6 rounded-2xl bg-surface p-6 md:p-8">
        <p className="text-sm text-text-muted">Unrealised P/L at {usd.format(priceNow)} per BTC</p>
        <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xl font-semibold tabular-nums md:text-3xl">
          <span>{usd.format(valueNow)}</span>
          <span className="text-text-muted">−</span>
          <span>{usd.format(invested)}</span>
          <span className="text-text-muted">=</span>
          <span className={unrealised >= 0 ? 'text-profit' : 'text-loss'}>{signed(unrealised)}</span>
        </p>
        <p className="mt-2 text-sm text-text-muted">
          Value now − invested. Every number on your dashboard is built the same way.
        </p>
      </div>
    </section>
  );
}
