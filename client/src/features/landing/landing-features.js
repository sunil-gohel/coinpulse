import { Ban, Calculator, KeyRound, PencilLine } from 'lucide-react';

// The four promises come from our research positioning (docs/ux/findings.md F2, F5, F7 and
// competitive-analysis.md O4, O7). Every line must stay true of the product: no claims we can't keep.
export const FEATURES = [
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
