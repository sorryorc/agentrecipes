import { Link } from 'react-router-dom'
import { Clock, ArrowRight, BookOpen } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { tutorials } from '@/data/content'

export function TutorialsPage() {
  return (
    <div className="py-12 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Learn</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Tutorials & Guides
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Step-by-step tutorials to build advanced n8n workflows and AI agents. Each guide is based on real, tested setups.
          </p>
        </div>

        {/* Tutorial List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {tutorials.map((tutorial, i) => (
            <Link key={tutorial.slug} to={`/tutorials/${tutorial.slug}`}>
              <div className={`group rounded-xl border border-border bg-card p-6 lg:p-8 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-smooth opacity-0 animate-fade-in-up stagger-${Math.min(i + 1, 6)}`}>
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant={tutorial.difficulty}>{tutorial.difficulty}</Badge>
                  <Badge variant="category">{tutorial.category}</Badge>
                  <div className="flex items-center gap-1 ml-auto text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {tutorial.estimatedTime}
                  </div>
                </div>
                <h2 className="text-xl font-semibold text-foreground group-hover:text-primary transition-smooth mb-3">
                  {tutorial.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {tutorial.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {tutorial.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded text-xs bg-secondary text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-primary">
                    Read
                    <ArrowRight className="h-3.5 w-3.5 transition-smooth group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
