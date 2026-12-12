import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { api } from '@/lib/api-client';

export const AUTH_KEY = ['auth', 'me'];

const WAKE_RETRY_DELAY_MS = 3000;
const WAKE_MAX_RETRIES = 30; // ~90 s, longer than a Render cold start

// Logged out is a valid answer, not an error: the server sends `user: null` (D6). A 401 is still
// accepted, so an older server during a deploy cannot break the public pages.
async function fetchCurrentUser() {
  try {
    const { user } = await api.get('/auth/me');
    return user ?? null;
  } catch (error) {
    if (error.status === 401) return null;
    throw error;
  }
}

/** USER_FLOWS Flow 3: the session check. `user` is the logged-in user or null. */
export function useAuth() {
  const query = useQuery({
    queryKey: AUTH_KEY,
    queryFn: fetchCurrentUser,
    // Keep retrying network errors and 5xx while a sleeping server wakes up.
    retry: (failureCount, error) => !(error.status >= 400 && error.status < 500) && failureCount < WAKE_MAX_RETRIES,
    retryDelay: WAKE_RETRY_DELAY_MS,
    staleTime: Infinity,
  });
  return { ...query, user: query.data ?? null };
}

function useSessionMutation(path) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body) => api.post(path, body),
    // Putting the user in the cache flips GuestRoute, which redirects to `next` or /dashboard.
    onSuccess: ({ user }) => queryClient.setQueryData(AUTH_KEY, user),
  });
}

export const useLogin = () => useSessionMutation('/auth/login');
export const useRegister = () => useSessionMutation('/auth/register');

/** USER_FLOWS Flow 10: log out, clear cached data, go to /. */
export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: () => api.post('/auth/logout'),
    onSettled: async () => {
      // Leave the protected page before clearing the user; otherwise ProtectedRoute re-renders
      // first and sends us to /login?next=... instead of the landing page.
      await navigate('/', { replace: true });
      // Drop every other cached query so the next user never sees this user's data.
      queryClient.setQueryData(AUTH_KEY, null);
      queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== AUTH_KEY[0] });
    },
  });
}
