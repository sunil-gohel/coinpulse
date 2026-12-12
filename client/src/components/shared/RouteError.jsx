import { RefreshCw } from 'lucide-react';
import { isRouteErrorResponse, useRouteError } from 'react-router';
import { EmptyState } from '@/components/shared/EmptyState';

const isChunkError = (error) =>
  /dynamically imported module|Importing a module script failed/i.test(error?.message ?? '');

/** Router-level fallback, so a crash shows a way out instead of React Router's developer screen. */
export function RouteError() {
  const error = useRouteError();
  const message = isChunkError(error)
    ? 'CoinPulse was updated while this tab was open.'
    : isRouteErrorResponse(error)
      ? `Something went wrong (${error.status}).`
      : 'Something went wrong on this page.';

  return (
    <main className="grid min-h-dvh place-items-center px-4">
      <EmptyState
        icon={RefreshCw}
        message={message}
        hint="Reloading usually fixes it."
        action={{ label: 'Reload', onClick: () => window.location.reload() }}
      />
    </main>
  );
}
