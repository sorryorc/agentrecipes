import { Link } from 'react-router-dom'
import { Workflow, Shield, CheckCircle, Users, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function AboutPage() {
  return (
    <div className="py-12 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        {/* Header */}
        <header className="mb-12 animate-fade-in-up">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">About AgentRecipes</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We build real, tested n8n workflow templates and tutorials to help you automate your business without writing code from scratch.
          </p>
        </header>

        {/* Mission */}
        <section className="mb-12 animate-fade-in-up stagger-1">
          <div className="rounded-xl border border-border bg-card p-8 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-primary">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <h2 className="text-xl font-bold text-foreground">Our Mission</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Automation shouldn&apos;t require a developer. AgentRecipes provides copy-ready n8n workflows that anyone can import, customize, and deploy. Every template is built and tested in a real n8n instance — not generated from documentation.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="mb-12 animate-fade-in-up stagger-2">
          <h2 className="text-2xl font-bold text-foreground mb-6">What We Stand For</h2>
          <div className="space-y-4">
            {[
              { icon: <CheckCircle className="h-5 w-5 text-success" />, title: 'Every Template Is Real', desc: 'We run every workflow in a real n8n instance before publishing. Screenshots, JSON, and instructions come from actual testing.' },
              { icon: <Shield className="h-5 w-5 text-primary" />, title: 'No Copied Content', desc: 'All tutorials and descriptions are original. We don\'t rehash documentation or copy from other sources.' },
              { icon: <Users className="h-5 w-5 text-accent" />, title: 'Built for Solopreneurs', desc: 'Our templates target real business needs: lead management, order syncing, notifications, and AI-powered automation.' },
              { icon: <Workflow className="h-5 w-5 text-warning" />, title: 'Always Up to Date', desc: 'We test templates against the latest n8n version and update them when things change. Every page shows its last-tested date.' },
            ].map(item => (
              <div key={item.title} className="flex gap-4 rounded-lg border border-border bg-card p-5 shadow-card">
                <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center animate-fade-in-up stagger-3">
          <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Start Automating?</h2>
          <p className="text-muted-foreground mb-6">Browse our template library and find a workflow that fits your needs.</p>
          <Link to="/templates">
            <Button variant="premium" size="lg">Browse Templates</Button>
          </Link>
        </section>
      </div>
    </div>
  )
}
