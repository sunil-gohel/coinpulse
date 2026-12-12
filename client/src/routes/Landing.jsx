import { LoaderCircle } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { FeatureGrid } from '@/features/landing/FeatureGrid';
import { PnlMath } from '@/features/landing/PnlMath';
import { ProductPreview } from '@/features/landing/ProductPreview';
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
      <Button size="lg" className="h-11 px-6" onClick={demo.start} disabled={demo.isPending} aria-busy={demo.isPending}>
        {demo.isPending && <LoaderCircle className="animate-spin" aria-hidden="true" />}
        {demo.isPending ? 'Opening demo…' : 'Try demo'}
      </Button>
      <Button asChild variant="secondary" size="lg" className="h-11 px-6">
        <Link to="/register">Sign up free</Link>
      </Button>
    </div>
  );
}

// D4: Landing A (left-aligned, calm, the product as the hero image) + Landing B's math section.
export default function Landing() {
  const { user } = useAuth();

  return (
    <>
      <section aria-labelledby="hero-title" className="pt-6 md:pt-16">
        <p className="text-sm font-medium text-text-muted">Free crypto portfolio tracker</p>
        {/* DESIGN.md §3: the headline is the landing's one hero-size element. */}
        <h1 id="hero-title" className="mt-4 max-w-4xl text-headline font-semibold text-balance sm:text-display md:text-hero">
          Know your real profit and loss. <span className="text-text-muted">No exchange login needed.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base text-pretty text-text-muted md:text-lg">
          Log your buys and sells by hand. CoinPulse shows your holdings, average buy price and P/L with live prices,
          and every number comes from your own transactions.
        </p>
        <div className="mt-8">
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
        <ProductPreview />
      </section>

      <FeatureGrid />
      <PnlMath />

      <section aria-labelledby="cta-title" className="mt-24 rounded-2xl bg-surface p-6 md:mt-32 md:p-10">
        <h2 id="cta-title" className="text-2xl font-semibold md:text-3xl">
          Check the numbers yourself
        </h2>
        <p className="mt-2 max-w-xl text-text-muted">
          The demo has a few coins, buys and sells already logged, so you can redo every sum before you add your own.
        </p>
        <div className="mt-6">
          <PrimaryActions />
        </div>
      </section>

      <div className="mt-12">
        <CoinGeckoAttribution />
      </div>
    </>
  );
}
