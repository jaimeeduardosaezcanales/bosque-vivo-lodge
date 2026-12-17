"use client";

import { Moon, Sun } from "lucide-react";
import { THEME_STORAGE_KEY } from "@/lib/theme";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const nextIsLight = root.getAttribute("data-theme") !== "light";
    if (nextIsLight) {
      root.setAttribute("data-theme", "light");
      try {
        localStorage.setItem(THEME_STORAGE_KEY, "light");
      } catch {}
    } else {
      root.removeAttribute("data-theme");
      try {
        localStorage.setItem(THEME_STORAGE_KEY, "dark");
      } catch {}
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Cambiar tema claro u oscuro"
      className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] border border-ghost text-on-surface-variant hover:border-ghost-strong hover:text-on-surface transition-colors cursor-pointer"
    >
      <Sun className="h-4 w-4" data-theme-show="dark" aria-hidden="true" />
      <Moon className="h-4 w-4" data-theme-show="light" aria-hidden="true" />
    </button>
  );
}
