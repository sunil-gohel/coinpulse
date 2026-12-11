import { createBrowserRouter } from 'react-router';
import { GuestRoute } from '@/components/auth/GuestRoute';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { AppLayout } from '@/components/layout/AppLayout';
import { AuthAwareLayout } from '@/components/layout/AuthAwareLayout';
import { PublicLayout } from '@/components/layout/PublicLayout';
import CoinDetail from '@/routes/CoinDetail';
import Dashboard from '@/routes/Dashboard';
import Landing from '@/routes/Landing';
import Login from '@/routes/Login';
import Markets from '@/routes/Markets';
import NotFound from '@/routes/NotFound';
import Portfolio from '@/routes/Portfolio';
import Register from '@/routes/Register';
import Watchlist from '@/routes/Watchlist';

// Design token / component preview for local development only.
// The DEV check is false in production builds, so Vite drops this route and its code entirely.
const devRoutes = import.meta.env.DEV
  ? [{ path: '/design', lazy: () => import('@/routes/DesignPreview').then((m) => ({ Component: m.default })) }]
  : [];

// D0 design lab (TASKS.md Phase D): full-page variants with their own chrome, dev only, no login.
const designLabRoutes = import.meta.env.DEV
  ? [
      {
        path: '/design/variants/:variant?',
        lazy: () => import('@/routes/DesignVariants').then((m) => ({ Component: m.default })),
      },
    ]
  : [];

export const router = createBrowserRouter([
  ...designLabRoutes,
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <Landing /> },
      {
        element: <GuestRoute />,
        children: [
          { path: '/login', element: <Login /> },
          { path: '/register', element: <Register /> },
        ],
      },
    ],
  },
  {
    element: <AppLayout />,
    children: [
      // USER_FLOWS sitemap: market pages are public; only their actions (☆, add transaction) need login.
      { path: '/markets', element: <Markets /> },
      { path: '/coins/:id', element: <CoinDetail /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: '/dashboard', element: <Dashboard /> },
          { path: '/portfolio', element: <Portfolio /> },
          { path: '/watchlist', element: <Watchlist /> },
          ...devRoutes,
        ],
      },
    ],
  },
  {
    element: <AuthAwareLayout />,
    children: [{ path: '*', element: <NotFound /> }],
  },
]);
