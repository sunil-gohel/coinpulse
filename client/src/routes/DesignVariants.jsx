// D0 (TASKS.md Phase D): development-only design lab. Full-page variants outside the app shell,
// so each one can show its own navigation. Removed or replaced once a direction is chosen.
import { Link, useParams } from 'react-router';
import { DashboardCalm } from '@/features/design-lab/DashboardCalm';
import { DashboardDense } from '@/features/design-lab/DashboardDense';
import { LandingBold } from '@/features/design-lab/LandingBold';
import { LandingCalm } from '@/features/design-lab/LandingCalm';
import { LabBanner } from '@/features/design-lab/lab-parts';
import NotFound from '@/routes/NotFound';

const VARIANTS = {
  'dashboard-a': { name: 'Dashboard A · Calm', idea: 'One big number, quiet list, allocation as a thin bar (Robinhood / Mercury).', Component: DashboardCalm },
  'dashboard-b': { name: 'Dashboard B · Dense + bold P/L', idea: 'P/L hero card, KPI strip, dense table and side rail (Kraken Pro / Linear, Zerion moment).', Component: DashboardDense },
  'landing-a': { name: 'Landing A · Calm editorial', idea: 'Left-aligned headline, live-looking product preview, promises as a numbered list (Mercury / Linear).', Component: LandingCalm },
  'landing-b': { name: 'Landing B · Bold', idea: 'Big rounded gradient hero, floating P/L card, "honest P/L" explainer (Phantom / Zerion).', Component: LandingBold },
};

export default function DesignVariants() {
  const { variant } = useParams();

  if (variant) {
    const entry = VARIANTS[variant];
    if (!entry) return <NotFound />;
    const { name, Component } = entry;
    return (
      <div className="min-h-dvh bg-bg">
        <LabBanner name={name} />
        <Component />
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Design refresh · D0 variants</h1>
      <p className="mt-2 text-text-muted">
        Calm by default, bold at moments, dense when needed. Pick one Dashboard and one Landing direction.
      </p>
      <ul className="mt-8 space-y-3">
        {Object.entries(VARIANTS).map(([key, { name, idea }]) => (
          <li key={key}>
            <Link to={key} className="block rounded-xl border border-border bg-surface p-4 hover:bg-surface-2">
              <span className="font-medium">{name}</span>
              <span className="mt-1 block text-sm text-text-muted">{idea}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
