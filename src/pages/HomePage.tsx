import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { useApiConfig } from "@/config/useApiConfig";
import { joinUrl } from "@/lib/url";

const FEATURES = [
  {
    icon: "📍",
    title: "Proximity search",
    body: "Find events near a city (gazetteer centroid) or near arbitrary latitude/longitude with a configurable radius. Online events are excluded from proximity results and distance is annotated on every hit.",
  },
  {
    icon: "🗺️",
    title: "City gazetteer",
    body: "A 2,000+ European city catalog backed by PostGIS with slugs, coordinates, and per-city default radii — powering city filtering and interactive map views.",
  },
  {
    icon: "🔗",
    title: "Ingestion & provenance",
    body: "An extraction pipeline pulls from approved sources into an observation queue; operators review and promote observations into canonical events with original URL, platform, and source provenance.",
  },
  {
    icon: "🏢",
    title: "Multi-tenant ownership",
    body: "Organizations own their events and sources through group-based permissions. Service accounts and API keys scope automated ingestion access cleanly.",
  },
  {
    icon: "🛡️",
    title: "Read-only public API",
    body: "Anonymous clients get safe, read-only GET access to events, cities, venues, organizations, and categories — CORS-enabled and self-describing via OpenAPI 3.",
  },
  {
    icon: "🌐",
    title: "Open web platform",
    body: "A fast React + TypeScript web frontend with filters, proximity search, interactive maps, pagination, and full API integration — deployed behind a single domain.",
  },
];

/**
 * Public landing and project overview page (migrated from the backend's old
 * marketing template so the frontend owns all public-facing pages).
 */
export function HomePage() {
  const { baseUrl } = useApiConfig();
  const exampleOrigin = baseUrl || "https://terminschleuder.de";

  return (
    <div className="space-y-12 py-4">
      <section className="mx-auto max-w-3xl space-y-6 text-center">
        <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-medium text-sky-700 dark:border-slate-800 dark:bg-slate-900 dark:text-sky-400">
          events · nearby · now
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-50">
          Find events, wherever you are.
        </h1>
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          terminschleuder is a geospatial events discovery platform. Browse local
          meetups, conferences, and community gatherings near any city or
          coordinates, powered by a 2,000+ European city gazetteer, curated
          ingestion with full provenance, and a public read-only REST API.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <Link
            to="/events"
            className="inline-flex items-center justify-center rounded-md bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-200"
          >
            Explore events →
          </Link>
          <Link
            to="/cities"
            className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Browse cities
          </Link>
          <a
            href={joinUrl(exampleOrigin, "/api/schema/swagger-ui/")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Explore the API
          </a>
          <a
            href={joinUrl(exampleOrigin, "/admin/")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Backend / Admin
          </a>
        </div>
      </section>

      <section className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold tracking-tight">
            Built for open event discovery
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            A public catalog and self-describing read-only API — ready for both
            visitors and external integrations.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Card key={f.title} className="space-y-2 p-5">
              <div className="text-2xl" aria-hidden>
                {f.icon}
              </div>
              <h3 className="text-base font-semibold">{f.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {f.body}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold">Public API example</h2>
          <div className="flex gap-4 text-xs">
            <a
              href={joinUrl(exampleOrigin, "/api/schema/swagger-ui/")}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Swagger UI
            </a>
            <a
              href={joinUrl(exampleOrigin, "/api/schema/redoc/")}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              ReDoc
            </a>
            <a
              href={joinUrl(exampleOrigin, "/api/schema/")}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              OpenAPI schema
            </a>
          </div>
        </div>
        <Card className="overflow-hidden border-slate-800 bg-slate-950 p-0 text-slate-200">
          <div className="flex gap-2 border-b border-slate-800 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
{`$ curl "${exampleOrigin}/api/events/?near_city=berlin-de&radius_km=20"

{
  "count": 45,
  "next": "${exampleOrigin}/api/events/?near_city=berlin-de&radius_km=20&page=2",
  "results": [
    {
      "title": "Berlin Python Meetup #42",
      "starts_at": "2026-09-08T17:00:00Z",
      "attendance_mode": "physical",
      "distance": 0.43,
      "venue": { "city": "Berlin" },
      "hero_image": "${exampleOrigin}/media/events/hero/example.png"
    }
  ]
}`}
          </pre>
        </Card>
      </section>
    </div>
  );
}
