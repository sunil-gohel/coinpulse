import { NavLink } from 'react-router';
import { cn } from '@/lib/utils';
import { NAV_ITEMS } from './nav-items';

// Mobile only (< 640px). The bottom padding keeps tabs above the iPhone home indicator;
// env() only works because index.html sets viewport-fit=cover.
export function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      <ul className="grid grid-cols-4">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            {/* min-h-14 (56px) and a quarter of the screen width: well above the 44×44px touch target. */}
            <NavLink
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex min-h-14 min-w-11 flex-col items-center justify-center gap-1 px-1 text-xs font-medium transition-colors',
                  isActive ? 'text-primary' : 'text-text-muted hover:text-text',
                )
              }
            >
              <Icon className="size-5" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
