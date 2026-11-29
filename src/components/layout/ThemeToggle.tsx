import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import {
  applyTheme,
  loadThemePreference,
  saveThemePreference,
  type ThemePreference,
} from "@/lib/theme";

const OPTIONS: { value: ThemePreference; label: string; icon: string }[] = [
  { value: "light", label: "Light", icon: "☀️" },
  { value: "dark", label: "Dark", icon: "🌙" },
  { value: "auto", label: "Auto", icon: "💻" },
];

/**
 * Tristate theme switcher (Light / Dark / Auto) persisted to localStorage.
 * Toggles `.dark` on `<html>` (matched by `@custom-variant dark` in styles.css)
 * and reacts live to OS `prefers-color-scheme` changes while in Auto mode.
 */
export function ThemeToggle() {
  const [preference, setPreference] = useState<ThemePreference>(() =>
    loadThemePreference(),
  );

  useEffect(() => {
    applyTheme(preference);
    saveThemePreference(preference);

    if (
      preference !== "auto" ||
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => {
      applyTheme("auto", event.matches);
    };

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }

    // Legacy Safari fallback
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, [preference]);

  return (
    <div
      role="group"
      aria-label="Theme mode"
      className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 p-0.5 text-xs dark:border-slate-700 dark:bg-slate-900"
    >
      {OPTIONS.map((opt) => {
        const active = preference === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-label={opt.label}
            aria-pressed={active}
            title={`Theme: ${opt.label}`}
            onClick={() => setPreference(opt.value)}
            className={cn(
              "inline-flex items-center gap-1 rounded px-2 py-1 font-medium transition-colors",
              active
                ? "bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-slate-50"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100",
            )}
          >
            <span aria-hidden>{opt.icon}</span>
            <span className="hidden sm:inline">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
