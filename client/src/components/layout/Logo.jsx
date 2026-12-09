import { Link } from 'react-router';
import { useAuth } from '@/hooks/use-auth';

export function Logo() {
  const { user } = useAuth();
  return (
    <Link
      to={user ? '/dashboard' : '/'}
      aria-label={user ? 'CoinPulse, go to dashboard' : 'CoinPulse, go to home page'}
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
