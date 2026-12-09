import { createContext, useContext } from 'react';

export const TransactionDialogContext = createContext(null);

/** `{ open }` to show the add/edit transaction dialog. Must be inside TransactionDialogProvider. */
export function useTransactionDialog() {
  const context = useContext(TransactionDialogContext);
  if (!context) throw new Error('useTransactionDialog must be used inside TransactionDialogProvider');
  return context;
}

/** The coin fields a transaction stores, from a market coin or a holding. */
export const toTransactionCoin = (coin) => ({
  id: coin.id ?? coin.coinId,
  symbol: coin.symbol,
  name: coin.name,
  image: coin.image ?? coin.thumb ?? '',
});
