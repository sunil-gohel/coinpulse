// Development-only page at /design (see router.jsx) to check tokens and components by eye.
import { toast } from 'sonner';
import { GlassPreview } from '@/components/dev/GlassPreview';
import { Button } from '@/components/ui/button';

const TOKENS = [
  ['--bg', '#0B0E14', 'App background'],
  ['--surface', '#131722', 'Cards, tables, sidebar'],
  ['--surface-2', '#1C2130', 'Hover rows, inputs'],
  ['--border', '#262C3A', 'Dividers, card borders'],
  ['--text', '#E6E8EE', 'Primary text'],
  ['--text-muted', '#8A93A6', 'Labels, secondary text'],
  ['--primary', '#F0B90B', 'Buttons, active nav, focus'],
  ['--profit', '#16C784', 'Positive change, buy'],
  ['--loss', '#EF6970', 'Negative change, sell'],
  ['--warning', '#F5A524', 'Warnings'],
  ['--glass-bg', 'surface 75%', 'Floating navs, menus, toasts'],
  ['--glass-text-muted', '#B8C0CF', 'Secondary text on glass'],
];

// Sample numbers only (from API_DOCUMENTATION.md), not live data.
const STATS = [
  { label: 'Total value', value: '$5,234.12', change: 2.34 },
  { label: 'Total P/L', value: '+$1,134.12', change: 27.66 },
  { label: '24h change', value: '−$45.10', change: -0.85 },
];

function ChangePill({ value }) {
  const isUp = value >= 0;
  const tone = isUp ? 'bg-profit/10 text-profit' : 'bg-loss/10 text-loss';
  return (
    <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium tabular-nums ${tone}`}>
      <span aria-hidden="true">{isUp ? '▲' : '▼'}</span>
      <span className="sr-only">{isUp ? 'up' : 'down'}</span>
      {Math.abs(value).toFixed(2)}%
    </span>
  );
}

function StatCard({ label, value, change }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 md:p-6">
      <p className="text-xs text-text-muted">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums md:text-3xl">{value}</p>
      <div className="mt-3">
        <ChangePill value={change} />
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wide">{title}</h2>
      {children}
    </section>
  );
}

export default function DesignPreview() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-semibold">Design preview</h1>
        <p className="mt-1 text-text-muted">Development only. Tokens and components from DESIGN.md.</p>
      </header>

      <Section title="Glass (DESIGN.md §10): floating surfaces over scrolling content">
        <GlassPreview />
      </Section>

      <Section title="StatCard">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STATS.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </Section>

      <Section title="Color tokens">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {TOKENS.map(([name, hex, use]) => (
            <div key={name} className="overflow-hidden rounded-xl border border-border bg-surface">
              <div className="h-14 border-b border-border" style={{ backgroundColor: `var(${name})` }} />
              <div className="p-3 text-xs">
                <p className="font-medium">{name}</p>
                <p className="text-text-muted tabular-nums">{hex}</p>
                <p className="mt-1 text-text-muted">{use}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Buttons (rounded-lg) and focus ring">
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      <Section title="Toast (4 s, top-right desktop / top-center mobile)">
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => toast.success('Transaction added')}>
            Show success toast
          </Button>
          <Button variant="secondary" onClick={() => toast.error('Could not reach the server')}>
            Show error toast
          </Button>
        </div>
      </Section>

      <Section title="Tabular numbers (columns line up)">
        <div className="w-full max-w-xs rounded-xl border border-border bg-surface p-4 text-right text-sm tabular-nums">
          <p>$97,000.12</p>
          <p>$1,111.00</p>
          <p>$0.000012</p>
        </div>
      </Section>
    </div>
  );
}
