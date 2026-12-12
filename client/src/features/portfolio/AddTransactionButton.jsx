import { Plus } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { useShortcutsSetting } from '@/hooks/use-local-setting';
import { cn } from '@/lib/utils';
import { toTransactionCoin, useTransactionDialog } from './transaction-dialog-context';

/**
 * USER_FLOWS Flow 5.4 / 6.1. On the public coin page a logged-out visitor is sent to log in first
 * and comes back to the same page.
 */
export function AddTransactionButton({ coin, className, label = 'Add transaction' }) {
  const { user } = useAuth();
  const { open } = useTransactionDialog();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const [shortcuts] = useShortcutsSetting();

  const onClick = () => {
    if (!user) return navigate(`/login?next=${encodeURIComponent(pathname + search)}`);
    open({ coin: coin ? toTransactionCoin(coin) : null });
  };

  return (
    <Button
      className={cn('h-11 px-4', className)}
      onClick={onClick}
      aria-keyshortcuts={user && shortcuts === 'on' ? 'N' : undefined}
    >
      <Plus className="size-4" aria-hidden="true" />
      {label}
    </Button>
  );
}
