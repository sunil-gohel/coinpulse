import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useTransactionDialog } from '@/features/portfolio/transaction-dialog-context';
import { useAuth } from '@/hooks/use-auth';
import { useShortcutsSetting } from '@/hooks/use-local-setting';

export const SEARCH_INPUT_ID = 'market-search';

// Typing in a field, or working inside a dialog or menu, must never trigger a shortcut.
function shouldIgnore(event) {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return true;
  const target = event.target;
  if (target.isContentEditable || target.closest?.('input, textarea, select')) return true;
  return Boolean(document.querySelector('[role="dialog"], [role="alertdialog"], [role="menu"]'));
}

/**
 * D3: `/` focuses the coin search (going to Markets first if needed); `N` opens "Add transaction".
 * Single-key shortcuts can be turned off in the account menu (WCAG 2.1.4 Character Key Shortcuts),
 * because speech-input users can trigger them by accident. Renders nothing.
 */
export function KeyboardShortcuts() {
  const [enabled] = useShortcutsSetting();
  const { user } = useAuth();
  const { open } = useTransactionDialog();
  const navigate = useNavigate();

  useEffect(() => {
    if (enabled !== 'on') return undefined;
    const onKeyDown = (event) => {
      if (shouldIgnore(event)) return;
      if (event.key === '/') {
        event.preventDefault(); // otherwise "/" is typed into the search it just focused
        const search = document.getElementById(SEARCH_INPUT_ID);
        if (search) search.focus();
        else navigate('/markets', { state: { focusSearch: true } });
      } else if ((event.key === 'n' || event.key === 'N') && user) {
        event.preventDefault();
        open();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [enabled, user, open, navigate]);

  return null;
}
