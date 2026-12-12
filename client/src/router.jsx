import { createBrowserRouter } from 'react-router';
import { GuestRoute } from '@/components/auth/GuestRoute';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { RouteError } from '@/components/shared/RouteError';
import { LazyAppLayout } from '@/components/layout/LazyAppLayout';
import { AuthAwareLayout } from '@/components/layout/AuthAwareLayout';
import { PublicLayout } from '@/components/layout/PublicLayout';
import Landing from '@/routes/Landing';

import { CoinDetail, Dashboard, Login, Markets, NotFound, Portfolio, Register, Watchlist } from '@/routes/lazy-pages';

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
  {
    errorElement: <RouteError />,
    children: [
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
        element: <LazyAppLayout />,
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
    ],
  },
]);
