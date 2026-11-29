/**
 * Build/runtime constants for the terminschleuder frontend.
 *
 * By default the frontend uses `window.location.origin` (same-origin behind
 * Caddy, which routes `/api/*` to the backend and `/*` to this SPA), so one
 * container image works identically on `terminschleuder.de` (prod),
 * `terminschleuder.online` (testing), or any custom domain with no rebuild.
 *
 * It remains adjustable in the Settings page (persisted to localStorage) and
 * overridable at build time via `VITE_DEFAULT_API_URL`.
 */

export const STORAGE_KEY = "terminschleuder.apiBaseUrl";

function detectOriginDefault(): string {
  if (
    typeof window !== "undefined" &&
    window.location?.origin &&
    window.location.origin !== "null"
  ) {
    return window.location.origin;
  }
  return "https://terminschleuder.de";
}

/**
 * Built-in default API base URL — defaults to the current origin when running
 * in a browser (same-origin behind Caddy). Override at build time with
 * `VITE_DEFAULT_API_URL` (setting it to an empty string restores the first-run
 * onboarding prompt).
 */
export const DEFAULT_API_URL: string =
  import.meta.env.VITE_DEFAULT_API_URL ?? detectOriginDefault();

/** Map tile layer (OSM). Override via VITE_MAP_TILES_URL for a custom provider. */
export const MAP_TILES_URL: string =
  import.meta.env.VITE_MAP_TILES_URL ??
  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

export const MAP_TILES_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

/** Default page size for list views (the backend caps at 1000). */
export const DEFAULT_PAGE_SIZE = 25;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

const TESTING_HOSTNAMES = new Set([
  "terminschleuder.online",
  "www.terminschleuder.online",
]);

/** Return true if the given hostname belongs to the testing environment. */
export function isTestingHostname(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase().replace(/\.$/, "");
  return TESTING_HOSTNAMES.has(normalized);
}