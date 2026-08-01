import { useState, useEffect } from 'react'
import { Sparkles, Database, Cpu, CheckCircle2 } from 'lucide-react'
import loadingBadge from '../assets/loading-badge.png'
import logoSrc from '../assets/logo.png'

export function SplashScreen({ onFinish }) {
  const [progress, setProgress] = useState(0)
  const [statusText, setStatusText] = useState('Initializing DevScribe Engine...')
  const [isFading, setIsFading] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setProgress(35)
      setStatusText('Connecting to Pinecone Vector Index (devscribe-docs)...')
    }, 400)

    const timer2 = setTimeout(() => {
      setProgress(70)
      setStatusText('Loading OpenRouter Gemma 4 Model Interface...')
    }, 900)

    const timer3 = setTimeout(() => {
      setProgress(100)
      setStatusText('Knowledge Pipeline Ready!')
    }, 1400)

    const timer4 = setTimeout(() => {
      setIsFading(true)
    }, 1700)

    const timer5 = setTimeout(() => {
      onFinish()
    }, 2100)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
      clearTimeout(timer4)
      clearTimeout(timer5)
    }
  }, [onFinish])

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#090d16] flex flex-col items-center justify-center p-6 transition-all duration-500 ease-out select-none ${
        isFading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background Glow Decorations */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-cyan-600/20 via-purple-600/20 to-pink-600/20 rounded-full blur-[150px] pointer-events-none" />

      {/* Main Metallic Badge Card */}
      <div className="relative z-10 flex flex-col items-center max-w-sm w-full text-center space-y-6">
        {/* Floating Metallic Pin Badge Container */}
        <div className="relative group cursor-pointer">
          <div className="w-44 h-44 rounded-3xl p-1 bg-slate-900/90 border border-slate-700/60 shadow-glow-combined animate-float flex items-center justify-center overflow-hidden">
              <img
              src={loadingBadge}
              alt="DevScribe Metallic Badge"
              className="w-full h-full object-cover rounded-2xl filter drop-shadow-[0_10px_20px_rgba(6,182,212,0.4)]"
            />
          </div>
          {/* Glowing Aura Ring */}
          <div className="absolute -inset-3 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-40 animate-pulse-slow -z-10" />
        </div>

        {/* Title & Tagline */}
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-slate-100 tracking-tight flex items-center justify-center gap-2">
            <span>DevScribe</span>
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 shadow-sm">
              AI
            </span>
          </h1>
          <p className="text-xs text-slate-400 font-mono">
            Smart Documentation for Developers
          </p>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full space-y-2.5 pt-2">
          <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800 p-0.5">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full transition-all duration-500 ease-out shadow-glow-cyan"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5 text-cyan-300 animate-pulse truncate max-w-[240px]">
              <Sparkles size={12} className="text-cyan-400 flex-shrink-0 animate-spin" />
              <span className="truncate">{statusText}</span>
            </span>
            <span className="font-bold text-slate-300">{progress}%</span>
          </div>
        </div>

        {/* Technical Specs Footer Badges */}
        <div className="flex items-center justify-center gap-3 text-[10px] text-slate-500 font-mono pt-4 border-t border-slate-800/80 w-full">
          <span className="flex items-center gap-1">
            <Database size={10} className="text-purple-400" />
            <span>Pinecone Docs</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Cpu size={10} className="text-cyan-400" />
            <span>Nemotron Ultra</span>
          </span>
        </div>
      </div>
    </div>
  )
}
