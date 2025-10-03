import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2 text-2xl font-bold text-foreground">
            <Heart className="h-6 w-6 text-primary" fill="currentColor" />
            <span>Let Them Dream</span>
          </div>

          <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
            Together, we can build a future where every child is free to learn, play, and dream.
          </p>

          <div className="mt-4 text-sm text-muted-foreground">
            © {new Date().getFullYear()} Let Them Dream. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
