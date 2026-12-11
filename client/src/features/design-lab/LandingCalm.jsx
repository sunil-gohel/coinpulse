import { Logo } from '@/components/layout/Logo';
import { CoinGeckoAttribution } from '@/features/market/CoinGeckoAttribution';
import { FEATURES } from '@/features/landing/landing-features';
import { formatCurrency, formatPercent, formatSignedCurrency } from '@/lib/format';
import { HOLDINGS, SUMMARY } from './demo-data';
import { CoinDot } from './lab-parts';

const pill = 'inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-medium';

// Mercury / Linear: left-aligned type, one soft glow, the product itself as the hero image.
function ProductPreview() {
  return (
    <div className="relative mt-14 md:mt-20">
      <div className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-72 max-w-3xl rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
      <figure className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/40">
        <div className="flex h-9 items-center gap-1.5 border-b border-border px-4" aria-hidden="true">
          {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-surface-2" />)}
        </div>
        <div className="grid gap-8 p-6 md:grid-cols-[1fr_1.2fr] md:p-10">
          <div>
            <p className="text-sm text-text-muted">Portfolio value</p>
            <p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">{formatCurrency(SUMMARY.totalValue)}</p>
            <p className="mt-2 text-sm text-loss tabular-nums">
              {formatSignedCurrency(SUMMARY.pnl)} ({formatPercent(SUMMARY.pnlPercent)}) all time
            </p>
            <p className="mt-6 text-xs text-text-muted">Invested {formatCurrency(SUMMARY.invested)} · every number from your own trades</p>
          </div>
          <ul className="divide-y divide-border">
            {HOLDINGS.map((h) => (
              <li key={h.id} className="flex items-center gap-3 py-3 text-sm tabular-nums">
                <CoinDot coin={h} />
                <span className="flex-1 font-medium">{h.name}</span>
                <span className="text-right">
                  {formatCurrency(h.value)}
                  <span className={`block text-xs ${h.pnl >= 0 ? 'text-profit' : 'text-loss'}`}>{formatPercent(h.pnlPercent)}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <figcaption className="sr-only">Preview of the CoinPulse dashboard with the demo portfolio</figcaption>
      </figure>
    </div>
  );
}

export function LandingCalm() {
  return (
    <div className="mx-auto max-w-6xl px-4 md:px-6">
      <header className="flex h-16 items-center justify-between">
        <Logo />
        <nav className="flex items-center gap-4 text-sm">
          <a href="#" className="text-text-muted hover:text-text">Log in</a>
          <button type="button" className={`${pill} h-9 bg-primary px-4 text-bg`}>Try demo</button>
        </nav>
      </header>

      <main>
        <section aria-labelledby="calm-hero" className="pt-12 md:pt-24">
          <p className="text-sm text-text-muted">Free crypto portfolio tracker</p>
          <h1 id="calm-hero" className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-balance md:text-7xl">
            Know your real profit and loss. <span className="text-text-muted">No exchange login needed.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-text-muted">
            Log your buys and sells by hand. CoinPulse shows holdings, average buy price and P/L with live prices.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" className={`${pill} bg-primary text-bg`}>Try demo</button>
            <a href="#" className={`${pill} border border-border text-text hover:bg-surface`}>Sign up free</a>
          </div>
          <p className="mt-3 text-xs text-text-muted">The demo opens a sample portfolio. No sign-up.</p>
          <ProductPreview />
        </section>

        <section aria-labelledby="calm-promises" className="mt-24 md:mt-32">
          <h2 id="calm-promises" className="max-w-md text-2xl font-semibold tracking-tight md:text-3xl">
            Numbers you can check yourself
          </h2>
          <ol className="mt-10 grid gap-x-12 md:grid-cols-2">
            {FEATURES.map(({ title, body }, i) => (
              <li key={title} className="flex gap-5 border-t border-border py-6">
                <span className="text-sm text-text-muted tabular-nums">0{i + 1}</span>
                <span>
                  <span className="block font-medium">{title}</span>
                  <span className="mt-1 block text-sm text-text-muted">{body}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="mt-24 border-t border-border py-8">
        <CoinGeckoAttribution />
      </footer>
    </div>
  );
}
