import { isTestingHostname } from "@/config/constants";

interface TestingBannerProps {
  /** Override hostname (defaults to `window.location.hostname`). Useful for tests. */
  hostname?: string;
}

/**
 * Red environment notice banner displayed at the top of the app when accessed
 * via the testing domain (`terminschleuder.online` or `www.terminschleuder.online`).
 */
export function TestingBanner({ hostname }: TestingBannerProps) {
  const currentHost =
    hostname ??
    (typeof window !== "undefined" ? window.location.hostname : "");

  if (!isTestingHostname(currentHost)) {
    return null;
  }

  return (
    <div
      role="status"
      aria-label="Testing environment notice"
      className="bg-red-600 px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm dark:bg-red-700"
    >
      <span aria-hidden className="mr-1.5">
        ⚠️
      </span>
      You are on the testing system (terminschleuder.online). Data here is for
      testing only.
    </div>
  );
}
