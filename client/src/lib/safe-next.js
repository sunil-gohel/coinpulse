const DEFAULT_PATH = '/dashboard';

/**
 * Returns the `next` path to go to after login, or /dashboard.
 * Only same-site paths are allowed: "//evil.com" or "https://evil.com" would be an open redirect.
 */
export function getSafeNext(searchParams) {
  const next = searchParams.get('next');
  if (!next || !next.startsWith('/') || next.startsWith('//') || next.startsWith('/\\')) return DEFAULT_PATH;
  return next;
}
