import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

export const MARKETS_PER_PAGE = 20;
const REFRESH_MS = 120_000; // Matches the server cache TTL; refreshing faster would only return the same data.

/** USER_FLOWS Flow 4: one page of the top-100 list, `{ coins, page, perPage, total, stale, updatedAt }`. */
export function useMarkets({ page, search }) {
  return useQuery({
    queryKey: ['market', 'coins', { page, search }],
    queryFn: () =>
      api.get('/market/coins', { params: { page, perPage: MARKETS_PER_PAGE, search: search || undefined } }),
    refetchInterval: REFRESH_MS,
    // While the next page or search result loads, keep showing the current rows instead of a skeleton.
    placeholderData: keepPreviousData,
  });
}
