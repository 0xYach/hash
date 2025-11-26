"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { BookImport } from "@/components/book-import"
import { MegaBackup } from "@/components/mega-backup"

export function SettingsGeneral() {
  const [settings, setSettings] = useState({
    userName: "Book Reader",
    userEmail: "reader@example.com",
    defaultCategory: "All",
  })

  useEffect(() => {
    const savedSettings = localStorage.getItem("userSettings")
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    const updatedSettings = { ...settings, [name]: value }
    setSettings(updatedSettings)
    localStorage.setItem("userSettings", JSON.stringify(updatedSettings))
  }

  const handleImportBooks = (importedBooks: any[]) => {
    const existingBooks = JSON.parse(localStorage.getItem("books") || "[]")
    const mergedBooks = [...existingBooks, ...importedBooks]
    localStorage.setItem("books", JSON.stringify(mergedBooks))
    window.location.reload()
  }

  const handleRestoreBooks = (books: any[]) => {
    window.location.reload()
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">General Settings</h2>
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Display Name</label>
            <Input
              name="userName"
              value={settings.userName}
              onChange={handleChange}
              placeholder="Your name"
              className="bg-background"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input
              name="userEmail"
              type="email"
              value={settings.userEmail}
              onChange={handleChange}
              placeholder="your@email.com"
              className="bg-background"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Default Category</label>
            <select
              name="defaultCategory"
              value={settings.defaultCategory}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground"
            >
              <option>All</option>
              <option>Reading</option>
              <option>Completed</option>
              <option>Wishlist</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Storage & Data</h2>
        <div className="bg-card border border-border rounded-lg p-6 space-y-6">
          <div>
            <h3 className="font-medium text-foreground mb-3">Import Books from JSON</h3>
            <BookImport onImportBooks={handleImportBooks} />
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="font-medium text-foreground mb-3">Backup & Restore</h3>
            <MegaBackup onRestoreBooks={handleRestoreBooks} />
          </div>

          <div className="border-t border-border pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Clear All Data</p>
                <p className="text-sm text-muted-foreground">Remove all books and settings</p>
              </div>
              <button
                onClick={() => {
                  if (confirm("Are you sure? This cannot be undone.")) {
                    localStorage.clear()
                    window.location.reload()
                  }
                }}
                className="px-4 py-2 bg-destructive text-destructive-foreground rounded-md hover:bg-destructive/90 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
