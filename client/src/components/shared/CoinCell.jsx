import { useState } from 'react';

// DESIGN.md §5: 24px logo + name + muted symbol. The logo is decorative (the name is right next to it).
export function CoinCell({ image, name, symbol }) {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <span className="flex min-w-0 items-center gap-3">
      {image && !hasImageError ? (
        <img
          src={image}
          alt=""
          width={24}
          height={24}
          loading="lazy"
          onError={() => setHasImageError(true)}
          className="size-6 shrink-0 rounded-full"
        />
      ) : (
        <span
          aria-hidden="true"
          className="grid size-6 shrink-0 place-items-center rounded-full bg-surface-2 text-[10px] font-semibold text-text-muted"
        >
          {symbol?.charAt(0)}
        </span>
      )}
      <span className="min-w-0 truncate font-medium">{name}</span>
      <span className="shrink-0 text-sm text-text-muted uppercase">{symbol}</span>
    </span>
  );
}
