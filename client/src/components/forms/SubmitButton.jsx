import { LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Disabled while submitting so a double click cannot send the form twice.
export function SubmitButton({ isPending, pendingText, children, ...props }) {
  return (
    <Button type="submit" size="lg" className="h-11 w-full" disabled={isPending} aria-busy={isPending} {...props}>
      {isPending && <LoaderCircle className="animate-spin" aria-hidden="true" />}
      {isPending ? pendingText : children}
    </Button>
  );
}
