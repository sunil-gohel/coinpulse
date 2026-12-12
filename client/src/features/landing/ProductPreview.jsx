import { formatCurrency } from '@/lib/format';
import { SAMPLE_HOLDINGS, SAMPLE_TOTAL, SAMPLE_TREND } from './preview-data';

const WIDTH = 600;
const HEIGHT = 160;

// Plain SVG, stretched to the card width. Neutral colour, like the real dashboard chart (D2).
function PreviewChart() {
  const min = Math.min(...SAMPLE_TREND);
  const range = Math.max(...SAMPLE_TREND) - min;
  const step = WIDTH / (SAMPLE_TREND.length - 1);
  const line = SAMPLE_TREND.map(
    (v, i) => `${(i * step).toFixed(1)},${(4 + (1 - (v - min) / range) * (HEIGHT - 8)).toFixed(1)}`,
  ).join(' ');
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="h-32 w-full md:h-40">
      <defs>
        <linearGradient id="preview-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--text)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--text)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${HEIGHT} ${line} ${WIDTH},${HEIGHT}`} fill="url(#preview-fill)" />
      <polyline points={line} fill="none" stroke="var(--text)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/**
 * D4: the product itself is the hero image (Landing A). Portfolio value and a chart, no P/L colour:
 * the first thing a visitor sees is calm. Sample numbers, said so in the caption.
 */
export function ProductPreview() {
  return (
    <figure className="relative mt-14 md:mt-20">
      <div
        className="pointer-events-none absolute inset-x-0 -top-20 mx-auto h-64 max-w-3xl rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="relative grid gap-8 rounded-2xl bg-surface p-5 shadow-2xl shadow-black/40 md:grid-cols-[1.4fr_1fr] md:p-8"
        aria-hidden="true"
      >
        <div>
          <p className="text-sm text-text-muted">Portfolio value</p>
          <p className="mt-1 text-3xl font-semibold tabular-nums">{formatCurrency(SAMPLE_TOTAL)}</p>
          <div className="mt-6 flex gap-1 text-xs text-text-muted">
            {['1W', '1M', 'ALL'].map((label) => (
              <span
                key={label}
                className={label === '1M' ? 'rounded-md bg-surface-2 px-2 py-1 text-text' : 'px-2 py-1'}
              >
                {label}
              </span>
            ))}
          </div>
          <div className="mt-3">
            <PreviewChart />
          </div>
        </div>
        <ul className="divide-y divide-border self-center">
          {SAMPLE_HOLDINGS.map((h) => (
            <li key={h.symbol} className="flex items-center gap-3 py-3 text-sm tabular-nums">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-2 text-xs font-semibold text-text-muted">
                {h.symbol.charAt(0)}
              </span>
              <span className="flex-1">
                <span className="block font-medium">{h.name}</span>
                <span className="block text-xs text-text-muted">
                  {h.quantity} {h.symbol}
                </span>
              </span>
              <span>{formatCurrency(h.value)}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-center text-xs text-text-muted">
        The dashboard with a sample portfolio. The demo opens a real one you can explore.
      </figcaption>
    </figure>
  );
}
