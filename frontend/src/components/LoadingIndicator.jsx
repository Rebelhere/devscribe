import { Sparkles, Database, Cpu } from 'lucide-react'
import logoSrc from '../assets/logo.png'

export function LoadingIndicator() {
  return (
    <div className="message-enter flex gap-3.5 w-full max-w-4xl mx-auto py-2">
      {/* DevScribe Logo Avatar with Glow Pulse */}
      <div className="w-8 h-8 rounded-lg bg-slate-900 border border-cyan-500/50 p-1 flex items-center justify-center shadow-lg shadow-cyan-500/20 relative animate-pulse">
        <img src={logoSrc} alt="Thinking..." className="w-full h-full object-contain opacity-80" />
      </div>

      <div className="flex flex-col gap-2 max-w-[80%]">
        <div className="flex items-center gap-2 text-[11px] text-cyan-400 font-mono">
          <span className="font-semibold">DevScribe AI</span>
          <span>• Thinking...</span>
        </div>

        <div className="glass-card rounded-2xl p-4 border border-cyan-500/30 text-slate-200 shadow-xl space-y-3">
          <div className="flex items-center gap-2.5 text-xs text-cyan-300">
            <Sparkles size={14} className="animate-spin text-cyan-400" />
            <span className="font-medium animate-pulse">
              Retrieving documentation index & processing prompt...
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-400 font-mono border-t border-slate-800/80 pt-2.5">
            <div className="flex items-center gap-1.5">
              <Database size={12} className="text-purple-400" />
              <span>Pinecone Vector Store</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Cpu size={12} className="text-cyan-400" />
              <span>Nemotron Ultra</span>
            </div>
          </div>

          {/* Skeleton Lines */}
          <div className="space-y-2 pt-1">
            <div className="h-3 bg-gradient-to-r from-slate-800 via-cyan-950/40 to-slate-800 rounded-full w-full animate-shimmer"></div>
            <div className="h-3 bg-gradient-to-r from-slate-800 via-purple-950/40 to-slate-800 rounded-full w-4/5 animate-shimmer"></div>
            <div className="h-3 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 rounded-full w-2/3 animate-shimmer"></div>
          </div>
        </div>
      </div>
    </div>
  )
}