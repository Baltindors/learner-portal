// Only same-app paths are allowed so ?redirect= can't be used as an open redirect.
export function getSafeRedirect(router, raw, fallback = { name: 'home' }) {
  if (typeof raw !== 'string' || !raw.startsWith('/') || raw.startsWith('//') || raw.startsWith('/\\')) {
    return fallback;
  }

  const resolved = router.resolve(raw);
  if (!resolved.matched.length || resolved.name === 'login') return fallback;

  return resolved.fullPath;
}
