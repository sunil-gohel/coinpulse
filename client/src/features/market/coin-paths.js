import { useLocation } from 'react-router';

export const coinPath = (coin) => `/coins/${coin.id}`;

/** Router state that lets the coin page's "← Markets" link return to the same search and page. */
export function useMarketsReturnState() {
  const { pathname, search } = useLocation();
  return { from: `${pathname}${search}` };
}

/** The "←" link on a coin page: back to the markets or watchlist URL we came from, else /markets. */
export function coinBackLink(state) {
  const from = state?.from;
  if (typeof from === 'string' && from.startsWith('/watchlist')) return { to: from, label: 'Watchlist' };
  if (typeof from === 'string' && from.startsWith('/markets')) return { to: from, label: 'Markets' };
  return { to: '/markets', label: 'Markets' };
}
