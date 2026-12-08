import { QueryClient } from '@tanstack/react-query';

// A 4xx means the request itself is wrong (bad input, not logged in), so retrying cannot help.
const isClientError = (error) => error?.status >= 400 && error.status < 500;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => !isClientError(error) && failureCount < 1,
      refetchOnWindowFocus: false,
      staleTime: 30_000,
    },
    mutations: {
      retry: false,
    },
  },
});
