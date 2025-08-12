"use client";

import { useEffect, useState } from "react";
import { initializeTheme } from "@/utils/theme";

/**
 * Theme Provider Component
 * Initializes theme on the client side to prevent hydration mismatches
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Initialize theme immediately when component mounts
    initializeTheme();
    setMounted(true);
  }, []);

  // Prevent hydration mismatch by only rendering after mount
  if (!mounted) {
    return <>{children}</>;
  }

  return <>{children}</>;
}
