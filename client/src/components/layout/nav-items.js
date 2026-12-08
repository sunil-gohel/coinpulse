import { ChartLine, LayoutDashboard, Star, Wallet } from 'lucide-react';

// One list for the sidebar, top nav and bottom nav, so they can never drift apart.
export const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/markets', label: 'Markets', icon: ChartLine },
  { to: '/portfolio', label: 'Portfolio', icon: Wallet },
  { to: '/watchlist', label: 'Watchlist', icon: Star },
];
