import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import {
  THEME_STORAGE_KEY,
  applyTheme,
  loadThemePreference,
  resolveIsDark,
} from "@/lib/theme";

type ChangeHandler = (e: MediaQueryListEvent) => void;

function mockMatchMedia(initialDark: boolean) {
  let matches = initialDark;
  const listeners = new Set<ChangeHandler>();

  const mql = {
    get matches() {
      return matches;
    },
    media: "(prefers-color-scheme: dark)",
    onchange: null,
    addEventListener: vi.fn((event: string, cb: ChangeHandler) => {
      if (event === "change") listeners.add(cb);
    }),
    removeEventListener: vi.fn((event: string, cb: ChangeHandler) => {
      if (event === "change") listeners.delete(cb);
    }),
    addListener: vi.fn((cb: ChangeHandler) => listeners.add(cb)),
    removeListener: vi.fn((cb: ChangeHandler) => listeners.delete(cb)),
    dispatchEvent: vi.fn(() => true),
  };

  window.matchMedia = vi.fn(
    () => mql as unknown as MediaQueryList,
  ) as unknown as typeof window.matchMedia;

  return {
    setSystemDark(nextDark: boolean) {
      matches = nextDark;
      const evt = { matches: nextDark } as MediaQueryListEvent;
      for (const cb of listeners) cb(evt);
    },
  };
}

let originalMatchMedia: typeof window.matchMedia;

beforeEach(() => {
  originalMatchMedia = window.matchMedia;
  localStorage.clear();
  document.documentElement.classList.remove("dark");
  delete document.documentElement.dataset.theme;
});

afterEach(() => {
  window.matchMedia = originalMatchMedia;
});

describe("theme helpers", () => {
  it("defaults to auto when nothing or an invalid value is stored", () => {
    expect(loadThemePreference()).toBe("auto");
    localStorage.setItem(THEME_STORAGE_KEY, "invalid");
    expect(loadThemePreference()).toBe("auto");
  });

  it("resolves dark state accurately for auto, light, and dark", () => {
    expect(resolveIsDark("dark", false)).toBe(true);
    expect(resolveIsDark("dark", true)).toBe(true);
    expect(resolveIsDark("light", false)).toBe(false);
    expect(resolveIsDark("light", true)).toBe(false);
    expect(resolveIsDark("auto", false)).toBe(false);
    expect(resolveIsDark("auto", true)).toBe(true);
  });

  it("applies .dark class and data-theme attribute to documentElement", () => {
    applyTheme("dark", false);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.dataset.theme).toBe("dark");

    applyTheme("light", true);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(document.documentElement.dataset.theme).toBe("light");
  });
});

describe("ThemeToggle (tristate light/dark/auto)", () => {
  it("defaults to Auto and follows OS dark mode, then allows forcing Light", () => {
    mockMatchMedia(true);
    render(<ThemeToggle />);

    expect(screen.getByRole("button", { name: /auto/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    // Explicitly switching to Light must turn .dark OFF even though OS is dark.
    fireEvent.click(screen.getByRole("button", { name: /light/i }));
    expect(screen.getByRole("button", { name: /light/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });

  it("allows forcing Dark when OS is light and reacts live to OS changes in Auto mode", () => {
    const system = mockMatchMedia(false);
    render(<ThemeToggle />);

    expect(document.documentElement.classList.contains("dark")).toBe(false);

    // Force Dark
    fireEvent.click(screen.getByRole("button", { name: /dark/i }));
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");

    // Return to Auto (OS is currently light -> .dark removed)
    fireEvent.click(screen.getByRole("button", { name: /auto/i }));
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("auto");

    // OS switches to dark while in Auto mode -> .dark applied live
    act(() => {
      system.setSystemDark(true);
    });
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
});
