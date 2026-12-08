import { Outlet, ScrollRestoration } from 'react-router';
import { BottomNav } from './BottomNav';
import { MobileHeader } from './MobileHeader';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';

export function AppLayout() {
  return (
    <div className="min-h-dvh">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <Sidebar />

      <div className="lg:pl-60">
        <MobileHeader />
        <TopNav />
        {/* On mobile the extra bottom padding keeps the last content above the fixed bottom nav. */}
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto w-full max-w-7xl px-4 pt-6 pb-[calc(5.5rem_+_env(safe-area-inset-bottom))] outline-none sm:pb-10 md:px-6"
        >
          <Outlet />
        </main>
      </div>

      <BottomNav />
      <ScrollRestoration />
    </div>
  );
}
