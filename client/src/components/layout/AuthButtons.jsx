import { Link, useLocation } from 'react-router';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Shown instead of the account menu to logged-out visitors on the public market pages.
// `next` brings them back to the page they were on after logging in or signing up.
export function AuthButtons({ className }) {
  const { pathname, search } = useLocation();
  const next = `?next=${encodeURIComponent(pathname + search)}`;

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Button asChild variant="ghost" className="h-11 flex-1 px-3">
        <Link to={`/login${next}`}>Log in</Link>
      </Button>
      <Button asChild className="h-11 flex-1 px-3">
        <Link to={`/register${next}`}>Sign up</Link>
      </Button>
    </div>
  );
}
