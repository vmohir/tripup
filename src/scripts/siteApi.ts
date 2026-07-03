const API_URL   = 'https://api.winoper.com/api/sale-website/public/tripup';
const CACHE_KEY = 'tripup_site_v1';
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
export const TOUR_QUICK_KEY = 'tripup_quick_v1_'; // per-tour list data, keyed by id

let inFlight: Promise<any> | null = null;

export async function getSiteData(): Promise<any> {
  // Return cached data if still fresh
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      const { data, ts } = JSON.parse(raw);
      if (Date.now() - ts < CACHE_TTL) return data;
    }
  } catch {}

  // Deduplicate: if a fetch is already in progress, share it
  if (inFlight) return inFlight;

  inFlight = fetch(API_URL)
    .then(r => r.json())
    .then(data => {
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ data, ts: Date.now() }));
        for (const t of (data?.saleWebsite?.futureTours ?? [])) {
          localStorage.setItem(TOUR_QUICK_KEY + t.id, JSON.stringify(t));
        }
      } catch {}
      inFlight = null;
      return data;
    })
    .catch(err => {
      inFlight = null;
      throw err;
    });

  return inFlight;
}
