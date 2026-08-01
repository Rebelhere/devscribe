import { Zap, RefreshCw, BookOpen, Code, Terminal, Sparkles } from 'lucide-react'

const suggestionCategories = [
  {
    category: 'LangChain v0.3',
    icon: RefreshCw,
    color: 'text-cyan-400',
    borderColor: 'hover:border-cyan-500/50',
    items: [
      {
        title: 'Core Import Syntax',
        prompt: 'What are the correct package import paths for ChatPromptTemplate, RunnablePassthrough, and StrOutputParser in LangChain v0.3?',
        badge: 'langchain_v3',
      },
      {
        title: 'v0.3 Migration Guide',
        prompt: 'How do I migrate legacy chain code and imports to LCEL runnables in LangChain v0.3?',
        badge: 'migration.md',
      },
    ],
  },
  {
    category: 'Pydantic v2',
    icon: BookOpen,
    color: 'text-purple-400',
    borderColor: 'hover:border-purple-500/50',
    items: [
      {
        title: 'bump-pydantic Tool',
        prompt: 'How do I use bump-pydantic to automatically migrate my codebase from Pydantic V1 to Pydantic V2?',
        badge: 'pydantic_v2',
      },
      {
        title: 'dict() vs model_dump()',
        prompt: 'What replaced .dict() and .json() in Pydantic v2 for exporting model data and schemas?',
        badge: 'model_dump',
      },
    ],
  },
  {
    category: 'FastAPI & Next.js',
    icon: Code,
    color: 'text-pink-400',
    borderColor: 'hover:border-pink-500/50',
    items: [
      {
        title: 'FastAPI Pydantic v2',
        prompt: 'How does FastAPI integrate with Pydantic v2 schemas and request body validation?',
        badge: 'fastapi_latest',
      },
      {
        title: 'App vs Pages Router',
        prompt: 'What are the key differences between Next.js App Router and Pages Router file structures?',
        badge: 'nextjs_router',
      },
    ],
  },
]

export function PromptSuggestions({ onSelect }) {
  return (
    <div className="w-full max-w-4xl mx-auto py-6 px-4 space-y-6">
      {/* Header banner inside starter view */}
      <div className="text-center space-y-3 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-cyan-500/30 text-cyan-400 text-xs font-mono shadow-lg shadow-cyan-950/40">
          <Sparkles size={14} className="animate-spin text-cyan-400" />
          <span>DevScribe Vector Database Connected (Pinecone)</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 tracking-tight">
          What technical syntax do you want to explore?
        </h2>
        <p className="text-sm text-slate-400 max-w-lg mx-auto">
          Tested against indexed documentation: <code className="text-cyan-300 font-mono text-xs bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">langchain_v3</code>, <code className="text-purple-300 font-mono text-xs bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">pydantic_v2</code>, <code className="text-pink-300 font-mono text-xs bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">fastapi_latest</code>, and <code className="text-cyan-300 font-mono text-xs bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">nextjs_app_router</code>.
        </p>
      </div>

      {/* Suggestion Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {suggestionCategories.map((cat, idx) => {
          const CatIcon = cat.icon
          return (
            <div key={idx} className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 uppercase tracking-wider px-1">
                <CatIcon size={14} className={cat.color} />
                <span>{cat.category}</span>
              </div>

              <div className="space-y-2.5">
                {cat.items.map((item, itemIdx) => (
                  <button
                    key={itemIdx}
                    onClick={() => onSelect(item.prompt)}
                    className={`w-full text-left p-3.5 rounded-xl glass-card border border-slate-800/80 ${cat.borderColor} transition-all duration-200 group hover:-translate-y-0.5 hover:shadow-lg shadow-black/40 flex flex-col justify-between h-32`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 transition-colors">
                          {item.title}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 text-cyan-400 border border-slate-800">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed font-sans">
                        {item.prompt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-cyan-400 font-mono opacity-0 group-hover:opacity-100 transition-opacity pt-1 border-t border-slate-800/60">
                      <span>Test query →</span>
                      <Zap size={10} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}