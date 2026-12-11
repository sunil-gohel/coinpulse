import { LoaderCircle } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { FeatureGrid } from '@/features/landing/FeatureGrid';
import { useDemoLogin } from '@/features/landing/use-demo-login';
import { CoinGeckoAttribution } from '@/features/market/CoinGeckoAttribution';
import { useAuth } from '@/hooks/use-auth';

// "Try demo" comes first: research (findings F7) shows some people won't sign up before they look.
function PrimaryActions() {
  const { user } = useAuth();
  const demo = useDemoLogin();

  if (user) {
    return (
      <Button asChild size="lg" className="h-11 px-6">
        <Link to="/dashboard">Go to your dashboard</Link>
      </Button>
    );
  }

  return (
    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
      <Button
        size="lg"
        className="h-11 px-6"
        onClick={demo.start}
        disabled={demo.isPending}
        aria-busy={demo.isPending}
      >
        {demo.isPending && <LoaderCircle className="animate-spin" aria-hidden="true" />}
        {demo.isPending ? 'Opening demo…' : 'Try demo'}
      </Button>
      <Button asChild variant="secondary" size="lg" className="h-11 px-6">
        <Link to="/register">Sign up free</Link>
      </Button>
    </div>
  );
}

export default function Landing() {
  const { user } = useAuth();

  return (
    <>
      <section aria-labelledby="hero-title" className="mx-auto flex max-w-3xl flex-col items-center pt-6 text-center md:pt-16">
        <p className="text-sm font-medium text-text-muted">Free crypto portfolio tracker</p>
        <h1 id="hero-title" className="mt-3 text-3xl font-semibold text-balance md:text-5xl md:leading-tight">
          Know your real profit and loss. No exchange login needed.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-pretty text-text-muted md:text-lg">
          Log your buys and sells by hand. CoinPulse shows your holdings, average buy price and P/L with live prices,
          and every number comes from your own transactions.
        </p>
        <div className="mt-8 flex w-full justify-center">
          <PrimaryActions />
        </div>
        {!user && (
          <p className="mt-4 text-sm text-text-muted">
            The demo opens a sample portfolio, no sign-up needed. Have an account?{' '}
            <Link to="/login" className="font-medium text-text underline underline-offset-4 hover:text-text-muted">
              Log in
            </Link>
          </p>
        )}
      </section>

      <FeatureGrid />

      <section
        aria-labelledby="cta-title"
        className="mt-20 flex flex-col items-center rounded-xl bg-surface p-6 text-center md:p-10"
      >
        <h2 id="cta-title" className="text-2xl font-semibold">
          See it with real numbers
        </h2>
        <p className="mt-2 max-w-xl text-text-muted">
          The demo has a few coins, buys and sells already logged, so you can check every number before you add your own.
        </p>
        <div className="mt-6 flex w-full justify-center">
          <PrimaryActions />
        </div>
      </section>

      <div className="mt-12">
        <CoinGeckoAttribution />
      </div>
    </>
  );
}
