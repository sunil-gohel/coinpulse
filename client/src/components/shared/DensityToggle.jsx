import { SegmentedControl } from '@/components/shared/SegmentedControl';
import { useDensity } from '@/hooks/use-local-setting';
import { cn } from '@/lib/utils';

const OPTIONS = [
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'compact', label: 'Compact' },
];

/**
 * D3 "dense when needed": one saved choice for every data table (Markets, Transactions).
 * Hidden below 640px, where tables become cards and density does not apply.
 */
export function DensityToggle({ className }) {
  const [density, setDensity] = useDensity();
  return (
    <SegmentedControl
      label="Table density"
      value={density}
      onChange={setDensity}
      options={OPTIONS}
      className={cn('hidden bg-surface sm:grid', className)}
    />
  );
}
