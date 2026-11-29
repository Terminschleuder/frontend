# terminschleuder frontend

![License](https://img.shields.io/badge/license-Apache--2.0-blue)
![Node](https://img.shields.io/badge/node-22-green)

The **official public React + TypeScript web frontend** for the
[terminschleuder](../backend) geospatial events platform. It serves the project
landing/overview page, legal pages (**Imprint / Impressum**, **Privacy Policy /
Datenschutzerklärung**), and the full public discovery interface: city catalog +
search, proximity by city and by coordinates (`near_city` vs `lat/lon`),
event-type / attendance / org / date filters, ordering, pagination,
organizations + their events, venues, categories, event detail with hero images
and provenance — plus interactive Leaflet maps and browser geolocation.

In deployed environments (via
[`Terminschleuder/deployment`](https://github.com/Terminschleuder/deployment)),
Caddy serves the frontend and backend under a **single domain**
(`terminschleuder.de` for production, `terminschleuder.online` for testing),
routing `/api/*`, `/admin/*`, `/media/*`, and `/static/*` to the backend and
everything else to this frontend. The frontend defaults its API base URL to
`window.location.origin` (and remains overridable in Settings via
`localStorage`), so **one Docker image runs against any environment with no
rebuild**.

> This is a **completely distinct project** from `../backend` (own folder, own
> git repo). It only reads the public API; it never authenticates or writes.

## Contents

- [Stack](#stack)
- [Prerequisites](#prerequisites)
- [Develop](#develop)
- [Scripts](#scripts)
- [Regenerating types](#regenerating-types)
- [Run with Docker](#run-with-docker)
- [Deployment](#deployment)
- [Features & pages](#features--pages)
- [Configuration](#configuration)
- [Documentation](#documentation)
- [Notes & caveats](#notes--caveats)
- [Troubleshooting](#troubleshooting)
- [License](#license)

## Stack

- **Vite + React 19 + TypeScript** (`strict`), React Router v7
- **TanStack Query v5** (caching, pagination, loading/error/empty states)
- **Tailwind CSS v4** + shadcn-style primitives, tristate Light / Dark / Auto theme switcher
- **react-leaflet** + OpenStreetMap tiles, "use my location" geolocation
- **zod** runtime validation of response shapes (drift detector)
- **openapi-typescript** — types generated from the backend's OpenAPI schema
  (single source of truth; see [Regenerating types](#regenerating-types))
- **Vitest + React Testing Library + MSW** for tests

## Prerequisites

For local development against a local API, the **backend must be running,
seeded, and CORS-enabled**:

```bash
cd ../backend
./start.sh                                   # db + web on :8000
docker compose exec web python manage.py seed_cities      # 2131-city gazetteer
docker compose exec web python manage.py seed_demo        # optional sample data + hero images
```

## Develop

> **Container-first.** Node and npm are **not installed on the host** — servers
> only pull the container image, and we keep the local environment identical to CI.
> Run install / build / test inside a `node:22-alpine` container (see
> [`AGENTS.md`](AGENTS.md) and [`CONTRIBUTING.md`](CONTRIBUTING.md)).

```bash
# Install dependencies (inside the container, once):
docker run --rm -v "$(pwd):/app" -w /app node:22-alpine sh -c "npm ci"

# Dev server:
docker run --rm -p 5173:5173 -v "$(pwd):/app" -w /app node:22-alpine \
  sh -c "npm run dev -- --host 0.0.0.0"

# (optional) regenerate src/api/schema.ts from the committed openapi.json:
docker run --rm -v "$(pwd):/app" -w /app node:22-alpine sh -c "npm run gen:types"
```

Open http://localhost:5173. Because local Vite dev runs on `:5173` while the
local Django backend runs on `:8000`, either set
`VITE_DEFAULT_API_URL=http://localhost:8000` in `.env.local` or change the API
URL in **Settings** (gear icon) to `http://localhost:8000`.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | `tsc -b && vite build` → `dist/` |
| `npm run preview` | preview the production build |
| `npm run typecheck` | `tsc -b` (the real typecheck — app + node project references) |
| `npm run lint` | ESLint |
| `npm run test` | Vitest (jsdom + MSW) |
| `npm run test:watch` | Vitest watch mode |
| `npm run format` | Prettier (write) |
| `npm run gen:types` | regenerate types from `openapi.json` |

## Regenerating types

Types are generated from the backend's OpenAPI schema, not hand-maintained:

```bash
# from the backend, export the schema:
cd ../backend
docker compose exec web python manage.py spectacular --file openapi.yaml --validate
# (or: curl http://localhost:8000/api/schema/?format=json -o ../frontend/openapi.json)

# from the frontend, regenerate:
cd ../frontend
npm run gen:types    # openapi-typescript openapi.json -o src/api/schema.ts
```

A committed `openapi.json` is included so the build works offline. Re-run the
two steps above after any backend serializer change.

## Run with Docker

The published image is all you need — **no clone required**. Pull it and run:

```bash
docker pull ghcr.io/terminschleuder/frontend:latest
docker run -p 8080:8080 ghcr.io/terminschleuder/frontend:latest
# open http://localhost:8080 (set a custom API URL in Settings if not behind Caddy)
```

To build from source instead (e.g. for an unreleased change):

```bash
docker build -t terminschleuder-frontend .
docker run -p 8080:8080 terminschleuder-frontend
```

The runtime image is `nginxinc/nginx-unprivileged` (non-root, listens on 8080 —
no privileged port binding).

## Deployment

### Standard server deployment (Docker Compose + Caddy)

On the dedicated testing (`terminschleuder.online`) and production
(`terminschleuder.de`) servers, deployment is handled by the
[`Terminschleuder/deployment`](https://github.com/Terminschleuder/deployment)
repository. Caddy terminates HTTPS and proxies `/api/*`, `/admin/*`, `/media/*`,
and `/static/*` to `backend:8000` and all other routes to `frontend:8080`.
Because `DEFAULT_API_URL` uses `window.location.origin`, zero runtime env vars
or rebuilds are needed.

### Standalone container hoster

| Field | Value |
| --- | --- |
| Image | `ghcr.io/terminschleuder/frontend:<release-version>` (or `latest`) |
| Env vars | **none** — zero runtime env vars required |
| Port | `8080` |
| Volume | none |

### Container images & releases

CI (`.github/workflows/ci.yml`) typechecks, lints, tests, and builds on every push to
`main`/`develop`, every tag, and every PR. Every commit that lands on `main` cuts a
**CalVer release** (`YYYY.MINOR.0`, git tag `vYYYY.MINOR.0`): the release job versions,
builds & pushes the image to the **GitHub Container Registry** tagged `<release-version>`,
`latest`, and `sha-<short>`, scans it with Trivy, then creates the git tag + GitHub
Release. PRs and `develop` pushes never publish:

```bash
docker pull ghcr.io/terminschleuder/frontend:latest
docker pull ghcr.io/terminschleuder/frontend:<release-version>
```

Development follows a `develop` → `main` cycle: work lands on `develop`, PRs to `main`
build and publish. Direct pushes to `main` are blocked by branch protection.

## Features & pages

- **Home & About** (`/` and `/about`) — project landing page, feature overview,
  quick links to Events, Cities, API docs, and the Backend / Admin backoffice (`/admin/`),
  plus a live API example using the active origin.
- **Events** (`/events`) — proximity toggle (near a city / near coordinates with
  "use my location" / none), exact `city` filter vs `near_city` — both as typeable
  city comboboxes — plus organization / event-type / attendance / date-range filters,
  search, ordering, pagination, list & map tabs.
- **Event detail** (`/events/:id`) — hero image banner (falls back to a branded SVG
  placeholder), full description, venue + map, organization link, categories, capacity,
  provenance (`original_url`, `original_platform`, nested `source` / `promoted_from`),
  lifecycle timestamps.
- **Cities** (`/cities`) — search, country filter, ordering, pagination, "load all"
  unpaginated catalog, map tab, and "Find events near this city".
- **Organizations** (`/organizations`, `/organizations/:slug`), **Venues** (`/venues`),
  and **Categories** (`/categories`).
- **Legal pages** — **Imprint / Impressum** (`/imprint`, `/impressum`) and **Privacy
  Policy / Datenschutzerklärung** (`/privacy`, `/datenschutz`).
- **Testing environment banner** — automatically displays a prominent red top banner
  when accessed via `terminschleuder.online` or `www.terminschleuder.online` so visitors
  cannot mistake the testing server for production (`terminschleuder.de`).
- **Settings** (`/settings`) — API base URL configuration, connection test, links to
  Swagger/ReDoc/OpenAPI schema, and list of endpoints consumed.

## Notes & caveats

- **Geolocation** requires a secure origin (`https://` or `localhost`); on plain
  HTTP non-localhost it silently won't work.
- **Map tiles** are OpenStreetMap — attribution is rendered on every map and in the
  footer; respect the [OSM tile usage policy](https://operations.osmfoundation.org/policies/tiles/).
- **`/api/cities/all/`** returns ~2131 cities in one response — fetched lazily on
  the map tab, when "load all" is toggled, or when a city combobox is focused.
- Read-only: no register/login/token/api-keys UI — operators manage data in the
  backend backoffice at `/admin/`.
- **Bundle splitting**: React/Router/TanStack Query are split into a long-cacheable
  `vendor` chunk, and **Leaflet is lazy-loaded** only when a map is opened.

## Configuration

All optional, build-time via `.env` (see [`.env.example`](.env.example)). Any runtime
API URL set in Settings (`localStorage`) always wins.

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_DEFAULT_API_URL` | `window.location.origin` (fallback `https://terminschleuder.de`) | Overrides the default API URL used on first run. Set to `http://localhost:8000` for local Vite dev, or `""` to show the first-run onboarding prompt. |
| `VITE_MAP_TILES_URL` | OpenStreetMap | Override the Leaflet tile layer. |

## Documentation

| Document | Scope |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Rules for AI agents editing this repo (the one-rule, container-first gate, gotchas). |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to set up, run the gate, and regenerate types. |
| [`docs/README.md`](docs/README.md) | Index of the functional documentation. |
| [`docs/architecture.md`](docs/architecture.md) | High-level design, request lifecycle, tech stack, config, project layout. |
| [`docs/api-reference.md`](docs/api-reference.md) | Every read-only endpoint the SPA consumes, with param tables. |
| [`docs/data-model.md`](docs/data-model.md) | The client-side TypeScript types as an ER diagram + field tables. |
| [`docs/features.md`](docs/features.md) | Per-page guide covering public pages, discovery views, legal pages, and settings. |

## Project structure

```
src/
├── api/        typed client, fetchers, zod schemas, OpenAPI-generated schema, types
├── components/ ui primitives + feature components (events/cities/map/layout/config/common)
├── config/     ApiConfig context/provider, localStorage, build-time constants
├── hooks/      TanStack Query hooks (useEvents, useCities, useOrganizations, useVenues, …)
├── lib/        small helpers (cn, formatters, geo, url, queryClient)
├── pages/      Home, Events, EventDetail, Cities, Organizations, Venues, Categories, Imprint, Privacy, Settings
└── tests/      Vitest + RTL + MSW fixtures/handlers/test-utils
docs/           functional documentation
public/         static assets (incl. placeholder-hero.svg fallback)
Dockerfile      multi-stage node → nginx
nginx.conf      SPA fallback + gzip + hashed-asset caching (+ optional /api/ proxy)
openapi.json    committed backend schema (offline codegen)
```

## Troubleshooting

- **CORS errors / "connection test" fails** — verify the backend is running and
  reachable at the configured URL (in deployed environments Caddy proxies `/api/*` on
  the same origin; in local dev set Settings to `http://localhost:8000`).
- **Geolocation does nothing** — requires a secure origin (`https://` or `localhost`).
- **Resetting a custom API URL** — open Settings and click **Reset to default**
  (clears `terminschleuder.apiBaseUrl` in `localStorage` and reverts to
  `window.location.origin`).
- **`tsc --noEmit` passes but `tsc -b` fails** — `tsc -b` is the real typecheck
  (project references); always use `npm run typecheck`.

## License

Apache License 2.0 — see [`LICENSE`](LICENSE). Third-party libraries and their
licenses are inventoried in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
