import { LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Save, plus "Save & add another" for logging a batch of trades (research F3, A8).
 * The pressed button's `value` tells the submit handler which one was used.
 */
export function TransactionActions({ isEdit, isPending }) {
  const spinner = isPending && <LoaderCircle className="animate-spin" aria-hidden="true" />;
  return (
    <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row">
      {!isEdit && (
        <Button type="submit" value="another" variant="secondary" className="h-11 sm:flex-1" disabled={isPending}>
          Save & add another
        </Button>
      )}
      <Button type="submit" value="close" className="h-11 sm:flex-1" disabled={isPending} aria-busy={isPending}>
        {spinner}
        {isPending ? 'Saving…' : isEdit ? 'Save changes' : 'Save'}
      </Button>
    </div>
  );
}
