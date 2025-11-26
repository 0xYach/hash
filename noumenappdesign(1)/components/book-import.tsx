"use client"

import type React from "react"

import { useState } from "react"
import { Upload } from "lucide-react"

interface BookImportProps {
  onImportBooks: (books: any[]) => void
}

export function BookImport({ onImportBooks }: BookImportProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [importMode, setImportMode] = useState<"file" | "paste">("file")
  const [pastedJson, setPastedJson] = useState("")

  const validateBooks = (books: any[]): boolean => {
    if (!Array.isArray(books)) {
      setError("JSON must be an array of books")
      return false
    }

    if (books.length === 0) {
      setError("No books found in the imported file")
      return false
    }

    // Check if books have required fields
    const requiredFields = ["title", "author", "category"]
    const validBooks = books.every((book) => requiredFields.every((field) => field in book))

    if (!validBooks) {
      setError(`Each book must have: ${requiredFields.join(", ")}`)
      return false
    }

    return true
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const text = await file.text()
      const books = JSON.parse(text)

      if (validateBooks(books)) {
        // Add IDs if missing
        const processedBooks = books.map((book) => ({
          id: book.id || Date.now() + Math.random(),
          status: book.status || "reading",
          currentChapter: book.currentChapter || 0,
          totalChapters: book.totalChapters || 0,
          rating: book.rating || 0,
          cover: book.cover || "",
          ...book,
        }))

        onImportBooks(processedBooks)
        setSuccess(true)
        setPastedJson("")
        setTimeout(() => setSuccess(false), 3000)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to parse JSON file")
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasteJson = () => {
    setIsLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const books = JSON.parse(pastedJson)

      if (validateBooks(books)) {
        // Add IDs if missing
        const processedBooks = books.map((book) => ({
          id: book.id || Date.now() + Math.random(),
          status: book.status || "reading",
          currentChapter: book.currentChapter || 0,
          totalChapters: book.totalChapters || 0,
          rating: book.rating || 0,
          cover: book.cover || "",
          ...book,
        }))

        onImportBooks(processedBooks)
        setSuccess(true)
        setPastedJson("")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid JSON format")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      {/* Mode Toggle */}
      <div className="flex gap-2 border-b border-border">
        <button
          onClick={() => setImportMode("file")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            importMode === "file"
              ? "border-primary text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          Upload File
        </button>
        <button
          onClick={() => setImportMode("paste")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            importMode === "paste"
              ? "border-primary text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          Paste JSON
        </button>
      </div>

      {/* File Upload */}
      {importMode === "file" && (
        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
          <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
          <label className="cursor-pointer">
            <p className="text-sm font-medium text-foreground mb-1">Click to upload or drag and drop</p>
            <p className="text-xs text-muted-foreground">JSON file with books array</p>
            <input type="file" accept=".json" onChange={handleFileUpload} disabled={isLoading} className="hidden" />
          </label>
        </div>
      )}

      {/* Paste JSON */}
      {importMode === "paste" && (
        <div className="space-y-3">
          <textarea
            value={pastedJson}
            onChange={(e) => setPastedJson(e.target.value)}
            placeholder={`Paste your JSON here. Example:\n[\n  {\n    "title": "Book Title",\n    "author": "Author Name",\n    "category": "Reading",\n    "rating": 4\n  }\n]`}
            className="w-full h-48 px-3 py-2 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm"
          />
          <button
            onClick={handlePasteJson}
            disabled={isLoading || !pastedJson.trim()}
            className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Importing..." : "Import Books"}
          </button>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm">
          {error}
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-600 text-sm">
          ✓ Books imported successfully!
        </div>
      )}
    </div>
  )
}
