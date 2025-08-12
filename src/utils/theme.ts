export type Theme = "light" | "dark";

/**
 * Get the current theme from localStorage or default to 'light'
 */
export function getTheme(): Theme {
  if (typeof window === "undefined") return "light";

  const stored = localStorage.getItem("theme") as Theme;
  return stored || "light";
}

/**
 * Set the theme and persist to localStorage
 */
export function setTheme(theme: Theme): void {
  if (typeof window === "undefined") return;

  localStorage.setItem("theme", theme);
  document.documentElement.setAttribute("data-theme", theme);
}

/**
 * Toggle between light and dark themes
 */
export function toggleTheme(): Theme {
  const current = getTheme();
  const newTheme: Theme = current === "light" ? "dark" : "light";
  setTheme(newTheme);
  return newTheme;
}

/**
 * Initialize theme on page load
 */
export function initializeTheme(): void {
  if (typeof window === "undefined") return;

  const theme = getTheme();
  setTheme(theme);
}

/**
 * Check if the user prefers dark mode
 */
export function prefersDarkMode(): boolean {
  if (typeof window === "undefined") return false;

  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

/**
 * Get system theme preference
 */
export function getSystemTheme(): Theme {
  return prefersDarkMode() ? "dark" : "light";
}
