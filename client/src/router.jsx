import { createBrowserRouter } from 'react-router';
import { AppLayout } from '@/components/layout/AppLayout';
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

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <Landing /> },
      { path: '/login', element: <Login /> },
      { path: '/register', element: <Register /> },
    ],
  },
  {
    element: <AppLayout />,
    children: [
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/markets', element: <Markets /> },
      { path: '/coins/:id', element: <CoinDetail /> },
      { path: '/portfolio', element: <Portfolio /> },
      { path: '/watchlist', element: <Watchlist /> },
      ...devRoutes,
      { path: '*', element: <NotFound /> },
    ],
  },
]);
