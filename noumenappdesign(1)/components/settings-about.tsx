import { BookOpen } from "lucide-react"

export function SettingsAbout() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">About Noumen</h2>
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <p className="font-semibold text-lg">Noumen</p>
              <p className="text-sm text-muted-foreground">v1.0.0</p>
            </div>
          </div>
          <p className="text-muted-foreground">
            Noumen is your personal reading companion, helping you track, organize, and manage your reading journey.
          </p>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Resources</h2>
        <div className="bg-card border border-border rounded-lg p-6 space-y-2">
          <a href="#" className="block px-4 py-2 text-primary hover:bg-secondary rounded-md transition-colors">
            Documentation
          </a>
          <a href="#" className="block px-4 py-2 text-primary hover:bg-secondary rounded-md transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="block px-4 py-2 text-primary hover:bg-secondary rounded-md transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </div>
  )
}
