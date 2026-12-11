import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useSearchParams } from 'react-router';
import { AuthCard } from '@/components/auth/AuthCard';
import { FormField } from '@/components/forms/FormField';
import { PasswordInput } from '@/components/forms/PasswordInput';
import { SubmitButton } from '@/components/forms/SubmitButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLogin } from '@/hooks/use-auth';
import { fieldProps } from '@/lib/field-props';
import { DEMO_CREDENTIALS, loginSchema } from '@/lib/auth-schemas';
import { toastWithRetry } from '@/lib/form-errors';

export default function Login() {
  const [searchParams] = useSearchParams();
  const login = useLogin();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched', // errors appear on blur, then update while typing
    defaultValues: { email: '', password: '' },
  });

  // On success GuestRoute redirects to `next` or /dashboard.
  const onSubmit = (values) =>
    login.mutate(values, {
      onError: (error) => {
        if (error.status === 401) {
          // Never say whether the email or the password was wrong (USER_FLOWS Flow 2).
          setError('root', { message: 'Email or password is incorrect' });
        } else {
          toastWithRetry(error, () => onSubmit(values));
        }
      },
    });

  const loginAsDemo = () => {
    reset(DEMO_CREDENTIALS);
    onSubmit(DEMO_CREDENTIALS);
  };

  const registerLink = searchParams.has('next') ? `/register?${searchParams}` : '/register';

  return (
    <AuthCard
      title="Log in"
      description="Welcome back. Log in to see your portfolio."
      footer={
        <>
          New to CoinPulse?{' '}
          <Link to={registerLink} className="font-medium text-text underline underline-offset-4 hover:text-text-muted">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <FormField id="email" label="Email" error={errors.email?.message}>
          <Input type="email" autoComplete="email" inputMode="email" {...fieldProps('email', errors.email)} {...register('email')} />
        </FormField>

        <FormField id="password" label="Password" error={errors.password?.message}>
          <PasswordInput
            autoComplete="current-password"
            {...fieldProps('password', errors.password)}
            {...register('password')}
          />
        </FormField>

        {errors.root && (
          <p role="alert" className="rounded-lg bg-loss/10 px-3 py-2 text-sm text-loss">
            {errors.root.message}
          </p>
        )}

        <SubmitButton isPending={login.isPending} pendingText="Logging in…">
          Log in
        </SubmitButton>
      </form>

      <div className="my-4 flex items-center gap-3 text-xs text-text-muted" aria-hidden="true">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>

      <Button
        variant="secondary"
        size="lg"
        className="h-11 w-full"
        // Keep focus in the form: a blur here would show "required" errors, push this button
        // down mid-click and make the click miss.
        onMouseDown={(event) => event.preventDefault()}
        onClick={loginAsDemo}
        disabled={login.isPending}
      >
        Try the demo account
      </Button>
    </AuthCard>
  );
}
