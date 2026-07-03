# TripUp — CLAUDE.md

Persian RTL tour website built with Astro 7 (static), replicating tripup.winoper.com.

## Workflow

**Always commit and push after every code change.** No exceptions — every task ends with a `git commit` + `git push`.

## Stack

- **Astro 7** with `output: 'static'` — no server, no adapter
- **Netlify** for hosting (temporary); site is host-agnostic static HTML/JS/CSS
- **Vazirmatn** font, RTL layout throughout
- Node 22.11 constraint

## Architecture — fully static + client-side fetch

The site is **100% static**. There is no server. All Winoper API calls happen in the **browser at runtime**, not at build time and not on a server.

- If Winoper is down → page renders empty/loading state
- If data changes in Winoper → visible on next page load (within cache TTL)
- Tour capacity and booking are always live (fetched fresh on each tour detail page load)

This was a deliberate choice: tour data changes multiple times a day, capacity is critical to be real-time, and there are no Winoper webhooks to trigger rebuilds. Build-time fetching would produce stale data within hours.

## API & Data

### Primary endpoint

```
GET https://api.winoper.com/api/sale-website/public/tripup
```

Returns `saleWebsite` with:
- `futureTours[]` — list of upcoming tours (id, title, price, start, end, photo, cityName, style, styleId, remainingCapacity, tags)
- `metaData` — site stats (toursHeldCount, toursHeldDayCount, onlineSaleCount, passengersCount)

### Tour detail endpoint

```
GET https://api.winoper.com/api/Tour/{id}?sellerId=305
```

Returns full tour info including `photos[]`, `styleName`, `sessions[]` (with price, capacity, startTime, endTime), `services`, `checklists`, `refundRules`, `description`, `dailyProgram`, etc.

### Winoper CORS

The Winoper API has CORS configured and allows browser requests from any origin. This is confirmed by the fact that the booking form POST (`/api/tour/{id}/reservation/session/{sessionId}`) already worked client-side before the static migration.

### Client-side caching (`src/scripts/siteApi.ts`)

`getSiteData()` — fetches the primary endpoint with two layers of caching:

1. **In-flight dedup**: if two components call `getSiteData()` simultaneously (e.g. `index.astro` and `Footer.astro` on the same page), they share the same Promise — only one network request fires.
2. **localStorage cache**: result is stored with a timestamp. For 5 minutes after the first fetch, any page load reads from localStorage without hitting the network.

**Always use `getSiteData()` for the primary endpoint** — never call it with a raw `fetch` directly. The tour detail endpoint (`/api/Tour/{id}`) is fetched directly since each tour page has a unique URL and no dedup is needed.

### Data flow

1. `index.astro` — client script calls `getSiteData()`, builds hero slider + tour grid in the DOM
2. `Header.astro` — static, no API call; nav categories are hardcoded ("تورهای یک روزه", "تورهای چند روزه")
3. `Footer.astro` — client script calls `getSiteData()`, updates stat values in the DOM
4. `tour/index.astro` — client script fetches tour detail API directly, renders full page content

## Key files

| File | Purpose |
|------|---------|
| `src/scripts/siteApi.ts` | `getSiteData()` with in-flight dedup + localStorage cache (5 min TTL) |
| `src/data/tours.ts` | `ApiTour` interface, `formatDate`, `netlifyImg`, image helpers (kept for reference) |
| `src/components/Header.astro` | Fixed transparent→solid header, nav pill, static categories |
| `src/components/Footer.astro` | Stats strip (populated client-side) + footer body |
| `src/pages/index.astro` | Homepage: static shell, hero + tour grid built by client JS |
| `src/pages/tour/index.astro` | Tour detail page: static shell, all content built by client JS |
| `src/pages/tracking.astro` | Static page |
| `src/layouts/Layout.astro` | Global CSS vars (amber scale for `--green-*`), Vazirmatn font |
| `public/_redirects` | Netlify rewrite: `/tour/*` → `/tour/index.html` (Netlify-specific) |

## CSS scoping — critical rule

Astro scopes `<style>` tags by adding a `data-astro-cid-*` attribute to elements at build time. **Elements created by JavaScript at runtime do NOT get this attribute**, so scoped CSS won't apply to them.

**Any CSS that targets dynamically-created elements must use `<style is:global>`.**

This applies to all hero elements (`.hs-title`, `.hs-info-panel`, `.hs-card`, etc.), all tour cards (`.tour-card`, `.card-body`, etc.), and all tour detail content (`.info-grid`, `.section-block`, `.rich-html`, etc.) — everything in `index.astro` and `tour/index.astro` is JS-built and requires `is:global`.

## Image handling

`imgUrl(url, w, h?)` (defined inline in each page script) wraps Winoper CDN URLs in the Netlify Image CDN (`/.netlify/images?url=...`). Returns the original URL on localhost because `/.netlify/images` doesn't work with the local dev server.

## Nav categories

Static: "تورهای یک روزه" (`one-day`) and "تورهای چند روزه" (`multi-day`). Category links go to `/?category=one-day#tours` or `/?category=multi-day#tours`. The homepage filter script reads `?category=` on load and shows/hides `.tour-item` elements by their `data-style` attribute. Tours are classified by comparing `start` and `end` date strings: same date = one-day, different = multi-day.

## Tour detail URL routing

Tour detail URLs are `/tour/{id}` (e.g. `/tour/12345`). There is only one static file: `tour/index.html`. The client script reads the ID from `location.pathname`:

```js
const tourId = parseInt(location.pathname.replace(/^\/tour\//, '').replace(/\/$/, ''), 10);
```

On Netlify, `public/_redirects` rewrites `/tour/*` → `/tour/index.html` so Netlify serves the right file. **Other hosts need an equivalent rule** (Vercel: `vercel.json` rewrites; Nginx: `try_files`; Apache: `.htaccess`). Alternatively, switching to `?id=` query params would make routing host-agnostic.

## Local dev

```
netlify dev
```

Runs at `localhost:4323` (or similar). Use `netlify dev` rather than `astro dev` to get the Netlify image CDN working locally.
