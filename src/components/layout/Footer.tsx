import { Link } from "react-router-dom";
import { useApiConfig } from "@/config/useApiConfig";
import { joinUrl } from "@/lib/url";

export function Footer() {
  const { baseUrl } = useApiConfig();
  return (
    <footer className="border-t border-slate-200 py-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-0.5">
          <p className="font-medium text-slate-700 dark:text-slate-300">
            terminschleuder · geospatial events discovery
          </p>
          <p className="text-slate-400">
            Apache License 2.0 · Map data © OpenStreetMap contributors
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-4 gap-y-1.5"
        >
          <Link to="/about" className="hover:underline">
            About
          </Link>
          <a
            href={joinUrl(baseUrl, "/api/schema/swagger-ui/")}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            API Docs
          </a>
          <a
            href={joinUrl(baseUrl, "/admin/")}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Backoffice
          </a>
          <a
            href="https://github.com/Terminschleuder"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Source
          </a>
          <Link to="/imprint" className="hover:underline">
            Imprint
          </Link>
          <Link to="/privacy" className="hover:underline">
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
