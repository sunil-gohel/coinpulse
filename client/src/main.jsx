import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router';
import { AppToaster } from '@/components/AppToaster';
import { ServerWakeGate } from '@/components/ServerWakeGate';
import { queryClient } from '@/lib/query-client';
import { router } from '@/router';
import './index.css';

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
