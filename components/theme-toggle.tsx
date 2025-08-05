"use client"

import { useTheme } from "@/hooks/use-theme"
import { Sun, Moon } from "lucide-react"


export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme()

  // Éviter l'hydration mismatch
  if (!mounted) {
    return (
      <button className="btn btn-outline-secondary" disabled>
        <Sun size={20} />
      </button>
    )
  }

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
      style={{ width: "40px", height: "40px" }}
      title={theme === "light" ? "Passer en mode sombre" : "Passer en mode clair"}
    >
      {theme === "light" ? <Moon size={20} className="text-muted" /> : <Sun size={20} className="text-warning" />}
    </button>
  )
}
