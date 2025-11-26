"use client"
import { Star } from "lucide-react"

export function BookCard({ book, onDelete, onEdit }) {
  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg group">
      {/* Cover Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={book.cover || "/placeholder.svg"}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Progress Overlay */}
      </div>

      {/* Content */}
      <div className="p-2.5 space-y-2">
        <div>
          <h3 className="font-semibold text-card-foreground line-clamp-2 text-xs">{book.title}</h3>
          <p className="text-xs text-muted-foreground">{book.author}</p>
          {book.type && <p className="text-xs text-muted-foreground/70">{book.type}</p>}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-2.5 h-2.5 ${i < book.rating ? "fill-chart-2 text-chart-2" : "text-border"}`} />
          ))}
        </div>

        {/* Progress */}

        {/* Status Badge */}
        <div className="flex gap-2 flex-wrap">
          <span
            className={`text-xs px-1.5 py-0.5 rounded-md font-medium ${
              book.status === "reading"
                ? "bg-chart-2/20 text-chart-2"
                : book.status === "completed"
                  ? "bg-chart-3/20 text-chart-3"
                  : book.status === "hiatus"
                    ? "bg-amber-500/20 text-amber-600 dark:text-amber-400"
                    : book.status === "axed"
                      ? "bg-destructive/20 text-destructive"
                      : "bg-muted text-muted-foreground"
            }`}
          >
            {book.status === "hiatus"
              ? "Hiatus"
              : book.status === "axed"
                ? "Axed"
                : book.status.charAt(0).toUpperCase() + book.status.slice(1)}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1.5 border-t border-border">
          <button
            onClick={() => onEdit(book)}
            className="flex-1 text-xs py-1 px-1.5 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground font-medium"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(book.id)}
            className="flex-1 text-xs py-1 px-1.5 rounded hover:bg-destructive/10 text-destructive hover:text-destructive transition-colors font-medium"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
