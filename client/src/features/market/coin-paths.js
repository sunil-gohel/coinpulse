import { useLocation } from 'react-router';

export const coinPath = (coin) => `/coins/${coin.id}`;

/** Router state that lets the coin page's "← Markets" link return to the same search and page. */
export function useMarketsReturnState() {
  const { pathname, search } = useLocation();
  return { from: `${pathname}${search}` };
}

/** Where "← Markets" goes: the markets URL we came from, or plain /markets on a direct visit. */
export function marketsBackPath(state) {
  const from = state?.from;
  return typeof from === 'string' && from.startsWith('/markets') ? from : '/markets';
}
