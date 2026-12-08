import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '@/hooks/use-auth';

// ACCEPTANCE_CRITERIA F1: logged-out visitors go to /login?next=<path> and come back after login.
// ServerWakeGate has already finished the session check, so `user` is known here.
export function ProtectedRoute() {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?next=${next}`} replace />;
  }
  return <Outlet />;
}
