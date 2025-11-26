"use client"

import { BookOpen, BarChart3, Settings, X, Globe } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface NavDrawerProps {
  isOpen: boolean
  onClose: () => void
  categories?: string[]
  activeCategory?: string
  setActiveCategory?: (category: string) => void
}

function NavItem({ icon: Icon, label, href, active = false, onNavigate = () => {} }) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        active
          ? "bg-sidebar-primary text-sidebar-primary-foreground"
          : "text-sidebar-foreground hover:bg-sidebar-accent"
      }`}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </Link>
  )
}

export function NavDrawer({ isOpen, onClose, categories = [], activeCategory, setActiveCategory }: NavDrawerProps) {
  const pathname = usePathname()

  const handleCategoryClick = (category: string) => {
    setActiveCategory?.(category)
    onClose()
  }

  const handleNavClick = () => {
    onClose()
  }

  const isActive = (path: string) => pathname === path

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose} />}

      <div
        className={`fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-sidebar-border flex flex-col z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header with close button */}
        <div className="p-6 border-b border-sidebar-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-sidebar-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-sidebar-foreground">Noumen</h1>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-sidebar-accent rounded-md transition-colors">
            <X className="w-5 h-5 text-sidebar-foreground" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <NavItem
            icon={Globe}
            label="Global"
            href="/global"
            active={isActive("/global")}
            onNavigate={handleNavClick}
          />
          <NavItem icon={BookOpen} label="My Library" href="/" active={isActive("/")} onNavigate={handleNavClick} />
          <NavItem
            icon={BarChart3}
            label="Progress"
            href="/progress"
            active={isActive("/progress")}
            onNavigate={handleNavClick}
          />
        </nav>

        {/* Categories */}
        {categories && categories.length > 0 && (
          <div className="p-4 border-t border-sidebar-border">
            <h3 className="text-xs font-semibold text-sidebar-muted-foreground mb-3 uppercase">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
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
        )}

        {/* Settings */}
        <div className="p-4 border-t border-sidebar-border">
          <NavItem
            icon={Settings}
            label="Settings"
            href="/settings"
            active={isActive("/settings")}
            onNavigate={handleNavClick}
          />
        </div>
      </div>
    </>
  )
}
