# Architecture

## Purpose

The terminschleuder **frontend** is the **official public, read-only React SPA** for the
[terminschleuder](../../backend) events platform. It serves the project homepage/overview,
legal pages (Imprint / Impressum, Privacy Policy / Datenschutzerklärung), and the full
public discovery interface: browse the city catalog, search events, filter by proximity /
city / org / type / attendance / date, page through results, inspect event detail with hero
images and provenance, and explore organizations, venues, and categories — plus interactive
Leaflet maps and browser geolocation.

It is a **completely distinct project** from the backend (own folder, own git repo). It
**never authenticates or writes**; it only issues `GET` requests to the read-only public
endpoints. Operator workflows live in the backend backoffice at `/admin/`.

## The defining constraint: origin-agnostic, same-origin-first API URL

A single built image runs against *any* environment (`terminschleuder.de` production,
`terminschleuder.online` testing, or local development) with no rebuild:

- The frontend defaults to **`window.location.origin`** (same-origin behind Caddy in
  [`Terminschleuder/deployment`](https://github.com/Terminschleuder/deployment), where
  Caddy routes `/api/*`, `/admin/*`, `/media/*`, and `/static/*` to the backend and `/*`
  to this frontend).
- When served on `terminschleuder.online` or `www.terminschleuder.online`, `TestingBanner`
  automatically renders a red top notice so the same container image clearly distinguishes
  testing from production (`terminschleuder.de`) at runtime.
- A user-set URL is persisted to `localStorage` (`terminschleuder.apiBaseUrl`) and
  always wins over the default.
- It can be changed any time from the **Settings** page (gear icon); "Reset to default"
  reverts to `window.location.origin`.
- `VITE_DEFAULT_API_URL` overrides the default at build time (e.g. `http://localhost:8000`
  for local Vite dev, or `""` to restore the first-run onboarding prompt) — the runtime
  value in `localStorage` still wins.

The backend also enables CORS for read-only `GET/HEAD/OPTIONS` from all origins, so
cross-origin local dev or external client embeddings work without a proxy.

## High-level data flow

```mermaid
flowchart LR
  subgraph Browser
    UI[React UI<br/>React Router]
    RQ[TanStack Query]
    Client[api/client.ts<br/>fetch + zod]
  end
  subgraph Build
    Vite[Vite build]
    Nginx[nginx static<br/>dist/]
  end
  Backend[(terminschleuder API<br/>/api/...)]
  OpenAPI[(backend OpenAPI<br/>schema)]

  UI --> RQ --> Client -->|GET, configured base URL| Backend
  Backend -->|JSON| Client --> RQ --> UI
  OpenAPI -.openapi-typescript.-> SchemaTS[src/api/schema.ts]
  Vite --> Nginx --> UI
```

## Request lifecycle

```mermaid
sequenceDiagram
  participant U as User
  participant Page as Page component
  participant Hook as useXxx hook (TanStack Query)
  participant Client as api/client.ts
  participant API as terminschleuder API

  U->>Page: navigate / interact
  Page->>Hook: useQuery(...)
  Hook->>Client: client.get("/api/...", query, signal)
  Client->>API: GET {base URL}/api/...?params
  API-->>Client: JSON (paginated or list)
  Client-->>Hook: parsed JSON
  Hook->>Client: Schema.parse(data) [zod]
  alt schema matches
    Hook-->>Page: data → render
  else schema drifts
    Hook-->>Page: zod throws → error state
  end
```

Key points:

- **`useApiClient`** builds an `ApiClient` memoized on `baseUrl`. TanStack Query keys
  embed `baseUrl`, so changing the API URL **invalidates and refetches everything**.
- **zod schemas** (`src/api/schemas.ts`) validate every list/detail response at runtime —
  a cheap **drift detector**. If the API and the schema disagree, zod throws and the UI
  shows a visible error instead of rendering garbage.
- **`AbortSignal`** is threaded from TanStack Query into `fetch`, so navigating away
  cancels in-flight requests.

## Tech stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Build | Vite 8 | dev server + production bundler |
| UI | React 19 + TypeScript (`strict`) | React Router v7 |
| Data | TanStack Query v5 | caching, pagination, loading/error/empty states |
| Styling | Tailwind CSS v4 | shadcn-style primitives, class-based `@custom-variant dark` + tristate Light / Dark / Auto switcher |
| Maps | react-leaflet v5 + Leaflet | OpenStreetMap tiles, geolocation; **lazy-loaded** |
| Validation | zod | runtime response-shape validation (drift detector) |
| Types | openapi-typescript | generated from backend OpenAPI → `src/api/schema.ts` |
| Tests | Vitest 4 + RTL + MSW | jsdom; MSW mocks the API |
| Serve | nginx (multi-stage Docker) | static `dist/`, SPA fallback, gzip, asset caching |

> **`vitest`'s major must stay in sync with `vite`'s major** — they share a transform
> pipeline; a mismatch silently breaks test loading. Bump them together.

## Configuration

All optional, build-time via `.env` (see `.env.example`). The runtime API URL set in
the browser always wins — these only override the default (`window.location.origin`).

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_DEFAULT_API_URL` | `window.location.origin` (fallback `https://terminschleuder.de`) | Overrides the default API URL used on first run. Set to `""` to restore the first-run onboarding prompt. |
| `VITE_MAP_TILES_URL` | OpenStreetMap | Override the Leaflet tile layer. |

## OpenAPI → TypeScript codegen

Types are generated from the backend's OpenAPI schema, not hand-maintained:

```bash
# 1. Export the schema from the backend:
cd ../backend
docker compose exec web python manage.py spectacular --file openapi.yaml --validate
# (or: curl http://localhost:8000/api/schema/?format=json -o ../frontend/openapi.json)

# 2. Regenerate:
cd ../frontend
npm run gen:types    # openapi-typescript openapi.json -o src/api/schema.ts
```

A committed `openapi.json` keeps the build working offline. After regenerating, align
`src/api/types.ts` and the zod schemas, then run the gate.

## Testing & CI

- **Unit/integration**: Vitest + React Testing Library, with MSW intercepting all network
  requests (`src/tests/setup.ts` runs `server.listen({ onUnhandledRequest: "error" })`).
- **Coverage areas**: API client, config/onboarding, formatters, the combobox, hero
  fallback, and the Cities/Events pages end-to-end (with MSW fixtures in `handlers.ts`).
- **CI** (`.github/workflows/ci.yml`): Node 22 → `npm ci` → `typecheck` → `lint` → `test`
  → `build`, uploading the `dist/` artifact. Mirrors the local gate exactly. Every commit
  that lands on `main` cuts a **CalVer release** (`YYYY.MINOR.0`, git tag `vYYYY.MINOR.0`):
  the release job versions, builds & pushes the image to ghcr.io tagged
  `<release-version>`/`latest`/`sha-<short>`, scans it with Trivy, then creates the git
  tag + GitHub Release. PRs and `develop` pushes never publish.

## Container & project layout

```mermaid
flowchart TB
  subgraph Dockerfile
    Build[node:26-alpine<br/>npm ci + npm run build]
    Run[nginx-unprivileged:alpine<br/>serves dist/ on :8080]
  end
  Build -->|copy dist/| Run
```

```
frontend/
├── src/
│   ├── api/        typed client, fetchers, zod schemas, OpenAPI-generated schema, types
│   ├── components/ ui primitives + feature components (events/cities/map/layout/config/common)
│   ├── config/     ApiConfig context/provider, localStorage, build-time constants
│   ├── hooks/      TanStack Query hooks (useEvents, useCities, useOrganizations, useVenues, …)
│   ├── lib/        small helpers (cn, formatters, geo, url, queryClient)
│   ├── pages/      one per route
│   └── tests/      Vitest + RTL + MSW fixtures/handlers/test-utils
├── docs/          this functional documentation
├── public/         static assets (incl. placeholder-hero.svg fallback)
├── Dockerfile      multi-stage node → nginx
├── nginx.conf      SPA fallback + gzip + hashed-asset caching (+ optional /api/ proxy)
├── openapi.json    committed backend schema (offline codegen)
└── package.json
```

## Bundle splitting

The framework (React/Router/TanStack Query) is split into a long-cacheable `vendor`
chunk, and **Leaflet is lazy-loaded**: `MapView` and the per-page `EventMap`/`CityMap`/
`VenueMap` wrappers are dynamic imports, so the map chunk is only downloaded when a user
actually opens a map. The initial load never pays for Leaflet.