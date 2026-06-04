import { Link } from 'react-router-dom'
import { Home, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center px-4 animate-fade-in-up">
        <p className="text-6xl md:text-8xl font-extrabold gradient-text mb-4">404</p>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Page Not Found</h1>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          The workflow you&apos;re looking for might have been moved, renamed, or doesn&apos;t exist. Try searching our templates.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/">
            <Button variant="default">
              <Home className="mr-1.5 h-4 w-4" />
              Go Home
            </Button>
          </Link>
          <Link to="/templates">
            <Button variant="outline">
              <Search className="mr-1.5 h-4 w-4" />
              Browse Templates
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
