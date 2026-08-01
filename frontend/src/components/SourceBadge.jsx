import { useState } from 'react'
import { FileText, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react'

export function SourceBadge({ source }) {
  const [expanded, setExpanded] = useState(false)
  
  // Format source path for display (e.g. docs/langchain_v3/migration.md -> migration.md)
  const cleanPath = source ? source.replace(/\\/g, '/') : 'Documentation'
  const fileName = cleanPath.split('/').pop() || 'Doc Reference'
  const dirPath = cleanPath.split('/').slice(0, -1).join('/') || 'docs'

  return (
    <div className="inline-flex flex-col text-xs font-mono">
      <button
        onClick={() => setExpanded(!expanded)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/80 hover:bg-slate-800 text-cyan-400 border border-slate-700/60 hover:border-cyan-500/40 transition-all duration-150 group shadow-sm"
        title={cleanPath}
      >
        <FileText size={12} className="text-cyan-400 group-hover:scale-110 transition-transform" />
        <span className="font-semibold">{fileName}</span>
        {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>

      {expanded && (
        <div className="mt-1 p-2 rounded-lg bg-slate-950/90 border border-cyan-500/20 text-slate-300 max-w-sm font-sans text-xs space-y-1 shadow-lg backdrop-blur-md animate-fade-in">
          <div className="flex items-center justify-between text-[11px] text-cyan-300/80 font-mono pb-1 border-b border-slate-800">
            <span>Path: {dirPath}</span>
            <ExternalLink size={10} />
          </div>
          <p className="text-[11px] text-slate-400 font-mono break-all pt-0.5">
            {cleanPath}
          </p>
        </div>
      )}
    </div>
  )
}