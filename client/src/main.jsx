import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router';
import { AppToaster } from '@/components/AppToaster';
import { ServerWakeGate } from '@/components/ServerWakeGate';
import { queryClient } from '@/lib/query-client';
import { router } from '@/router';
import { reloadOnStaleChunk } from '@/lib/stale-chunk-reload';
import { preloadPage } from '@/routes/lazy-pages';
// Inter, self-hosted (no request to Google, no render-blocking third-party CSS). Only the four
// weights we use; each file has font-display: swap and unicode-range, so only latin is downloaded.
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './index.css';

reloadOnStaleChunk();
preloadPage(window.location.pathname);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ServerWakeGate>
        <RouterProvider router={router} />
      </ServerWakeGate>
      <AppToaster />
    </QueryClientProvider>
  </StrictMode>,
);
