import { useAuth } from '@/hooks/use-auth';
import { LazyAppLayout } from './LazyAppLayout';
import { PublicLayout } from './PublicLayout';

// The 404 page works for everyone: inside the app shell when logged in, the public header otherwise.
export function AuthAwareLayout() {
  const { user } = useAuth();
  return user ? <LazyAppLayout /> : <PublicLayout />;
}
