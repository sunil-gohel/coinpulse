import { useId, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { LoaderCircle, Search } from 'lucide-react';
import { CoinCell } from '@/components/shared/CoinCell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useDebouncedCallback } from '@/hooks/use-debounced-callback';
import { api } from '@/lib/api-client';
import { cn } from '@/lib/utils';

const SEARCH_DELAY_MS = 300; // USER_FLOWS Flow 4.2
const MAX_RESULTS = 8;

function useCoinSearch(query) {
  return useQuery({
    queryKey: ['market', 'search', query],
    queryFn: () => api.get('/market/search', { params: { q: query } }),
    enabled: query.length > 0,
    staleTime: 10 * 60_000,
  });
}

/**
 * USER_FLOWS Flow 6.2: search any coin (not only watchlist or top 100) inside the form.
 * WAI-ARIA combobox: the input keeps focus, arrow keys move the active option, Enter picks it.
 * Results are rendered inline (not a popover) so they are never clipped by the sheet's scroll area.
 */
export function CoinCombobox({ id, value, onChange, disabled, error }) {
  const listId = useId();
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [focusSearch, setFocusSearch] = useState(false); // after "Change", typing goes straight to search
  const updateQuery = useDebouncedCallback((next) => setQuery(next.trim()), SEARCH_DELAY_MS);
  const search = useCoinSearch(query);
  const results = (search.data?.results ?? []).slice(0, MAX_RESULTS);
  const isOpen = query.length > 0 && text.trim().length > 0;

  if (value) {
    return (
      <div className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-border bg-surface-2 px-3">
        <CoinCell image={value.image} name={value.name} symbol={value.symbol} />
        {!disabled && (
          <Button
            type="button"
            variant="ghost"
            className="h-9 px-3"
            aria-label={`Change coin (now ${value.name})`}
            onClick={() => {
              setFocusSearch(true);
              onChange(null);
            }}
          >
            Change
          </Button>
        )}
      </div>
    );
  }

  const pick = (coin) => {
    onChange({ id: coin.id, symbol: coin.symbol, name: coin.name, image: coin.thumb ?? '' });
    setText('');
    setQuery('');
  };

  const onKeyDown = (event) => {
    if (!isOpen || results.length === 0) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (i + step + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault(); // pick the coin, don't submit the form
      pick(results[active]);
    }
  };

  return (
    <div className="space-y-2">
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted"
          aria-hidden="true"
        />
        <Input
          id={id}
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={isOpen && results[active] ? `${listId}-${active}` : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          autoComplete="off"
          autoFocus={focusSearch}
          placeholder="Search a coin, e.g. Bitcoin or SOL"
          className="pl-9"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setActive(0);
            updateQuery(event.target.value);
          }}
          onKeyDown={onKeyDown}
        />
        {search.isFetching && (
          <LoaderCircle
            className="absolute top-1/2 right-3 size-4 -translate-y-1/2 animate-spin text-text-muted"
            aria-hidden="true"
          />
        )}
      </div>
      <ul id={listId} role="listbox" aria-label="Coins" hidden={!isOpen} className="space-y-1">
        {results.map((coin, index) => (
          <li
            key={coin.id}
            id={`${listId}-${index}`}
            role="option"
            aria-selected={index === active}
            onMouseDown={(event) => event.preventDefault()} // keep focus in the input
            onClick={() => pick(coin)}
            onMouseEnter={() => setActive(index)}
            className={cn(
              'flex min-h-11 cursor-pointer items-center rounded-lg px-3',
              index === active && 'bg-white/10',
            )}
          >
            <CoinCell image={coin.thumb} name={coin.name} symbol={coin.symbol} />
          </li>
        ))}
      </ul>
      {/* Outside the listbox: a listbox may only contain options. */}
      <p role="status" className="px-3 text-sm empty:hidden">
        {isOpen && !search.isFetching && search.isSuccess && results.length === 0 && (
          <span className="text-glass-text-muted">No coins match “{query}”.</span>
        )}
        {isOpen && search.isError && <span className="text-loss">{search.error.message}</span>}
      </p>
    </div>
  );
}
