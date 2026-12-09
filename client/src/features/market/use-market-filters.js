import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { useDebouncedCallback } from '@/hooks/use-debounced-callback';

const SEARCH_DEBOUNCE_MS = 300;

const toPage = (value) => {
  const page = Number.parseInt(value, 10);
  return Number.isInteger(page) && page > 0 ? page : 1;
};

/**
 * Search text and page live in the URL (`/markets?search=sol&page=2`), so a refresh or a shared
 * link opens the same view. The input updates instantly; the URL (and the request) after 300 ms.
 */
export function useMarketFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';
  const page = toPage(searchParams.get('page'));

  const [searchInput, setSearchInput] = useState(search);
  const [syncedSearch, setSyncedSearch] = useState(search);
  // Back/forward can change the URL without typing; copy it into the input (React's
  // "adjust state when a prop changes" pattern, instead of an effect).
  if (search !== syncedSearch) {
    setSyncedSearch(search);
    setSearchInput(search);
  }

  const commitSearch = useDebouncedCallback((value) => {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set('search', value);
    else next.delete('search');
    next.delete('page'); // a new search starts on page 1
    // Replace, so every pause while typing does not add a history entry.
    setSearchParams(next, { replace: true });
  }, SEARCH_DEBOUNCE_MS);

  const onSearchChange = (value) => {
    setSearchInput(value);
    commitSearch(value);
  };

  const setPage = (nextPage) => {
    const next = new URLSearchParams(searchParams);
    if (nextPage > 1) next.set('page', String(nextPage));
    else next.delete('page');
    setSearchParams(next);
  };

  return { search: search.trim(), page, searchInput, onSearchChange, setPage };
}
