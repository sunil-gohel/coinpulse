import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';

export const PORTFOLIO_KEY = ['portfolio'];
export const TRANSACTIONS_KEY = ['transactions'];
const PRICE_REFRESH_MS = 120_000; // same as the server's market cache (ARCHITECTURE.md)

/** GET /portfolio/summary: totals, 24h change, allocation, top gainer/loser. */
export function usePortfolioSummary() {
  return useQuery({
    queryKey: [...PORTFOLIO_KEY, 'summary'],
    queryFn: () => api.get('/portfolio/summary'),
    refetchInterval: PRICE_REFRESH_MS,
  });
}

/** GET /portfolio/holdings: one row per coin held, largest value first. */
export function useHoldings({ enabled = true } = {}) {
  return useQuery({
    queryKey: [...PORTFOLIO_KEY, 'holdings'],
    queryFn: () => api.get('/portfolio/holdings'),
    refetchInterval: PRICE_REFRESH_MS,
    enabled,
  });
}

/** GET /portfolio/history?range=1w|1m|all: value and invested over time (D2 chart). */
export function usePortfolioHistory(range) {
  return useQuery({
    queryKey: [...PORTFOLIO_KEY, 'history', range],
    queryFn: () => api.get('/portfolio/history', { params: { range } }),
    refetchInterval: PRICE_REFRESH_MS,
    placeholderData: keepPreviousData, // keep the old line on screen while another range loads
  });
}

/** GET /transactions, newest first. Keeps the current page on screen while the next one loads. */
export function useTransactions({ page = 1, coinId } = {}) {
  return useQuery({
    queryKey: [...TRANSACTIONS_KEY, { page, coinId: coinId ?? null }],
    queryFn: () => api.get('/transactions', { params: { page, limit: 20, ...(coinId && { coinId }) } }),
    placeholderData: keepPreviousData,
  });
}

// USER_FLOWS Flow 6.3: after any change, holdings, summary and transactions refetch.
function useTransactionMutation(mutationFn) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    // Not awaited: the form can close (or reset for the next trade) while the lists refetch.
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PORTFOLIO_KEY });
      queryClient.invalidateQueries({ queryKey: TRANSACTIONS_KEY });
    },
  });
}

export const useCreateTransaction = () => useTransactionMutation((body) => api.post('/transactions', body));

export const useUpdateTransaction = () =>
  useTransactionMutation(({ id, changes }) => api.patch(`/transactions/${id}`, changes));

export const useDeleteTransaction = () => useTransactionMutation((id) => api.delete(`/transactions/${id}`));
