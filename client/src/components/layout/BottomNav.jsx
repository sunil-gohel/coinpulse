import { NavLink } from 'react-router';
import { cn } from '@/lib/utils';
import { NAV_ITEMS } from './nav-items';

// Mobile only (< 640px). A floating glass pill (DESIGN.md §10), 16px from the edges and
// 16px + safe area from the bottom; env() only works because index.html sets viewport-fit=cover.
export function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="glass fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 rounded-full border p-1.5 sm:hidden"
    >
      <ul className="grid grid-cols-4 gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            {/* min-h-14 (56px) and ~80px wide: well above the 44×44px touch target. */}
            <NavLink
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex min-h-14 min-w-11 flex-col items-center justify-center gap-1 rounded-full px-1 text-xs font-medium transition-colors',
                  isActive
                    ? 'glass-pill text-primary'
                    : 'text-glass-text-muted hover:text-text',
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
