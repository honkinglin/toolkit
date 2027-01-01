'use client';

import { useCallback, useMemo, useState } from 'react';
import { useHydrated } from './use-hydrated';

/**
 * Computes a value in the browser, and again on refresh. Returns an empty string while
 * prerendering, so a random value is never written into the static HTML.
 */
export function useComputedRefreshable(compute: () => string) {
  const hydrated = useHydrated();
  const [refreshKey, setRefreshKey] = useState(0);

  const value = useMemo(
    () => (hydrated ? compute() : ''),
    // refreshKey is not read: changing it is what forces a new value.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [compute, hydrated, refreshKey]
  );

  const refresh = useCallback(() => setRefreshKey((previous) => previous + 1), []);

  return [value, refresh] as const;
}
