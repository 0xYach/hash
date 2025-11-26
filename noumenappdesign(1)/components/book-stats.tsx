"use client"
import { BookOpen, Zap, CheckCircle, Clock } from "lucide-react"
import { useState } from "react"
import { ThemeToggle } from "./theme-toggle"

export function BookStats({ books, onToggleDrawer }) {
  const [isOpen, setIsOpen] = useState(false)

  const handleToggle = () => {
    setIsOpen(!isOpen)
    onToggleDrawer()
  }

  const totalBooks = books.length
  const booksReading = books.filter((b) => b.status === "reading").length
  const booksCompleted = books.filter((b) => b.status === "completed").length
  const avgRating =
    books.length > 0 ? (books.reduce((sum, b) => sum + (b.rating || 0), 0) / books.length).toFixed(1) : 0

  return (
    <div className="bg-card border-b border-border p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <label className="burger md:hidden" htmlFor="burger">
            <input type="checkbox" id="burger" onChange={handleToggle} checked={isOpen} />
            <span></span>
            <span></span>
            <span></span>
          </label>
          <div>
            <h2 className="text-2xl font-bold text-card-foreground">My Library</h2>
            <p className="text-sm text-muted-foreground">Track your reading journey</p>
          </div>
        </div>
        <ThemeToggle />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard icon={BookOpen} label="Total" value={totalBooks} color="bg-chart-1" />
        <StatCard icon={Zap} label="Reading" value={booksReading} color="bg-chart-2" />
        <StatCard icon={CheckCircle} label="Completed" value={booksCompleted} color="bg-chart-3" />
        <StatCard icon={Clock} label="Avg Rating" value={avgRating} color="bg-chart-4" />
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-background/50 rounded-lg p-4 border border-border/50 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-2">
        <div className={`${color} w-2 h-2 rounded-full`}></div>
        <span className="text-xs font-medium text-muted-foreground uppercase">{label}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-foreground">{value}</span>
        <Icon className="w-4 h-4 text-muted-foreground" />
      </div>
    </div>
  )
}
