import { useAuth } from '@/hooks/use-auth';
import { AccountMenu } from './AccountMenu';
import { AuthButtons } from './AuthButtons';

/** The account menu for logged-in users, "Log in" / "Sign up" for everyone else. */
export function AccountArea({ authClassName, ...menuProps }) {
  const { user } = useAuth();
  return user ? <AccountMenu {...menuProps} /> : <AuthButtons className={authClassName} />;
}
