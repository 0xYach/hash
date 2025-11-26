"use client"
import { ThemeToggle } from "./theme-toggle"

export function GlobalHeader({ onToggleDrawer }) {
  const handleToggle = () => {
    onToggleDrawer()
  }

  return (
    <div className="bg-card border-b border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <label className="burger md:hidden" htmlFor="burger-global">
            <input type="checkbox" id="burger-global" onChange={handleToggle} />
            <span></span>
            <span></span>
            <span></span>
          </label>
          <div>
            <h2 className="text-2xl font-bold text-card-foreground">Global</h2>
            <p className="text-sm text-muted-foreground">Discover trending books</p>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </div>
  )
}
