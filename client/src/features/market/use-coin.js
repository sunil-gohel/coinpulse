import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

/** USER_FLOWS Flow 5: one coin's details (API_DOCUMENTATION `GET /market/coins/:id`). */
export function useCoin(id, { enabled = true } = {}) {
  return useQuery({
    queryKey: ['market', 'coin', id],
    queryFn: () => api.get(`/market/coins/${encodeURIComponent(id)}`),
    enabled: enabled && Boolean(id),
  });
}

/** Price history for `days` (1, 7, 30 or 365) as `[{ time, price }]`. */
export function useCoinChart(id, days) {
  return useQuery({
    queryKey: ['market', 'chart', id, days],
    queryFn: async () => {
      const { prices } = await api.get(`/market/coins/${encodeURIComponent(id)}/chart`, { params: { days } });
      return prices.map(([time, price]) => ({ time, price }));
    },
    // Switching range keeps the previous chart on screen (dimmed) instead of flashing a skeleton.
    placeholderData: keepPreviousData,
    staleTime: 5 * 60_000, // The server caches charts for 10 min (24H) to 1 h, so refetching sooner gains nothing.
  });
}
