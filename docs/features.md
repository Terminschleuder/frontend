# Features — page guide

This is a visitor and contributor guide to the terminschleuder frontend: what each page
is for and which read-only API capabilities it uses.

> Routes are defined in `src/router.tsx`. The default route (`/`) is the Home / project
> overview page. When accessed on `terminschleuder.online` or `www.terminschleuder.online`,
> a red **testing environment banner** is displayed at the top of every page. A tristate
> **Light / Dark / Auto** theme switcher in the header follows OS `prefers-color-scheme`
> by default (`Auto`) or locks to `Light`/`Dark` (persisted in `localStorage`).

## Home & About — `/` and `/about`

The public landing page (migrated from the backend's former marketing template):

- Project summary with primary calls to action (**Explore events**, **Browse cities**,
  **Explore the API**, **Backend / Admin**).
- Platform capability overview (proximity search, city gazetteer, ingestion & provenance,
  multi-tenant ownership, read-only public API, open web frontend).
- Live API `curl` + JSON example dynamically bound to the active origin / configured API URL.

## Events — `/events`

The discovery centerpiece: proximity search, exact-city filter, and scalar filters.

- **Proximity toggle** (radio): *None* / *Near a city* / *Near coordinates*.
  - *Near a city* → a **typeable city combobox** (`valueKey="slug"`) → `near_city=<slug>`
    (+ optional `radius_km`; blank = the city's `default_radius_km`). Results are
    annotated with `distance` and **online events are excluded**; ordering is ignored.
  - *Near coordinates* → lat/lon inputs + **"use my location"** geolocation (needs a
    secure origin) → `lat`/`lon`/`radius_km`.
- **City (exact venue.city)** → a **typeable city combobox** (`valueKey="name"`) →
  `city=<name>`. Distinct from `near_city` — it's an exact `venue.city` text match, not
  proximity, and does not exclude online events or annotate distance.
- **Organization / Event type / Attendance / Starts after / Starts before** filters,
  **Search**, **Order by** (disabled while a real proximity filter is active),
  **pagination + page size**.
- **List & Map tabs** — the map lazily loads Leaflet only when opened.
- The `status` filter is intentionally absent (the public queryset forces `published`).

See `docs/api-reference.md` → Events for the full param table.

## Event detail — `/events/:id`

A single event, fully expanded, with provenance.

- **Hero image banner** — falls back to a branded SVG placeholder when `hero_image` is null.
- Full description, **date** (absolute + relative), **venue + map** (lazily loaded, only
  when the event has a location), **organization** link, **categories**, **capacity**.
- **Provenance** — `original_url` / `original_platform`, nested `source`, and
  `promoted_from` (the observation it was promoted from).
- Lifecycle timestamps (published / created / updated, relative).
  → `GET /api/events/<id>/`

## Cities — `/cities`

The European city gazetteer browser.

- **Search** by name, **filter** by country code, **order** (name / population), **paginate**.
  → `GET /api/cities/`
- **Load all** toggle → fetches the full unpaginated catalog → `GET /api/cities/all/`
  (~2131 cities). Used by the map tab and the comboboxes elsewhere.
- **Map tab** — Leaflet markers for the loaded cities → lazily-loaded map chunk.
- **Find events near this city** — links to the Events page with `near_city=<slug>`.

## Organizations — `/organizations` and `/organizations/:slug`

- List with search, ordering, pagination → `GET /api/organizations/`.
- Organization detail page showing profile + its **published events** →
  `GET /api/organizations/<slug>/` and `GET /api/organizations/<slug>/events/`.

## Venues — `/venues`

- Search, **city filter**, ordering, pagination, and a mini-map per venue (lazy).
  → `GET /api/venues/`

## Categories — `/categories`

- Search + pagination of the category catalog. → `GET /api/categories/`

## Legal pages — `/imprint` (`/impressum`) and `/privacy` (`/datenschutz`)

- **Imprint / Impressum** — legal notice pursuant to § 5 DDG / § 18 Abs. 2 MStV (with
  operator contact placeholders ready to populate for production), open-source license,
  and OpenStreetMap / GeoNames attributions.
- **Privacy Policy / Datenschutzerklärung** — GDPR / DSGVO notice covering server access
  logs, strictly functional `localStorage` keys (`terminschleuder.theme`,
  `terminschleuder.apiBaseUrl`), optional browser geolocation, lazy-loaded OpenStreetMap
  map tiles, directory data, and data subject rights.

## Settings — `/settings`

- **API configuration UI**: edit / save / reset the base URL (defaults to
  `window.location.origin`), **test connection** (`GET /api/schema/`), links to
  Swagger / ReDoc / raw OpenAPI schema, and list of endpoints consumed.
