import { ToggleGroup } from 'radix-ui';
import { cn } from '@/lib/utils';

/**
 * Two or three options side by side (Buy / Sell, Holdings / Transactions).
 * Radix ToggleGroup gives arrow-key navigation; an empty value is ignored so one option stays on.
 * options: [{ value, label, activeClassName? }]
 */
export function SegmentedControl({ value, onChange, options, label, className }) {
  return (
    <ToggleGroup.Root
      type="single"
      value={value}
      onValueChange={(next) => next && onChange(next)}
      aria-label={label}
      className={cn('grid auto-cols-fr grid-flow-col gap-1 rounded-lg bg-black/25 p-1', className)}
    >
      {options.map((option) => (
        <ToggleGroup.Item
          key={option.value}
          value={option.value}
          className={cn(
            'min-h-10 rounded-md px-3 text-sm font-medium text-glass-text-muted transition-colors hover:text-text',
            'data-[state=on]:bg-surface-2 data-[state=on]:text-text data-[state=on]:shadow-sm',
            option.activeClassName,
          )}
        >
          {option.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
