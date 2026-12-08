import { Link } from 'react-router';
import { Button } from '@/components/ui/button';

/**
 * DESIGN.md §5: icon + one-line message + primary action.
 * `action` is `{ label, to }` for navigation or `{ label, onClick }` for an in-page action.
 */
export function EmptyState({ icon: Icon, message, action }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-border px-6 py-12 text-center">
      {Icon && (
        <span className="grid size-12 place-items-center rounded-full bg-surface-2 text-text-muted">
          <Icon className="size-6" aria-hidden="true" />
        </span>
      )}
      <p className="max-w-sm text-text-muted">{message}</p>
      {action &&
        (action.to ? (
          <Button asChild className="h-11 px-5">
            <Link to={action.to}>{action.label}</Link>
          </Button>
        ) : (
          <Button className="h-11 px-5" onClick={action.onClick}>
            {action.label}
          </Button>
        ))}
    </div>
  );
}
