"use client"

import { useState } from "react"
import { Search, Plus, BookOpen } from "lucide-react"
import { BookCard } from "./book-card"
import { BookModal } from "./book-modal"

export function BookLibrary({ books, searchQuery, setSearchQuery, onAddBook, onDeleteBook, showModal, setShowModal }) {
  const [editingBook, setEditingBook] = useState(null)

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header with search */}
      <div className="bg-card border-b border-border p-6">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search books..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button
            onClick={() => {
              setEditingBook(null)
              setShowModal(true)
            }}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
          >
            <Plus className="w-5 h-5" />
            Add Book
          </button>
        </div>
      </div>

      {/* Books grid */}
      <div className="flex-1 overflow-auto p-6">
        {books.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No books found</h3>
              <p className="text-muted-foreground">Start adding books to your library</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onDelete={onDeleteBook}
                onEdit={(book) => {
                  setEditingBook(book)
                  setShowModal(true)
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <BookModal
          book={editingBook}
          onClose={() => {
            setShowModal(false)
            setEditingBook(null)
          }}
          onSave={(bookData) => {
            if (editingBook) {
              bookData.id = editingBook.id
            }
            onAddBook(bookData)
            setShowModal(false)
            setEditingBook(null)
          }}
        />
      )}
    </div>
  )
}
