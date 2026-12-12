import { lazy } from 'react';

// Route-level code splitting: each page downloads when first visited, so the landing page (the
// first visit for most people) does not pay for Recharts, forms or tables. Landing stays in the
// main bundle on purpose. The <Suspense> fallbacks live in AppLayout and PublicLayout.
export const CoinDetail = lazy(() => import('@/routes/CoinDetail'));
export const Dashboard = lazy(() => import('@/routes/Dashboard'));
export const Login = lazy(() => import('@/routes/Login'));
export const Markets = lazy(() => import('@/routes/Markets'));
export const NotFound = lazy(() => import('@/routes/NotFound'));
export const Portfolio = lazy(() => import('@/routes/Portfolio'));
export const Register = lazy(() => import('@/routes/Register'));
export const Watchlist = lazy(() => import('@/routes/Watchlist'));
