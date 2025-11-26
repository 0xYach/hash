"use client"
import { BookOpen, Home, BarChart3, Settings } from "lucide-react"
import { useState } from "react"

export function Sidebar({ categories, activeCategory, setActiveCategory }) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleToggleDrawer = () => {
    setDrawerOpen(!drawerOpen)
  }

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
          <BookOpen className="w-6 h-6 text-sidebar-primary-foreground" />
        </div>
        <h1 className="text-xl font-bold text-sidebar-foreground">Noumen</h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <NavItem icon={Home} label="Home" href="#" />
        <NavItem icon={BookOpen} label="My Library" href="#" active />
        <NavItem icon={BarChart3} label="Progress" href="#" />
      </nav>

      {/* Categories */}
      <div className="p-4 border-t border-sidebar-border">
        <h3 className="text-xs font-semibold text-sidebar-muted-foreground mb-3 uppercase">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeCategory === category
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="p-4 border-t border-sidebar-border">
        <NavItem icon={Settings} label="Settings" href="#" />
      </div>
    </aside>
  )
}

function NavItem({ icon: Icon, label, href, active = false, style }) {
  return (
    <a
      href={href}
      style={style}
      className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        active
          ? "bg-sidebar-primary text-sidebar-primary-foreground"
          : "text-sidebar-foreground hover:bg-sidebar-accent"
      }`}
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      <span>{label}</span>
    </a>
  )
}
