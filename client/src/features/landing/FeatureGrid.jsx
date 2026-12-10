import { Ban, Calculator, KeyRound, PencilLine } from 'lucide-react';

// The four promises come from our research positioning (docs/ux/findings.md F2, F5, F7 and
// competitive-analysis.md O4, O7). Every line must stay true of the product: no claims we can't keep.
const FEATURES = [
  {
    icon: PencilLine,
    title: 'Manual-first',
    body: 'You log each buy and sell yourself. Nothing is imported or guessed, and a price you typed is never changed.',
  },
  {
    icon: KeyRound,
    title: 'No exchange login',
    body: 'No API keys, wallet connections or exchange passwords. An email and a password are all you need.',
  },
  {
    icon: Ban,
    title: 'No ads, ever',
    body: 'No ads, upsells, paywalls or popups. Tracking your own coins should not cost anything.',
  },
  {
    icon: Calculator,
    title: 'Honest P/L',
    body: 'Average buy price, invested, realised and unrealised P/L, with a plain note on how each number is calculated.',
  },
];

export function FeatureGrid() {
  return (
    <section aria-labelledby="features-title" className="mt-20">
      <h2 id="features-title" className="text-center text-2xl font-semibold">
        Numbers you can check yourself
      </h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, body }) => (
          <li key={title} className="rounded-xl border border-border bg-surface p-4 md:p-6">
            <span className="grid size-10 place-items-center rounded-lg bg-primary/15 text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-text-muted">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
