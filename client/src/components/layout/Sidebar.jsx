import { NavLink } from 'react-router';
import { cn } from '@/lib/utils';
import { AccountMenu } from './AccountMenu';
import { Logo } from './Logo';
import { NAV_ITEMS } from './nav-items';

// Desktop only (≥ 1024px), 240px wide, as in DESIGN.md §4.
export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-border bg-surface lg:flex">
      <div className="flex h-16 items-center px-5">
        <Logo />
      </div>
      <nav aria-label="Main" className="px-3 pt-2">
        <ul className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  cn(
                    'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors',
                    isActive ? 'bg-primary/10 text-primary' : 'text-text-muted hover:bg-surface-2 hover:text-text',
                  )
                }
              >
                <Icon className="size-5" aria-hidden="true" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto border-t border-border p-3">
        <AccountMenu showName align="start" side="top" />
      </div>
    </aside>
  );
}
