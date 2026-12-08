import { toast } from 'sonner';

// DESIGN.md §5: toasts with a button stay longer than the default 4 s, so there is time to use it.
export const ACTION_TOAST_DURATION_MS = 10_000;

/** USER_FLOWS Flow 1: network and server problems are shown as a toast with a Retry button. */
export function toastWithRetry(error, retry) {
  toast.error(error.message, {
    duration: ACTION_TOAST_DURATION_MS,
    action: { label: 'Retry', onClick: retry },
  });
}
