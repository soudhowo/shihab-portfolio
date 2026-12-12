"use client"

import { useCallback, useEffect, useState } from "react"

export type NbTheme = "light" | "dark"

export function useNbTheme() {
  const [theme, setTheme] = useState<NbTheme>("light")

  useEffect(() => {
    const current = document.documentElement.dataset.theme
    if (current === "dark" || current === "light") setTheme(current)
  }, [])

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next: NbTheme = prev === "light" ? "dark" : "light"
      document.documentElement.dataset.theme = next
      try {
        localStorage.setItem("nb-theme", next)
      } catch {}
      return next
    })
  }, [])

  return { theme, toggle }
}
