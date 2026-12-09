import { TriangleAlert } from 'lucide-react';

// USER_FLOWS Flow 4.4: shown when the API answers from the saved snapshot (`stale: true`).
export function StaleBanner({ updatedAt }) {
  const time = new Date(updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return (
    <p
      role="status"
      className="flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-warning"
    >
      <TriangleAlert className="size-4 shrink-0" aria-hidden="true" />
      Prices may be delayed. Last updated at {time}.
    </p>
  );
}
