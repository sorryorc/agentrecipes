import { Link } from 'react-router-dom'
import { ChevronRight, ArrowRight, Sparkles, Zap, BookOpen, Copy, Clock, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TemplateCard } from '@/components/templates/TemplateCard'
import { getFeaturedTemplates, tutorials } from '@/data/content'

export function HomePage() {
  const featured = getFeaturedTemplates()

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative gradient-hero py-24 lg:py-32">
        {/* Glow decorations */}
        <div className="glow-dot top-10 -left-20 animate-pulse-glow" />
        <div className="glow-dot bottom-10 right-0 animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary-foreground/80 mb-6 animate-fade-in">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Real, tested n8n workflow templates</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary-foreground leading-[1.1] mb-6 animate-fade-in stagger-1">
              Copy-Ready{' '}
              <span className="gradient-text">n8n Workflows</span>
              <br />
              for Real Automation
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-primary-foreground/60 leading-relaxed max-w-2xl mb-8 animate-fade-in stagger-2">
              Stop reading docs and start automating. Every template is tested, documented, and ready to import into your n8n instance. From email flows to AI agents.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start gap-4 animate-fade-in stagger-3">
              <Link to="/templates">
                <Button variant="premium" size="lg">
                  Browse Templates
                  <ChevronRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/tutorials">
                <Button variant="outline" size="lg" className="border-primary-foreground/20 text-primary-foreground/80 hover:bg-primary-foreground/5 hover:border-primary-foreground/30">
                  <BookOpen className="mr-1.5 h-4 w-4" />
                  Read Tutorials
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg animate-fade-in stagger-4">
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary-foreground">6+</p>
              <p className="text-sm text-primary-foreground/50">Templates</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary-foreground">2</p>
              <p className="text-sm text-primary-foreground/50">AI Tutorials</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary-foreground">100%</p>
              <p className="text-sm text-primary-foreground/50">Tested</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Templates */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Zap className="h-5 w-5 text-primary" />
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">Featured</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Popular Templates</h2>
              <p className="mt-2 text-muted-foreground max-w-lg">
                Real workflows you can import into n8n right now. Each one is tested and comes with step-by-step instructions.
              </p>
            </div>
            <Link to="/templates" className="hidden md:block">
              <Button variant="ghost" className="text-muted-foreground">
                View all
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((template, i) => (
              <TemplateCard key={template.slug} template={template} index={i} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/templates">
              <Button variant="outline">
                View All Templates
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">How It Works</h2>
            <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
              Three steps from browsing to automating. No coding required.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: <Star className="h-6 w-6" />,
                title: 'Pick a Template',
                description: 'Browse our library of tested n8n workflows. Filter by app, difficulty, or use case.',
              },
              {
                icon: <Copy className="h-6 w-6" />,
                title: 'Copy the JSON',
                description: 'Every template includes copy-ready workflow JSON. One click to copy, one paste into n8n.',
              },
              {
                icon: <Zap className="h-6 w-6" />,
                title: 'Customize & Run',
                description: 'Follow the step-by-step guide to configure credentials and adapt the workflow to your needs.',
              },
            ].map((step, i) => (
              <div key={step.title} className={`text-center opacity-0 animate-fade-in-up stagger-${i + 1}`}>
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl gradient-primary text-primary-foreground mb-5 shadow-glow">
                  {step.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Tutorials */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="h-5 w-5 text-primary" />
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">Learn</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Latest Tutorials</h2>
              <p className="mt-2 text-muted-foreground max-w-lg">
                Step-by-step guides to build advanced n8n workflows and AI agents.
              </p>
            </div>
            <Link to="/tutorials" className="hidden md:block">
              <Button variant="ghost" className="text-muted-foreground">
                View all
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {tutorials.map((tutorial, i) => (
              <Link key={tutorial.slug} to={`/tutorials/${tutorial.slug}`}>
                <div className={`group rounded-xl border border-border bg-card p-6 lg:p-8 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-smooth opacity-0 animate-fade-in-up stagger-${i + 1}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant={tutorial.difficulty}>{tutorial.difficulty}</Badge>
                    <Badge variant="category">{tutorial.category}</Badge>
                    <div className="flex items-center gap-1 ml-auto text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {tutorial.estimatedTime}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-smooth mb-3">
                    {tutorial.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {tutorial.description}
                  </p>
                  <div className="flex items-center gap-1 text-sm font-medium text-primary">
                    Read tutorial
                    <ArrowRight className="h-3.5 w-3.5 transition-smooth group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="relative rounded-2xl gradient-hero p-12 lg:p-16 text-center overflow-hidden">
            <div className="glow-dot -top-20 left-1/2 -translate-x-1/2 animate-pulse-glow" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Ready to Automate?
              </h2>
              <p className="text-lg text-primary-foreground/60 max-w-lg mx-auto mb-8">
                Browse our template library and start automating in minutes. Every workflow is tested, documented, and ready to import.
              </p>
              <Link to="/templates">
                <Button variant="premium" size="lg">
                  Explore Templates
                  <ChevronRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
