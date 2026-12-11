import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useSearchParams } from 'react-router';
import { AuthCard } from '@/components/auth/AuthCard';
import { FormField } from '@/components/forms/FormField';
import { PasswordInput } from '@/components/forms/PasswordInput';
import { SubmitButton } from '@/components/forms/SubmitButton';
import { Input } from '@/components/ui/input';
import { useRegister } from '@/hooks/use-auth';
import { fieldProps } from '@/lib/field-props';
import { registerSchema } from '@/lib/auth-schemas';
import { toastWithRetry } from '@/lib/form-errors';

export default function Register() {
  const [searchParams] = useSearchParams();
  const signUp = useRegister();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', password: '' },
  });

  // On success GuestRoute redirects to `next` or /dashboard.
  const onSubmit = (values) =>
    signUp.mutate(values, {
      onError: (error) => {
        if (error.code === 'EMAIL_TAKEN') {
          setError('email', { message: 'Email already in use' }, { shouldFocus: true });
        } else {
          toastWithRetry(error, () => onSubmit(values));
        }
      },
    });

  const loginLink = searchParams.has('next') ? `/login?${searchParams}` : '/login';

  return (
    <AuthCard
      title="Create your account"
      description="Track your crypto holdings and profit/loss in one place."
      footer={
        <>
          Already have an account?{' '}
          <Link to={loginLink} className="font-medium text-text underline underline-offset-4 hover:text-text-muted">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <FormField id="name" label="Name" error={errors.name?.message}>
          <Input autoComplete="name" {...fieldProps('name', errors.name)} {...register('name')} />
        </FormField>

        <FormField id="email" label="Email" error={errors.email?.message}>
          <Input type="email" autoComplete="email" inputMode="email" {...fieldProps('email', errors.email)} {...register('email')} />
        </FormField>

        <FormField
          id="password"
          label="Password"
          error={errors.password?.message}
          hint="At least 8 characters, with a letter and a number."
        >
          <PasswordInput
            autoComplete="new-password"
            {...fieldProps('password', errors.password, { hasHint: true })}
            {...register('password')}
          />
        </FormField>

        <SubmitButton isPending={signUp.isPending} pendingText="Creating account…">
          Create account
        </SubmitButton>
      </form>
    </AuthCard>
  );
}
