import { Toaster } from 'sonner';
import { SuccessCheck } from '@/components/shared/SuccessCheck';
import { useMediaQuery } from '@/hooks/use-media-query';

// Toasts float above the page, so they are glass (DESIGN.md §10). Inline styles because sonner's
// own CSS sets the toast background with a more specific selector than a utility class.
const GLASS_TOAST_STYLE = {
  background: 'var(--glass-bg)',
  border: '1px solid var(--glass-border)',
  boxShadow: 'inset 0 1px 0 0 var(--glass-highlight), 0 8px 32px rgb(0 0 0 / 0.35)',
  WebkitBackdropFilter: 'var(--glass-filter)',
  backdropFilter: 'var(--glass-filter)',
  color: 'var(--text)',
};

// DESIGN.md §5: top-right on desktop, top-center on mobile, auto-dismiss after 4 s.
export function AppToaster() {
  const isMobile = useMediaQuery('(max-width: 639px)');
  return (
    <Toaster
      theme="dark"
      position={isMobile ? 'top-center' : 'top-right'}
      duration={4000}
      toastOptions={{ style: GLASS_TOAST_STYLE }}
      icons={{ success: <SuccessCheck /> }}
    />
  );
}
