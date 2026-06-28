/**
 * Module-level in-memory cache.
 * Persists across warm Lambda invocations on Netlify, so a single
 * function instance serves many requests without re-fetching.
 */

interface CacheEntry {
  data: unknown;
  expires: number;
}

const store = new Map<string, CacheEntry>();

/** Default TTL: 10 minutes */
const DEFAULT_TTL = 10 * 60 * 1000;

export async function fetchCached<T>(url: string, ttlMs = DEFAULT_TTL): Promise<T | null> {
  const now = Date.now();
  const hit = store.get(url);
  if (hit && hit.expires > now) return hit.data as T;

  try {
    const data: T = await fetch(url).then(r => r.json());
    store.set(url, { data, expires: now + ttlMs });
    return data;
  } catch {
    return null;
  }
}
