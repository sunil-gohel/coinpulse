import { Link } from 'react-router';

export function Logo() {
  return (
    <Link
      to="/dashboard"
      aria-label="CoinPulse, go to dashboard"
      className="inline-flex items-center gap-2 rounded-lg text-lg font-semibold text-text"
    >
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="var(--surface-2)" />
        <polyline
          points="5,18 11,18 14,10 18,23 21,15 27,15"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>CoinPulse</span>
    </Link>
  );
}
