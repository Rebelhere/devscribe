import { Zap } from 'lucide-react'

const suggestions = [
  { label: 'Pydantic v2 migration', icon: '⚡' },
  { label: 'LangChain v0.3 imports', icon: '🔗' },
  { label: 'React 19 breaking changes', icon: '⚛️' },
  { label: 'Next.js 15 updates', icon: '▲' },
  { label: 'Tailwind CSS v4 migration', icon: '🎨' },
  { label: 'TypeScript 5.5 features', icon: 'TS' },
]

export function PromptSuggestions({ onSelect }) {
  return (
    <div className="p-4 border-b border-border">
      <div className="flex items-center gap-2 mb-3">
        <Zap size={14} className="text-accent" />
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Quick Prompts
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion.label}
            onClick={() => onSelect(suggestion.label)}
            className="px-3 py-1.5 rounded-lg bg-muted text-muted-foreground text-xs font-medium hover:bg-secondary hover:text-foreground transition-colors border border-border"
          >
            {suggestion.label}
          </button>
        ))}
      </div>
    </div>
  )
}