"use client"

import { useState } from "react"
import { Download, Upload } from "lucide-react"

interface MegaBackupProps {
  onRestoreBooks: (books: any[]) => void
}

export function MegaBackup({ onRestoreBooks }: MegaBackupProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState<"success" | "error" | "">("")

  // Note: This is a client-side implementation. For production, you would need:
  // 1. Mega SDK integration (mega.io SDK)
  // 2. Backend server action to handle authentication
  // 3. OAuth flow for Mega authentication

  const handleBackupToMega = async () => {
    setIsLoading(true)
    setMessage("")
    try {
      const books = JSON.parse(localStorage.getItem("books") || "[]")
      const settings = JSON.parse(localStorage.getItem("userSettings") || "{}")
      const categories = JSON.parse(localStorage.getItem("categories") || "[]")

      const backupData = {
        books,
        settings,
        categories,
        backupDate: new Date().toISOString(),
        version: "1.0",
      }

      // Create a JSON file content
      const backupJson = JSON.stringify(backupData, null, 2)

      // Create a blob and download link for local backup
      const blob = new Blob([backupJson], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `book-backup-${new Date().toISOString().split("T")[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      setMessageType("success")
      setMessage("✓ Backup downloaded successfully! To upload to Mega, use the Mega app or website.")
    } catch (error) {
      setMessageType("error")
      setMessage("Failed to create backup: " + (error instanceof Error ? error.message : "Unknown error"))
    } finally {
      setIsLoading(false)
    }
  }

  const handleRestoreFromMega = async () => {
    setIsLoading(true)
    setMessage("")
    try {
      const input = document.createElement("input")
      input.type = "file"
      input.accept = ".json"
      input.onchange = (e: any) => {
        const file = e.target.files[0]
        if (file) {
          const reader = new FileReader()
          reader.onload = (event: any) => {
            try {
              const backupData = JSON.parse(event.target.result)

              // Validate backup structure
              if (!backupData.books || !Array.isArray(backupData.books)) {
                throw new Error("Invalid backup file format")
              }

              // Restore data
              localStorage.setItem("books", JSON.stringify(backupData.books))
              if (backupData.settings) {
                localStorage.setItem("userSettings", JSON.stringify(backupData.settings))
              }
              if (backupData.categories) {
                localStorage.setItem("categories", JSON.stringify(backupData.categories))
              }

              onRestoreBooks(backupData.books)
              setMessageType("success")
              setMessage(`✓ Restored ${backupData.books.length} books from backup!`)
            } catch (error) {
              setMessageType("error")
              setMessage("Failed to restore: " + (error instanceof Error ? error.message : "Invalid file"))
            } finally {
              setIsLoading(false)
            }
          }
          reader.readAsText(file)
        }
      }
      input.click()
    } catch (error) {
      setMessageType("error")
      setMessage("Failed to restore: " + (error instanceof Error ? error.message : "Unknown error"))
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
        <p className="text-sm text-blue-700 dark:text-blue-300">
          📌 <strong>Note:</strong> This backup feature currently saves to your local device. To sync with Mega Cloud,
          upload the backup file to your Mega account manually. For full Mega integration, you would need to
          authenticate with your Mega account.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleBackupToMega}
          disabled={isLoading}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 transition-colors"
        >
          <Upload size={18} />
          <span className="text-sm font-medium">{isLoading ? "Creating..." : "Backup"}</span>
        </button>
        <button
          onClick={handleRestoreFromMega}
          disabled={isLoading}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90 disabled:opacity-50 transition-colors"
        >
          <Download size={18} />
          <span className="text-sm font-medium">{isLoading ? "Restoring..." : "Restore"}</span>
        </button>
      </div>

      {message && (
        <div
          className={`text-sm p-3 rounded-md ${
            messageType === "success" ? "bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-300" : ""
          } ${messageType === "error" ? "bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-300" : ""}`}
        >
          {message}
        </div>
      )}
    </div>
  )
}
