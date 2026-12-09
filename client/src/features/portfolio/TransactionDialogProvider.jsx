import { useCallback, useMemo, useState } from 'react';
import { ResponsiveDialog } from '@/components/ui/responsive-dialog';
import { TransactionDialogContext } from './transaction-dialog-context';
import { TransactionForm } from './TransactionForm';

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
        <TransactionForm key={state.key} transaction={transaction} coin={coin} type={type} onDone={close} />
      </ResponsiveDialog>
    </TransactionDialogContext.Provider>
  );
}
