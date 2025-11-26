"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { SettingsHeader } from "@/components/settings-header"
import { SettingsGeneral } from "@/components/settings-general"
import { SettingsAppearance } from "@/components/settings-appearance"
import { SettingsAbout } from "@/components/settings-about"
import { SettingsAccount } from "@/components/settings-account"
import { BookOpen, X } from "lucide-react"

export default function SettingsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("account")
  const router = useRouter()

  const tabs = [
    { id: "account", label: "Account", icon: "👤" },
    { id: "general", label: "General", icon: "⚙️" },
    { id: "appearance", label: "Appearance", icon: "🎨" },
    { id: "about", label: "About", icon: "ℹ️" },
  ]

  const handleNavigation = (href: string) => {
    setDrawerOpen(false)
    router.push(href)
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setDrawerOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setDrawerOpen(false)}
          role="button"
          tabIndex={0}
          aria-label="Close drawer"
        />
      )}

      <div
        className={`fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-sidebar-border flex flex-col z-50 md:relative md:translate-x-0 transition-transform duration-300 ease-in-out ${
          drawerOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-sidebar-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-sidebar-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-sidebar-foreground">Noumen</h1>
          </div>
          <button
            onClick={() => setDrawerOpen(false)}
            className="p-2 hover:bg-sidebar-accent rounded-md transition-colors md:hidden"
          >
            <X className="w-5 h-5 text-sidebar-foreground" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => handleNavigation("/global")}
            className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <span>Global</span>
          </button>
          <button
            onClick={() => handleNavigation("/")}
            className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <span>My Library</span>
          </button>
          <button
            onClick={() => handleNavigation("/progress")}
            className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <span>Progress</span>
          </button>
        </nav>

        {/* Settings */}
        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium bg-sidebar-primary text-sidebar-primary-foreground">
            <span>Settings</span>
          </div>
        </div>
      </div>

      <main className="flex-1 flex flex-col overflow-hidden w-full">
        <SettingsHeader onToggleDrawer={() => setDrawerOpen(!drawerOpen)} />

        <div className="flex-1 overflow-auto">
          <div className="max-w-4xl mx-auto">
            {/* Settings Tabs */}
            <div className="border-b border-border sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <div className="flex gap-8 px-6 overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? "border-primary text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Settings Content */}
            <div className="p-6 space-y-6">
              {activeTab === "account" && <SettingsAccount />}
              {activeTab === "general" && <SettingsGeneral />}
              {activeTab === "appearance" && <SettingsAppearance />}
              {activeTab === "about" && <SettingsAbout />}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
