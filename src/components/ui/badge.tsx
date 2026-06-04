import { cn } from '@/lib/utils'

type BadgeVariant = 'default' | 'beginner' | 'intermediate' | 'advanced' | 'version' | 'category'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-secondary text-secondary-foreground',
  beginner: 'bg-success/10 text-success border-success/20',
  intermediate: 'bg-warning/10 text-warning border-warning/20',
  advanced: 'bg-destructive/10 text-destructive border-destructive/20',
  version: 'bg-primary/10 text-primary border-primary/20',
  category: 'bg-accent/10 text-accent border-accent/20',
}

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium transition-smooth',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
