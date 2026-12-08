import { AccountMenu } from './AccountMenu';
import { Logo } from './Logo';

// Mobile only (< 640px): the bottom nav has room for four tabs, so the account menu lives up here.
export function MobileHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface pt-[env(safe-area-inset-top)] sm:hidden">
      <div className="flex h-14 items-center justify-between px-4">
        <Logo />
        <AccountMenu />
      </div>
    </header>
  );
}
