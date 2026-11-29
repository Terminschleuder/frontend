import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";

/**
 * Privacy Policy / Data Protection Notice (Datenschutzerklärung, GDPR / DSGVO).
 * Accurately documents what data the terminschleuder platform does (and does
 * not) process.
 */
export function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 py-2">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Privacy Policy / Datenschutzerklärung
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Information pursuant to Art. 13 &amp; 14 GDPR (DSGVO)
        </p>
      </div>

      <Card className="space-y-2 p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          1. Overview &amp; Controller
        </h2>
        <p>
          The public terminschleuder frontend is designed to minimize data
          collection: it requires <strong>no user account</strong>, sets{" "}
          <strong>no tracking or marketing cookies</strong>, and embeds{" "}
          <strong>no third-party analytics or advertising scripts</strong>.
        </p>
        <p>
          Responsible controller (Verantwortlicher) is the operator listed in
          the{" "}
          <Link to="/imprint" className="underline">
            Imprint / Impressum
          </Link>
          .
        </p>
      </Card>

      <Card className="space-y-2 p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          2. Server access logs
        </h2>
        <p>
          When you access this website or its API, our web server / reverse
          proxy processes standard technical connection data (IP address,
          timestamp, requested path, HTTP status code, user agent) to deliver
          the service and protect against abuse. Legal basis: Art. 6(1)(f) GDPR
          (legitimate interest in secure, reliable operation). Logs are rotated
          and not merged with other data sources.
        </p>
      </Card>

      <Card className="space-y-2 p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          3. Local browser storage (localStorage)
        </h2>
        <p>
          The frontend uses browser <code>localStorage</code> solely for
          strictly functional user preferences that stay on your device:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <code>terminschleuder.theme</code> — remembers your light, dark, or
            auto theme choice.
          </li>
          <li>
            <code>terminschleuder.apiBaseUrl</code> — remembers an optional
            custom API URL if you change it in Settings.
          </li>
        </ul>
        <p>
          No personal identifiers are stored, and you can clear these values at
          any time in your browser settings or via the Settings page.
        </p>
      </Card>

      <Card className="space-y-2 p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          4. Optional browser geolocation
        </h2>
        <p>
          If you explicitly click &ldquo;Use my location&rdquo; on the Events
          page, your browser asks for permission to share your coordinates. The
          latitude and longitude are used solely to issue the proximity search
          request to the events API and are not persisted in any user profile.
          Legal basis: Art. 6(1)(a) GDPR (your explicit browser consent).
        </p>
      </Card>

      <Card className="space-y-2 p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          5. Interactive maps (OpenStreetMap)
        </h2>
        <p>
          Map views are lazy-loaded and only activate when you explicitly open a
          map tab or view an event with a venue map. When active, your browser
          loads map tiles directly from OpenStreetMap tile servers, which
          receives your IP address and standard HTTP request headers. For
          details, see the{" "}
          <a
            href="https://osmfoundation.org/wiki/Privacy_Policy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            OpenStreetMap Foundation Privacy Policy
          </a>
          .
        </p>
      </Card>

      <Card className="space-y-2 p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          6. Event &amp; organizer directory data
        </h2>
        <p>
          Public event listings include event titles, schedules, venue
          addresses, organization names, and links to the original event source.
          If you represent an organization or believe a listing contains
          inaccurate or personal information that should be updated or removed,
          please contact the operator listed in the{" "}
          <Link to="/imprint" className="underline">
            Imprint
          </Link>
          .
        </p>
      </Card>

      <Card className="space-y-2 p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          7. Your rights under the GDPR
        </h2>
        <p>
          You have the right to request access (Art. 15 GDPR), rectification
          (Art. 16), erasure (Art. 17), restriction of processing (Art. 18),
          data portability (Art. 20), and to object to processing (Art. 21), as
          well as the right to lodge a complaint with a competent data
          protection supervisory authority (Art. 77 GDPR).
        </p>
      </Card>
    </div>
  );
}
