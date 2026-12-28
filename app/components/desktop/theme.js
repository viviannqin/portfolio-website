"use client";
import { useCallback, useEffect, useState } from "react";

export const THEMES = [
  { id: "morning", icon: "☀", label: "Morning" },
  { id: "sunset", icon: "◐", label: "Sunset" },
  { id: "night", icon: "☾", label: "Night" },
];

export const THEME_IDS = THEMES.map((t) => t.id);

export function useTheme() {
  const [theme, setThemeState] = useState(null);

  useEffect(() => {
    setThemeState(document.documentElement.dataset.theme || "night");
  }, []);

  const setTheme = useCallback((next) => {
    if (!THEME_IDS.includes(next)) return;
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setThemeState(next);
  }, []);

  return [theme, setTheme];
}
