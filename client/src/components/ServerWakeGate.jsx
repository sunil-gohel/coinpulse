import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { LoaderCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api-client';

const SLOW_AFTER_MS = 3000;
const RETRY_DELAY_MS = 3000;
const MAX_RETRIES = 30; // ~90 s of waiting, longer than a Render cold start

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

// USER_FLOWS Flow 3: show a loader until the API answers, and keep retrying while it wakes up,
// so the app opens by itself as soon as the server is ready.
export function ServerWakeGate({ children }) {
  const health = useQuery({
    queryKey: ['health'],
    queryFn: () => api.get('/health'),
    retry: (failureCount) => failureCount < MAX_RETRIES,
    retryDelay: RETRY_DELAY_MS,
    staleTime: Infinity,
  });
  const isWaiting = !health.isSuccess && health.isFetching;
  const isSlow = useBecomesSlow(isWaiting);

  if (health.isSuccess) return children;

  if (health.isError && !health.isFetching) {
    return (
      <FullPage>
        <p className="text-lg font-semibold">Can’t reach the server</p>
        <p className="text-sm text-text-muted">The CoinPulse API is not responding. Please try again in a moment.</p>
        <Button onClick={() => health.refetch()}>
          <RefreshCw aria-hidden="true" />
          Retry
        </Button>
      </FullPage>
    );
  }

  return (
    <FullPage>
      <LoaderCircle className="size-8 animate-spin text-primary" aria-hidden="true" />
      <p className="text-sm text-text-muted">
        {isSlow ? 'Waking up the server, this can take up to a minute on free hosting.' : 'Loading CoinPulse…'}
      </p>
    </FullPage>
  );
}
