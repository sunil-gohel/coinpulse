import { Toaster } from 'sonner';
import { useMediaQuery } from '@/hooks/use-media-query';

// DESIGN.md §5: top-right on desktop, top-center on mobile, auto-dismiss after 4 s.
export function AppToaster() {
  const isMobile = useMediaQuery('(max-width: 639px)');
  return (
    <Toaster
      theme="dark"
      position={isMobile ? 'top-center' : 'top-right'}
      duration={4000}
      toastOptions={{
        style: { background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' },
      }}
    />
  );
}
