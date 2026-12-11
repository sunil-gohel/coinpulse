import { useEffect, useState } from 'react';
import { LoaderCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';

const SLOW_AFTER_MS = 3000;

function useBecomesSlow(isWaiting) {
  const [isSlow, setIsSlow] = useState(false);
  useEffect(() => {
    if (!isWaiting) return undefined;
    const timer = setTimeout(() => setIsSlow(true), SLOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, [isWaiting]);
  return isSlow;
}

function FullPage({ children }) {
  return (
    <div role="status" aria-live="polite" className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="flex max-w-sm flex-col items-center gap-4">{children}</div>
    </div>
  );
}

// USER_FLOWS Flow 3: show a loader until the session check (/auth/me) answers. useAuth keeps
// retrying while the server wakes up, so the app opens by itself as soon as it is ready.
export function ServerWakeGate({ children }) {
  const session = useAuth();
  const isWaiting = !session.isSuccess && session.isFetching;
  const isSlow = useBecomesSlow(isWaiting);

  if (session.isSuccess) return children;

  if (session.isError && !session.isFetching) {
    return (
      <FullPage>
        <p className="text-lg font-semibold">Can’t reach the server</p>
        <p className="text-sm text-text-muted">The CoinPulse API is not responding. Please try again in a moment.</p>
        <Button onClick={() => session.refetch()}>
          <RefreshCw aria-hidden="true" />
          Retry
        </Button>
      </FullPage>
    );
  }

  return (
    <FullPage>
      <LoaderCircle className="size-8 animate-spin text-text-muted" aria-hidden="true" />
      <p className="text-sm text-text-muted">
        {isSlow ? 'Waking up the server, this can take up to a minute on free hosting.' : 'Loading CoinPulse…'}
      </p>
    </FullPage>
  );
}
