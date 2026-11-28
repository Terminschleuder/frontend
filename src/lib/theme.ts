export type ThemePreference = "auto" | "light" | "dark";

export const THEME_STORAGE_KEY = "terminschleuder.theme";

/** Load the stored theme preference, defaulting to "auto". */
export function loadThemePreference(): ThemePreference {
  try {
    if (typeof localStorage !== "undefined") {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "light" || stored === "dark" || stored === "auto") {
        return stored;
      }
    }
  } catch {
    /* ignore storage errors (e.g. private browsing restrictions) */
  }
  return "auto";
}

/** Persist the theme preference to localStorage. */
export function saveThemePreference(preference: ThemePreference): void {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(THEME_STORAGE_KEY, preference);
    }
  } catch {
    /* ignore */
  }
}

/** Query whether the OS/browser currently prefers dark mode. */
export function getSystemPrefersDark(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

/** Resolve whether dark mode should be active for a preference + OS state. */
export function resolveIsDark(
  preference: ThemePreference,
  systemPrefersDark: boolean,
): boolean {
  if (preference === "dark") return true;
  if (preference === "light") return false;
  return systemPrefersDark;
}

/** Apply `.dark` class and `data-theme` attribute to `<html>`. */
export function applyTheme(
  preference: ThemePreference,
  systemPrefersDark = getSystemPrefersDark(),
): boolean {
  const isDark = resolveIsDark(preference, systemPrefersDark);
  if (typeof document !== "undefined") {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    root.dataset.theme = preference;
  }
  return isDark;
}
