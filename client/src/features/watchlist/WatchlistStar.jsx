import { Star } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';
import { savePendingAdd } from './pending-add';
import { useAddToWatchlist, useIsWatched, useRemoveFromWatchlist } from './use-watchlist';

// 36px in tables (mouse; 28px in a compact table), 44px on touch cards
const ICON_SIZES = { sm: 'size-9 group-data-[density=compact]/table:size-7', lg: 'size-11' };

/**
 * USER_FLOWS Flow 4.5 / 5.4 / 9.2: toggles a coin in the watchlist.
 * Logged out: remembers the coin and goes to login; it is added after login (useCompletePendingAdd).
 * `variant="icon"` for tables and cards, `variant="button"` (with text) for the coin page.
 */
export function WatchlistStar({ coin, variant = 'icon', size = 'sm' }) {
  const { user } = useAuth();
  const isWatched = useIsWatched(coin.id);
  const add = useAddToWatchlist();
  const remove = useRemoveFromWatchlist();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  const toggle = (event) => {
    // The star sits inside clickable rows and cards; this click must not open the coin.
    event.preventDefault();
    event.stopPropagation();
    if (!user) {
      savePendingAdd(coin);
      navigate(`/login?next=${encodeURIComponent(pathname + search)}`);
    } else if (isWatched) {
      remove.mutate(coin);
    } else {
      add.mutate(coin);
    }
  };

  const label = isWatched ? `Remove ${coin.name} from watchlist` : `Add ${coin.name} to watchlist`;
  const icon = <Star className={cn('size-5', isWatched && 'fill-current text-text')} aria-hidden="true" />;

  if (variant === 'button') {
    return (
      // A toggle keeps one name ("Watchlist"); aria-pressed says whether it is on.
      <Button variant="outline" className="h-11 px-4" onClick={toggle} aria-pressed={isWatched}>
        {icon}
        Watchlist
      </Button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      // Icon-only: the name says the action ("Add…" / "Remove…"), so no aria-pressed as well.
      aria-label={label}
      title={label}
      className={cn(
        'inline-grid place-items-center rounded-lg text-text-muted transition-colors hover:bg-surface-2 hover:text-text',
        ICON_SIZES[size],
      )}
    >
      {icon}
    </button>
  );
}
