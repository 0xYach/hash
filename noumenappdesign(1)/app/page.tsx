"use client"

import { useState, useEffect } from "react"
import { NavDrawer } from "@/components/nav-drawer"
import { BookLibrary } from "@/components/book-library"
import { BookStats } from "@/components/book-stats"

export default function Home() {
  const [books, setBooks] = useState([])
  const [categories, setCategories] = useState(["All", "Reading", "Completed", "Wishlist"])
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBook, setSelectedBook] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const savedBooks = localStorage.getItem("books")
    const savedCategories = localStorage.getItem("categories")

    if (savedBooks) {
      setBooks(JSON.parse(savedBooks))
    } else {
      const defaultBooks = [
        {
          id: 1,
          title: "The Midnight Library",
          author: "Matt Haig",
          category: "Reading",
          status: "reading",
          currentChapter: 12,
          totalChapters: 24,
          rating: 4,
          cover: "/midnight-library-cover.png",
          progress: 50,
        },
        {
          id: 2,
          title: "Atomic Habits",
          author: "James Clear",
          category: "Completed",
          status: "completed",
          currentChapter: 0,
          totalChapters: 0,
          rating: 5,
          cover: "/atomic-habits-cover.png",
          progress: 100,
        },
      ]
      setBooks(defaultBooks)
      localStorage.setItem("books", JSON.stringify(defaultBooks))
    }

    if (savedCategories) {
      setCategories(JSON.parse(savedCategories))
    }
  }, [])

  const handleAddBook = (bookData) => {
    if (bookData.id) {
      const updatedBooks = books.map((book) => (book.id === bookData.id ? bookData : book))
      setBooks(updatedBooks)
      localStorage.setItem("books", JSON.stringify(updatedBooks))
    } else {
      const newBook = {
        ...bookData,
        id: Date.now(),
      }
      const updatedBooks = [...books, newBook]
      setBooks(updatedBooks)
      localStorage.setItem("books", JSON.stringify(updatedBooks))
    }
    setShowModal(false)
  }

  const handleDeleteBook = (bookId) => {
    const updatedBooks = books.filter((book) => book.id !== bookId)
    setBooks(updatedBooks)
    localStorage.setItem("books", JSON.stringify(updatedBooks))
  }

  const filteredBooks = activeCategory === "All" ? books : books.filter((book) => book.category === activeCategory)

  const searchedBooks = filteredBooks.filter((book) => book.title.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="flex h-screen bg-background text-foreground">
      <NavDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      <main className="flex-1 flex flex-col overflow-hidden w-full">
        <BookStats books={searchedBooks} onToggleDrawer={() => setDrawerOpen(!drawerOpen)} />
        <BookLibrary
          books={searchedBooks}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onAddBook={handleAddBook}
          onDeleteBook={handleDeleteBook}
          showModal={showModal}
          setShowModal={setShowModal}
        />
      </main>
    </div>
  )
}
