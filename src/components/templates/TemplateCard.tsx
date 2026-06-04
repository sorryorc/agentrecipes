import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Template } from '@/data/content'

interface TemplateCardProps {
  template: Template
  index?: number
}

export function TemplateCard({ template, index = 0 }: TemplateCardProps) {
  return (
    <Link to={`/templates/${template.slug}`}>
      <Card
        className={`group h-full hover:shadow-card-hover hover:-translate-y-1 opacity-0 animate-fade-in-up stagger-${Math.min(index + 1, 6)}`}
      >
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant={template.difficulty}>{template.difficulty}</Badge>
            <Badge variant="category">{template.category}</Badge>
          </div>
          <CardTitle className="group-hover:text-primary transition-smooth">
            {template.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="line-clamp-3 leading-relaxed">
            {template.description}
          </CardDescription>
          <div className="mt-4 pt-4 border-t border-border/60 flex items-center justify-between">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="font-medium">{template.sourceApp}</span>
              <ArrowRight className="h-3 w-3" />
              <span className="font-medium">{template.destApp}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {template.estimatedTime}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
