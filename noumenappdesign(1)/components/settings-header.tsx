"use client"
import { useRouter } from "next/navigation"

interface SettingsHeaderProps {
  onToggleDrawer: () => void
}

export function SettingsHeader({ onToggleDrawer }: SettingsHeaderProps) {
  const router = useRouter()

  return (
    <div className="border-b border-border bg-card">
      <div className="flex items-center gap-4 px-6 py-4">
        <label className="burger md:hidden" htmlFor="drawer-toggle">
          <input type="checkbox" id="drawer-toggle" onChange={onToggleDrawer} style={{ display: "none" }} />
          <span></span>
          <span></span>
          <span></span>
        </label>
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-sm text-muted-foreground">Manage your preferences and app configuration</p>
        </div>
      </div>
    </div>
  )
}
