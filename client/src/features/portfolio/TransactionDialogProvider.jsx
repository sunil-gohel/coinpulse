import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { ResponsiveDialog } from '@/components/ui/responsive-dialog';
import { TransactionDialogContext } from './transaction-dialog-context';

// The form (react-hook-form, zod, coin search) is only downloaded when the dialog first opens, so
// it stays out of the bundle every page loads. It is small, so the skeleton shows only briefly.
const TransactionForm = lazy(() => import('./TransactionForm').then((m) => ({ default: m.TransactionForm })));

function FormSkeleton() {
  return (
    <div role="status" aria-label="Loading form" className="space-y-4 px-4 pb-6 sm:px-6">
      {[0, 1, 2, 3].map((i) => (
        <Skeleton key={i} className="h-11 w-full" />
      ))}
    </div>
  );
}

/**
 * One transaction dialog for the whole app (USER_FLOWS Flow 6.1: opened from Dashboard,
 * Portfolio and Coin detail). `open({ coin?, type?, transaction? })`; `transaction` = edit.
 */
export function TransactionDialogProvider({ children }) {
  const [state, setState] = useState({ open: false, key: 0, options: {} });

  const open = useCallback((options = {}) => setState((s) => ({ open: true, key: s.key + 1, options })), []);
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  const value = useMemo(() => ({ open }), [open]);

  const { transaction, coin, type } = state.options;
  return (
    <TransactionDialogContext.Provider value={value}>
      {children}
      <ResponsiveDialog
        open={state.open}
        onOpenChange={(next) => !next && close()}
        title={transaction ? 'Edit transaction' : 'Add transaction'}
      >
        {/* A new key per opening gives a fresh form, so values never leak between openings. */}
        <Suspense fallback={<FormSkeleton />}>
          <TransactionForm key={state.key} transaction={transaction} coin={coin} type={type} onDone={close} />
        </Suspense>
      </ResponsiveDialog>
    </TransactionDialogContext.Provider>
  );
}
