import { Card } from "@/components/ui/card";

/**
 * Legal notice / Imprint (Impressum) page required for German/EU web services
 * (§ 5 DDG / § 18 Abs. 2 MStV). Replace the bracketed operator placeholders
 * before launching production.
 */
export function ImprintPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 py-2">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Imprint / Impressum
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Information pursuant to § 5 DDG (Digitale-Dienste-Gesetz)
        </p>
      </div>

      <Card className="space-y-3 p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Operator / Diensteanbieter
        </h2>
        <p>
          <strong>terminschleuder</strong>
          <br />
          [Operator Name / Organization]
          <br />
          [Street and House Number]
          <br />
          [Postal Code, City, Germany]
        </p>
      </Card>

      <Card className="space-y-3 p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Contact / Kontakt
        </h2>
        <p>
          Email: <span className="font-mono">[contact@terminschleuder.de]</span>
          <br />
          Source &amp; Issue Tracker:{" "}
          <a
            href="https://github.com/Terminschleuder"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            github.com/Terminschleuder
          </a>
        </p>
      </Card>

      <Card className="space-y-3 p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Editorial responsibility / Verantwortlich nach § 18 Abs. 2 MStV
        </h2>
        <p>
          [Responsible Person Name]
          <br />
          [Address as above]
        </p>
      </Card>

      <Card className="space-y-3 p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Liability for content &amp; external links
        </h2>
        <p>
          Event listings are curated by operators or extracted from public
          third-party organizer sources and reviewed before publication. While we
          strive for accuracy, we assume no liability for the completeness,
          timeliness, or accuracy of event dates, locations, or external links.
          The respective organizers and operators of linked third-party websites
          are solely responsible for their content.
        </p>
      </Card>

      <Card className="space-y-3 p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Open-source license &amp; data attributions
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Software published under the{" "}
            <strong>Apache License 2.0</strong>.
          </li>
          <li>
            Map tiles &amp; data ©{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              OpenStreetMap contributors
            </a>
            .
          </li>
          <li>
            European city gazetteer derived from{" "}
            <a
              href="https://www.geonames.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              GeoNames
            </a>{" "}
            (CC BY 4.0).
          </li>
        </ul>
      </Card>
    </div>
  );
}
