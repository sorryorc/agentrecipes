import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { TemplateCard } from '@/components/templates/TemplateCard'
import { templates } from '@/data/content'

const difficulties = ['all', 'beginner', 'intermediate', 'advanced'] as const
const categories = ['all', ...new Set(templates.map(t => t.category))]

export function TemplatesPage() {
  const [search, setSearch] = useState('')
  const [difficulty, setDifficulty] = useState<string>('all')
  const [category, setCategory] = useState<string>('all')

  const filtered = templates.filter(t => {
    const matchSearch = search === '' ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.sourceApp.toLowerCase().includes(search.toLowerCase()) ||
      t.destApp.toLowerCase().includes(search.toLowerCase())
    const matchDifficulty = difficulty === 'all' || t.difficulty === difficulty
    const matchCategory = category === 'all' || t.category === category
    return matchSearch && matchDifficulty && matchCategory
  })

  return (
    <div className="py-12 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Workflow Templates
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Every template is a real, tested n8n workflow. Copy the JSON, follow the guide, and start automating.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search templates..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full rounded-lg border border-border bg-background pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-smooth"
            />
          </div>

          {/* Difficulty Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
            {difficulties.map(d => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-fast ${
                  difficulty === d
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-muted-foreground hover:text-foreground'
                }`}
              >
                {d === 'all' ? 'All Levels' : d}
              </button>
            ))}
          </div>
        </div>

        {/* Category pills */}
        <div className="flex items-center gap-2 mb-8 flex-wrap">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-fast ${
                category === c
                  ? 'bg-accent/10 text-accent border border-accent/20'
                  : 'bg-secondary text-muted-foreground hover:text-foreground border border-transparent'
              }`}
            >
              {c === 'all' ? 'All Categories' : c}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-sm text-muted-foreground mb-6">
          {filtered.length} template{filtered.length !== 1 ? 's' : ''} found
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((template, i) => (
              <TemplateCard key={template.slug} template={template} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No templates match your filters. Try adjusting your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}
