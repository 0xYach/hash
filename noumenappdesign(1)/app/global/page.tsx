"use client"

import { useState, useEffect } from "react"
import { NavDrawer } from "@/components/nav-drawer"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { BookCard } from "@/components/book-card"
import { GlobalHeader } from "@/components/global-header"

export default function GlobalPage() {
  const [books, setBooks] = useState([])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [timeFilter, setTimeFilter] = useState("7d")

  useEffect(() => {
    const savedBooks = localStorage.getItem("books")
    if (savedBooks) {
      setBooks(JSON.parse(savedBooks))
    }
  }, [])

  // Mock data for global features
  const followedBooks = books.filter((b) => b.status === "reading").slice(0, 5)
  const popularBooks = books.sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 7)
  const newFollowedBooks = books.sort((a, b) => b.id - a.id).slice(0, 7)

  const handleEdit = () => {}
  const handleDelete = () => {}

  const CarouselSection = ({ title, items, accentColor }) => {
    const [scrollPos, setScrollPos] = useState(0)
    const scrollContainerId = `carousel-${title}`

    const scroll = (direction) => {
      const container = document.getElementById(scrollContainerId)
      if (container) {
        const scrollAmount = 300
        container.scrollBy({
          left: direction === "left" ? -scrollAmount : scrollAmount,
          behavior: "smooth",
        })
      }
    }

    return (
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className={`text-3xl font-bold ${accentColor}`}>{title}</h2>
          <div className="flex gap-2">
            {["7d", "1m", "3m"].includes(timeFilter) && (
              <div className="flex gap-2 bg-muted rounded-lg p-1">
                {["7d", "1m", "3m"].map((period) => (
                  <button
                    key={period}
                    onClick={() => setTimeFilter(period)}
                    className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                      timeFilter === period ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">No books available in this section.</div>
        ) : (
          <div className="relative">
            <div
              id={scrollContainerId}
              className="flex gap-4 overflow-x-auto pb-4 scroll-smooth [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded"
            >
              {items.map((book, idx) => (
                <div key={book.id} className="flex-shrink-0 w-40 relative group">
                  {/* Ranking Badge */}
                  <div className="absolute top-2 left-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm z-10 group-hover:scale-110 transition-transform">
                    {idx + 1}
                  </div>
                  <BookCard book={book} onEdit={handleEdit} onDelete={handleDelete} />
                </div>
              ))}
            </div>
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-primary text-primary-foreground rounded-full p-2 hover:bg-primary/80 transition-colors z-20"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-primary text-primary-foreground rounded-full p-2 hover:bg-primary/80 transition-colors z-20"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </section>
    )
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      <NavDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <main className="flex-1 flex flex-col overflow-hidden w-full">
        <GlobalHeader onToggleDrawer={() => setDrawerOpen(!drawerOpen)} />

        <div className="flex-1 overflow-y-auto px-6 py-8">
          {/* New Chapters Section */}
          <CarouselSection title="New Chapters from Followed Books" items={followedBooks} accentColor="text-primary" />

          {/* Most Recent Popular */}
          <CarouselSection title="Most Recent Popular" items={popularBooks} accentColor="text-chart-2" />

          {/* Most Followed New Books */}
          <CarouselSection title="Most Followed New Books" items={newFollowedBooks} accentColor="text-chart-1" />
        </div>
      </main>
    </div>
  )
}
