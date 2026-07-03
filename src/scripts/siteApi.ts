const API_URL   = 'https://api.winoper.com/api/sale-website/public/tripup';
const CACHE_KEY = 'tripup_site_v1';
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

const TOURS_MAP_KEY = 'tripup_tours_v1';
const TOURS_MAX  = 100;
const TOURS_EVICT = 20;

let inFlight: Promise<any> | null = null;

function readToursMap(): Record<string, any> {
  try { return JSON.parse(localStorage.getItem(TOURS_MAP_KEY) || '{}'); } catch { return {}; }
}

function writeToursMap(map: Record<string, any>) {
  const entries = Object.values(map);
  if (entries.length > TOURS_MAX) {
    entries.sort((a, b) => (a._cachedAt ?? 0) - (b._cachedAt ?? 0));
    for (const t of entries.slice(0, TOURS_EVICT)) delete map[String(t.id)];
  }
  try { localStorage.setItem(TOURS_MAP_KEY, JSON.stringify(map)); } catch {}
}

export function getQuickTour(id: number): any | null {
  const map = readToursMap();
  return map[String(id)] ?? null;
}

export function upsertQuickTour(entry: any) {
  if (!entry?.id) return;
  const map = readToursMap();
  map[String(entry.id)] = { ...entry, _cachedAt: Date.now() };
  writeToursMap(map);
}

function upsertQuickTours(tours: any[]) {
  if (!tours.length) return;
  const map = readToursMap();
  const now = Date.now();
  for (const t of tours) {
    if (t?.id) map[String(t.id)] = { ...t, _cachedAt: now };
  }
  writeToursMap(map);
}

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
        upsertQuickTours(data?.saleWebsite?.futureTours ?? []);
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
