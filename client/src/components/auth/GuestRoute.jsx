import { Navigate, Outlet, useSearchParams } from 'react-router';
import { useAuth } from '@/hooks/use-auth';
import { getSafeNext } from '@/lib/safe-next';

// For /login and /register. A logged-in user is sent on, which is also how a successful
// login or register redirects: the mutation puts the user in the cache and this re-renders.
export function GuestRoute() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();

  if (user) return <Navigate to={getSafeNext(searchParams)} replace />;
  return <Outlet />;
}
