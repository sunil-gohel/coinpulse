import { useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/use-auth';
import { api } from '@/lib/api-client';
import { takePendingAdd } from './pending-add';

export const WATCHLIST_KEY = ['watchlist'];
const UNDO_TOAST_MS = 10_000; // DESIGN.md §5: toasts with an action stay 10 s
const byRank = (a, b) => (a.marketCapRank ?? Infinity) - (b.marketCapRank ?? Infinity);

/** `{ coinIds, coins, stale, updatedAt }`; only fetched when logged in. */
export function useWatchlist() {
  const { user } = useAuth();
  return useQuery({
    queryKey: WATCHLIST_KEY,
    queryFn: () => api.get('/watchlist'),
    enabled: Boolean(user),
    refetchInterval: 120_000,
  });
}

export function useIsWatched(coinId) {
  const { data } = useWatchlist();
  return data?.coinIds.includes(coinId) ?? false;
}

// Optimistic update: change the cache first, roll back if the server says no.
function useWatchlistMutation({ request, apply, onOptimistic }) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: WATCHLIST_KEY,
    mutationFn: request,
    onMutate: async (coin) => {
      await queryClient.cancelQueries({ queryKey: WATCHLIST_KEY });
      const previous = queryClient.getQueryData(WATCHLIST_KEY);
      queryClient.setQueryData(WATCHLIST_KEY, (old) => old && apply(old, coin));
      return { previous, toastId: onOptimistic?.(coin) };
    },
    onError: (error, coin, context) => {
      queryClient.setQueryData(WATCHLIST_KEY, context?.previous);
      if (context?.toastId) toast.dismiss(context.toastId);
      toast.error(error.message);
    },
    // Refetch only after the last of several quick toggles, so an older response cannot
    // overwrite a newer optimistic state.
    onSettled: () => {
      if (queryClient.isMutating({ mutationKey: WATCHLIST_KEY }) === 1) {
        queryClient.invalidateQueries({ queryKey: WATCHLIST_KEY });
      }
    },
  });
}

export function useAddToWatchlist() {
  return useWatchlistMutation({
    request: (coin) => api.post('/watchlist', { coinId: coin.id }),
    apply: (old, coin) => ({
      ...old,
      coinIds: old.coinIds.includes(coin.id) ? old.coinIds : [...old.coinIds, coin.id],
      // Only rows with market data can show in the table (e.g. an undo); others arrive with the refetch.
      coins:
        Array.isArray(coin.sparkline7d) && !old.coins.some((c) => c.id === coin.id)
          ? [...old.coins, coin].sort(byRank)
          : old.coins,
    }),
  });
}

/** USER_FLOWS Flow 9.2: removal shows instantly, with a 10 s Undo toast. */
export function useRemoveFromWatchlist() {
  const add = useAddToWatchlist();
  return useWatchlistMutation({
    request: (coin) => api.delete(`/watchlist/${encodeURIComponent(coin.id)}`),
    apply: (old, coin) => ({
      ...old,
      coinIds: old.coinIds.filter((id) => id !== coin.id),
      coins: old.coins.filter((c) => c.id !== coin.id),
    }),
    onOptimistic: (coin) =>
      toast(`${coin.name} removed from your watchlist`, {
        duration: UNDO_TOAST_MS,
        action: { label: 'Undo', onClick: () => add.mutate(coin) },
      }),
  });
}

/** After login, adds the coin a logged-out visitor starred (see pending-add.js). */
export function useCompletePendingAdd() {
  const { user } = useAuth();
  const { mutate } = useAddToWatchlist();

  useEffect(() => {
    if (!user) return;
    const coin = takePendingAdd();
    if (!coin) return;
    mutate(coin, { onSuccess: () => toast.success(`${coin.name} added to your watchlist`) });
  }, [user, mutate]);
}
