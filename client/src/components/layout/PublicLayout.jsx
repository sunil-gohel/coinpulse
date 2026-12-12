import { Suspense } from 'react';
import { Outlet, ScrollRestoration } from 'react-router';
import { PageSkeleton } from '@/components/shared/Skeletons';
import { Logo } from './Logo';

// For the landing, login and register pages: brand only, no app navigation.
export function PublicLayout() {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex h-16 max-w-7xl items-center px-4 md:px-6">
        <Logo />
      </header>
      <main id="main" className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
      <ScrollRestoration />
    </div>
  );
}
