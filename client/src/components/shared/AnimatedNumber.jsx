import { useAnimatedNumber } from '@/hooks/use-animated-number';

/** A number that ticks to its new value (D5). `format` turns it into text, e.g. formatCurrency. */
export function AnimatedNumber({ value, format }) {
  return format(useAnimatedNumber(value));
}
