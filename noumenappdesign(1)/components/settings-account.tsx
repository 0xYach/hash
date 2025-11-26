"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { User, Lock, LogOut } from "lucide-react"

export function SettingsAccount() {
  const [account, setAccount] = useState({
    fullName: "Book Reader",
    email: "reader@example.com",
    joinDate: "January 2024",
  })

  useEffect(() => {
    const savedAccount = localStorage.getItem("accountSettings")
    if (savedAccount) {
      setAccount(JSON.parse(savedAccount))
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    const updatedAccount = { ...account, [name]: value }
    setAccount(updatedAccount)
    localStorage.setItem("accountSettings", JSON.stringify(updatedAccount))
  }

  return (
    <div className="space-y-6">
      {/* Account Overview */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Account Information</h2>
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-lg">{account.fullName}</p>
              <p className="text-sm text-muted-foreground">Member since {account.joinDate}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Settings */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Profile Settings</h2>
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <Input
              name="fullName"
              value={account.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              className="bg-background"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <Input
              name="email"
              type="email"
              value={account.email}
              onChange={handleChange}
              placeholder="your@email.com"
              className="bg-background"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Join Date</label>
            <Input
              type="text"
              value={account.joinDate}
              disabled
              className="bg-background opacity-50 cursor-not-allowed"
            />
          </div>
        </div>
      </div>

      {/* Security */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Security</h2>
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Password</p>
                <p className="text-sm text-muted-foreground">Last changed 3 months ago</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
              Change Password
            </button>
          </div>
        </div>
      </div>

      {/* Logout & Account Actions */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Account Actions</h2>
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <button className="w-full flex items-center justify-between px-4 py-3 rounded-md hover:bg-muted transition-colors text-left">
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Sign Out</span>
            </div>
            <span className="text-muted-foreground">→</span>
          </button>
          <button className="w-full flex items-center justify-between px-4 py-3 rounded-md hover:bg-destructive/10 transition-colors text-left">
            <span className="font-medium text-destructive">Delete Account</span>
            <span className="text-destructive">→</span>
          </button>
        </div>
      </div>
    </div>
  )
}
