import { useNavigate } from 'react-router';
import { useLogin } from '@/hooks/use-auth';
import { DEMO_CREDENTIALS } from '@/lib/demo-credentials';
import { toastWithRetry } from '@/lib/form-errors';

/** Landing "Try demo": log in as the seeded demo user and open the dashboard in one click. */
export function useDemoLogin() {
  const login = useLogin();
  const navigate = useNavigate();

  // The landing page is not behind GuestRoute, so it has to navigate itself after login.
  const start = () =>
    login.mutate(DEMO_CREDENTIALS, {
      onSuccess: () => navigate('/dashboard'),
      onError: (error) => toastWithRetry(error, start),
    });

  return { start, isPending: login.isPending };
}
