"use client"

import { useState } from "react"
import { X } from "lucide-react"

export function BookModal({ book, onClose, onSave }) {
  const [formData, setFormData] = useState(
    book || {
      title: "",
      author: "",
      category: "Reading",
      status: "reading",
      type: "Light Novel",
      currentChapter: 0,
      totalChapters: 0,
      rating: 0,
      cover: "",
    },
  )
  const [imageLoaded, setImageLoaded] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "rating" ? Number.parseInt(value) : value,
    }))
    if (name === "cover") {
      setImageLoaded(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg border border-border max-w-md w-full max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-card">
          <h2 className="text-lg font-bold text-card-foreground">{book ? "Edit Book" : "Add New Book"}</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Cover Image URL</label>
            <input
              type="url"
              name="cover"
              value={formData.cover}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Paste image URL here"
            />
            {formData.cover && (
              <div className="mt-3 rounded-lg overflow-hidden border border-border bg-muted">
                <img
                  src={formData.cover || "/placeholder.svg"}
                  alt="Cover preview"
                  className={`w-full h-40 object-cover ${imageLoaded ? "" : "opacity-50"}`}
                  crossOrigin="anonymous"
                  onLoad={() => setImageLoaded(true)}
                  onError={(e) => {
                    console.log("[v0] Image failed to load from URL:", formData.cover)
                    setImageLoaded(false)
                    e.target.src = "/placeholder.svg"
                  }}
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Book title"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Author</label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Author name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option>Light Novel</option>
              <option>Manga</option>
              <option>Webtoon</option>
              <option>Web Novel</option>
              <option>Book</option>
              <option>Graphic Novel</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option>Reading</option>
              <option>Completed</option>
              <option>Wishlist</option>
              <option>On Hold</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="reading">Reading</option>
              <option value="completed">Completed</option>
              <option value="onhold">On Hold</option>
              <option value="hiatus">Hiatus</option>
              <option value="axed">Axed</option>
              <option value="dropped">Dropped</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Rating (0-5)</label>
            <div className="flex gap-2">
              {[0, 1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, rating }))}
                  className={`w-8 h-8 rounded text-sm font-bold transition-colors ${
                    formData.rating === rating
                      ? "bg-chart-2 text-white"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Save Book
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
