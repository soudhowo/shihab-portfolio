"use client"

import { Moon, Sun } from "lucide-react"
import { useNbTheme } from "./use-theme"

export function ThemeToggle() {
  const { theme, toggle } = useNbTheme()
  return (
    <button
      type="button"
      onClick={toggle}
      className="nb-btn bg-surface px-3 py-2 text-surface-fg"
      aria-label={theme === "light" ? "Switch to night mode" : "Switch to day mode"}
      title={theme === "light" ? "Night mode" : "Day mode"}
    >
      {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  )
}
