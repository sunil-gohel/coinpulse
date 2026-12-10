import { ChevronsUpDown, LogOut } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth, useLogout } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';

function Avatar({ name }) {
  return (
    <span
      className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/15 text-sm font-semibold text-primary"
      aria-hidden="true"
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

// `showName` is for the sidebar, which has room for the name next to the avatar.
export function AccountMenu({ showName = false, align = 'end', side = 'bottom' }) {
  const { user } = useAuth();
  const logout = useLogout();
  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        // WCAG 2.5.3 (label in name): when the name is on screen, the accessible name must
        // contain it, so the sidebar uses visible text + an sr-only suffix instead of aria-label.
        aria-label={showName ? undefined : `Account menu for ${user.name}`}
        className={cn(
          'flex min-h-11 min-w-11 items-center justify-center gap-3 rounded-lg text-left hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-ring',
          showName && 'w-full justify-start px-2',
        )}
      >
        <Avatar name={user.name} />
        {showName && (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">{user.name}</span>
              <span className="block truncate text-xs text-text-muted">{user.email}</span>
              <span className="sr-only">Account menu</span>
            </span>
            <ChevronsUpDown className="size-4 text-text-muted" aria-hidden="true" />
          </>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent align={align} side={side} className="glass! w-56 border">
        <DropdownMenuLabel className="font-normal">
          <span className="block truncate text-sm font-medium text-text">{user.name}</span>
          <span className="block truncate text-xs text-text-muted">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => logout.mutate()} disabled={logout.isPending}>
          <LogOut aria-hidden="true" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
