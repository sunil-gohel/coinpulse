import { Suspense } from 'react';
import { Outlet, ScrollRestoration } from 'react-router';
import { PageSkeleton } from '@/components/shared/Skeletons';
import { TransactionDialogProvider } from '@/features/portfolio/TransactionDialogProvider';
import { useCompletePendingAdd } from '@/features/watchlist/use-watchlist';
import { BottomNav } from './BottomNav';
import { KeyboardShortcuts } from './KeyboardShortcuts';
import { MobileHeader } from './MobileHeader';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';

export function AppLayout() {
  useCompletePendingAdd();
  return (
    <TransactionDialogProvider>
      <KeyboardShortcuts />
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
          {/* On mobile the bottom padding lets the last content scroll above the floating nav pill
            (70px pill + 16px gap + safe area); everything else scrolls behind the glass. */}
          <main
            id="main"
            tabIndex={-1}
            className="mx-auto w-full max-w-7xl px-4 pt-6 pb-[calc(6.5rem_+_env(safe-area-inset-bottom))] outline-none sm:pb-10 md:px-6"
          >
            <Suspense fallback={<PageSkeleton />}>
              <Outlet />
            </Suspense>
          </main>
        </div>

        <BottomNav />
        <ScrollRestoration />
      </div>
    </TransactionDialogProvider>
  );
}
