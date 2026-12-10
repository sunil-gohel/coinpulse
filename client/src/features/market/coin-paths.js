import { useLocation } from 'react-router';

export const coinPath = (coin) => `/coins/${coin.id}`;

/** Router state that lets the coin page's "← Markets" link return to the same search and page. */
export function useMarketsReturnState() {
  const { pathname, search } = useLocation();
  return { from: `${pathname}${search}` };
}

const BACK_LABELS = {
  '/watchlist': 'Watchlist',
  '/markets': 'Markets',
  '/portfolio': 'Portfolio',
  '/dashboard': 'Dashboard',
};

/** The "←" link on a coin page: back to the app page we came from (with its URL), else /markets. */
export function coinBackLink(state) {
  const from = state?.from;
  const base = typeof from === 'string' ? Object.keys(BACK_LABELS).find((path) => from.startsWith(path)) : null;
  return base ? { to: from, label: BACK_LABELS[base] } : { to: '/markets', label: 'Markets' };
}
