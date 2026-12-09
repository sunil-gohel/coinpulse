import { NavLink } from 'react-router';
import { cn } from '@/lib/utils';
import { AccountArea } from './AccountArea';
import { Logo } from './Logo';
import { NAV_ITEMS } from './nav-items';

// Tablet only (640–1023px), as in DESIGN.md §4.
export function TopNav() {
  return (
    <header className="glass sticky top-0 z-40 hidden border-b sm:block lg:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-6">
        <Logo />
        <nav aria-label="Main">
          <ul className="flex gap-1">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  title={label}
                  className={({ isActive }) =>
                    cn(
                      'inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors',
                      isActive ? 'glass-pill text-primary' : 'text-glass-text-muted hover:bg-white/5 hover:text-text',
                    )
                  }
                >
                  {/* With "Log in" / "Sign up" there is no room for icons and labels: icons only
                      below 768px (label kept for screen readers), labels only from 768px. */}
                  <Icon className="size-4 md:hidden" aria-hidden="true" />
                  <span className="sr-only md:not-sr-only">{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto">
          <AccountArea />
        </div>
      </div>
    </header>
  );
}
