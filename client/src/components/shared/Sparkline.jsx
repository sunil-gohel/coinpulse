import { useId } from 'react';

const STROKE_WIDTH = 1.5;

// Maps prices to SVG coordinates. Padding keeps the stroke from being clipped at the top and bottom.
function toPoints(data, width, height) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1; // a flat line would divide by zero
  const pad = STROKE_WIDTH;
  const stepX = width / (data.length - 1);
  return data.map((value, i) => [i * stepX, pad + (1 - (value - min) / range) * (height - pad * 2)]);
}

/**
 * DESIGN.md §5/§6: 7-day mini chart, green when the period ends higher, red when lower.
 * Plain SVG instead of Recharts: a markets page renders up to 100 of these.
 * `fill` adds a soft gradient under the line (15% → 0%). Pass `label` when the trend is not
 * described in nearby text; otherwise the chart is hidden from screen readers.
 */
export function Sparkline({ data, width = 100, height = 32, fill = false, label }) {
  const gradientId = useId();
  if (!Array.isArray(data) || data.length < 2) return <span style={{ width, height }} className="inline-block" />;

  const points = toPoints(data, width, height);
  const line = points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const color = data.at(-1) >= data[0] ? 'var(--profit)' : 'var(--loss)';

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="block overflow-visible"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {fill && (
        <>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.15" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={`0,${height} ${line} ${width},${height}`} fill={`url(#${gradientId})`} />
        </>
      )}
      <polyline
        points={line}
        fill="none"
        stroke={color}
        strokeWidth={STROKE_WIDTH}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
