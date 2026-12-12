import { lazy, Suspense } from 'react';
import { PageSkeleton } from '@/components/shared/Skeletons';

// The app shell (account menu, transaction dialog, shortcuts) pulls in Radix menus, dialogs and
// floating-ui. Loading it lazily keeps all of that off the landing, login and register pages.
const AppLayout = lazy(() => import('./AppLayout').then((m) => ({ default: m.AppLayout })));

export function LazyAppLayout() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
          <PageSkeleton />
        </div>
      }
    >
      <AppLayout />
    </Suspense>
  );
}
