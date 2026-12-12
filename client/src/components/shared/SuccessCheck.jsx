/**
 * D5 success moment (toast icon for a saved trade): the ring scales in (150ms), then the tick draws
 * itself (200ms). Neutral colour: green is kept for profit (DESIGN.md colour rules). The CSS lives in
 * index.css, so the global prefers-reduced-motion rule turns it into a static icon.
 */
export function SuccessCheck() {
  return (
    <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" className="success-ring" />
      <path
        d="M6 10.5l2.5 2.5L14 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="success-tick"
      />
    </svg>
  );
}
