import { lazy } from 'react';

// Route-level code splitting: each page downloads when first visited, so the landing page (the
// first visit for most people) does not pay for Recharts, forms or tables. Landing stays in the
// main bundle on purpose. The <Suspense> fallbacks live in AppLayout and PublicLayout.
const loaders = {
  CoinDetail: () => import('@/routes/CoinDetail'),
  Dashboard: () => import('@/routes/Dashboard'),
  Login: () => import('@/routes/Login'),
  Markets: () => import('@/routes/Markets'),
  NotFound: () => import('@/routes/NotFound'),
  Portfolio: () => import('@/routes/Portfolio'),
  Register: () => import('@/routes/Register'),
  Watchlist: () => import('@/routes/Watchlist'),
};

export const CoinDetail = lazy(loaders.CoinDetail);
export const Dashboard = lazy(loaders.Dashboard);
export const Login = lazy(loaders.Login);
export const Markets = lazy(loaders.Markets);
export const NotFound = lazy(loaders.NotFound);
export const Portfolio = lazy(loaders.Portfolio);
export const Register = lazy(loaders.Register);
export const Watchlist = lazy(loaders.Watchlist);

const APP_SHELL_PAGES = new Set(['CoinDetail', 'Dashboard', 'Markets', 'Portfolio', 'Watchlist']);
const PAGE_BY_PATH = [
  [/^\/coins\//, 'CoinDetail'],
  [/^\/dashboard$/, 'Dashboard'],
  [/^\/login$/, 'Login'],
  [/^\/markets$/, 'Markets'],
  [/^\/portfolio$/, 'Portfolio'],
  [/^\/register$/, 'Register'],
  [/^\/watchlist$/, 'Watchlist'],
];

/**
 * On a full page load, start downloading the current page's chunk (and the app shell) right away.
 * Without this they load one after another: main bundle → shell → page → API data.
 * The browser caches the module, so React.lazy later gets the same, already loaded file.
 */
export function preloadPage(pathname) {
  if (pathname === '/') return;
  const page = PAGE_BY_PATH.find(([pattern]) => pattern.test(pathname))?.[1] ?? 'NotFound';
  // Errors are ignored here: React.lazy imports the same file again and shows them properly.
  loaders[page]().catch(() => {});
  if (APP_SHELL_PAGES.has(page)) import('@/components/layout/AppLayout').catch(() => {});
}
