import { NavLink } from 'react-router';
import { cn } from '@/lib/utils';
import { AccountMenu } from './AccountMenu';
import { Logo } from './Logo';
import { NAV_ITEMS } from './nav-items';

// Tablet only (640–1023px), as in DESIGN.md §4.
export function TopNav() {
  return (
    <header className="sticky top-0 z-40 hidden border-b border-border bg-surface sm:block lg:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-6">
        <Logo />
        <nav aria-label="Main">
          <ul className="flex gap-1">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    cn(
                      'inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors',
                      isActive ? 'bg-primary/10 text-primary' : 'text-text-muted hover:bg-surface-2 hover:text-text',
                    )
                  }
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto">
          <AccountMenu />
        </div>
      </div>
    </header>
  );
}
