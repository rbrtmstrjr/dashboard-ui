"use client";

import { useState, useEffect } from "react";
import {
  getTheme,
  setTheme,
  toggleTheme,
  initializeTheme,
  getSystemTheme,
} from "@/utils/theme";
import type { Theme } from "@/utils/theme";

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Initialize theme on mount
    initializeTheme();
    setThemeState(getTheme());
    setMounted(true);
  }, []);

  const changeTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    setThemeState(newTheme);
  };

  const switchTheme = () => {
    const newTheme = toggleTheme();
    setThemeState(newTheme);
  };

  const useSystemTheme = () => {
    const systemTheme = getSystemTheme();
    changeTheme(systemTheme);
  };

  // Prevent hydration mismatch
  if (!mounted) {
    return {
      theme: "light" as Theme,
      toggleTheme: () => {},
      setTheme: () => {},
      useSystemTheme: () => {},
      mounted: false,
    };
  }

  return {
    theme,
    toggleTheme: switchTheme,
    setTheme: changeTheme,
    useSystemTheme,
    mounted,
  };
}
