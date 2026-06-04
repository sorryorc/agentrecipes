import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, Calendar, ChevronRight, ExternalLink, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TemplateCard } from '@/components/templates/TemplateCard'
import { getTutorialBySlug, getTemplateBySlug } from '@/data/content'

export function TutorialDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const tutorial = getTutorialBySlug(slug || '')

  if (!tutorial) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Tutorial not found</h1>
        <Link to="/tutorials" className="text-primary hover:underline">Back to tutorials</Link>
      </div>
    )
  }

  const relatedTemplateObjects = tutorial.relatedTemplates
    .map(s => getTemplateBySlug(s))
    .filter(Boolean)

  return (
    <article className="py-12 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8 animate-fade-in">
          <Link to="/" className="hover:text-foreground transition-fast">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/tutorials" className="hover:text-foreground transition-fast">Tutorials</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium truncate">{tutorial.title}</span>
        </nav>

        <Link to="/tutorials" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-fast mb-6 animate-fade-in">
          <ArrowLeft className="h-3.5 w-3.5" />
          All Tutorials
        </Link>

        {/* What You'll Build */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 mb-10 animate-fade-in-up">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">What You'll Build</h2>
          <p className="text-foreground leading-relaxed">{tutorial.description}</p>
          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {tutorial.estimatedTime}
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              Updated {tutorial.lastUpdated}
            </div>
          </div>
        </div>

        {/* Hero */}
        <header className="mb-10 animate-fade-in-up stagger-1">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge variant={tutorial.difficulty}>{tutorial.difficulty}</Badge>
            <Badge variant="category">{tutorial.category}</Badge>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
            {tutorial.title}
          </h1>
        </header>

        {/* Steps */}
        <section className="mb-12 animate-fade-in-up stagger-2">
          <h2 className="text-2xl font-bold text-foreground mb-8">Step-by-Step Guide</h2>
          <div className="space-y-8">
            {tutorial.steps.map((step) => (
              <div key={step.number} className="relative flex gap-5">
                {/* Step number line */}
                <div className="flex flex-col items-center">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-primary-foreground shadow-glow">
                    {step.number}
                  </div>
                  {step.number < tutorial.steps.length && (
                    <div className="w-0.5 flex-1 bg-border mt-2" />
                  )}
                </div>
                {/* Step content */}
                <div className="pb-2">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.content}</p>
                  {step.tip && (
                    <div className="mt-3 flex gap-2 rounded-lg bg-warning/5 border border-warning/20 p-3">
                      <Lightbulb className="h-4 w-4 text-warning flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-muted-foreground">{step.tip}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Affiliate Tools */}
        {tutorial.affiliateTools.length > 0 && (
          <section className="mb-12 animate-fade-in-up stagger-3">
            <h2 className="text-2xl font-bold text-foreground mb-6">Tools Used</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tutorial.affiliateTools.map(tool => (
                <div key={tool.name} className="rounded-lg border border-border bg-card p-5 shadow-card hover:shadow-card-hover transition-smooth">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{tool.name}</h3>
                      <p className="text-sm text-muted-foreground">{tool.description}</p>
                    </div>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="nofollow noopener"
                      className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                    >
                      Try it
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Templates */}
        {relatedTemplateObjects.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Related Templates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedTemplateObjects.map((t, i) => (
                <TemplateCard key={t!.slug} template={t!} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* Back */}
        <div className="text-center pt-8 border-t border-border">
          <Link to="/tutorials">
            <Button variant="outline">
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              Back to All Tutorials
            </Button>
          </Link>
        </div>
      </div>
    </article>
  )
}
