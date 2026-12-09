// PRD constraint: the CoinGecko Demo plan requires attribution wherever its data is shown.
export function CoinGeckoAttribution() {
  return (
    <footer className="text-center text-xs text-text-muted">
      Data provided by{' '}
      <a
        href="https://www.coingecko.com"
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 hover:text-text"
      >
        CoinGecko
      </a>
    </footer>
  );
}
