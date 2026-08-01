import { useState } from 'react'
import {
  PanelLeftClose,
  Plus,
  MessageSquare,
  Trash2,
  Download,
  Sparkles,
  Database,
  Check,
  X,
} from 'lucide-react'
import logoSrc from '../assets/logo.png'

export function SideDrawer({
  isOpen,
  onToggle,
  threads,
  activeThreadId,
  onSelectThread,
  onNewThread,
  onDeleteThread,
  onExportThread,
  onClearAll,
}) {
  const [copiedExport, setCopiedExport] = useState(false)

  const handleExport = () => {
    onExportThread()
    setCopiedExport(true)
    setTimeout(() => setCopiedExport(false), 2000)
  }

  return (
    <>
      {/* Sidebar Overlay / Backdrop (for small screens) */}
      {isOpen && (
        <div
          onClick={onToggle}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Main Collapsible Sidebar Drawer */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-slate-950 border-r border-slate-800/80 z-50 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full pointer-events-none'
        }`}
      >
        {/* Top Header Bar inside Sidebar */}
        <div className="p-4 border-b border-slate-800/80 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-900 border border-cyan-500/40 p-1 flex items-center justify-center shadow-lg shadow-cyan-500/10">
                <img src={logoSrc} alt="DevScribe Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-base font-extrabold text-slate-100 tracking-tight leading-none">
                  Dev<span className="text-cyan-400">Scribe</span>
                </h1>
                <span className="text-[10px] text-cyan-300 font-mono">Documentation AI</span>
              </div>
            </div>

            {/* Sidebar Close Button */}
            <button
              onClick={onToggle}
              className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-900 border border-slate-800 transition-colors"
              aria-label="Close sidebar"
              title="Close sidebar"
            >
              <PanelLeftClose size={18} />
            </button>
          </div>

          {/* New Chat Button */}
          <button
            onClick={onNewThread}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 text-white font-medium text-xs shadow-lg shadow-cyan-950/40 hover:opacity-95 transition-all hover:scale-[1.02] active:scale-98"
          >
            <Plus size={16} />
            <span>New Chat Thread</span>
          </button>
        </div>

        {/* Thread History List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
          <div className="px-2 py-1 flex items-center justify-between text-[11px] font-mono text-slate-400 uppercase tracking-wider">
            <span>Recent Conversations</span>
            <span className="text-cyan-400 font-bold">{threads.length}</span>
          </div>

          {threads.map((thread) => {
            const isActive = thread.id === activeThreadId
            return (
              <div
                key={thread.id}
                onClick={() => onSelectThread(thread.id)}
                className={`group flex items-center justify-between p-2.5 rounded-xl cursor-pointer text-xs transition-all ${
                  isActive
                    ? 'bg-slate-900 text-cyan-300 border border-cyan-500/40 shadow-md'
                    : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <MessageSquare
                    size={14}
                    className={isActive ? 'text-cyan-400 flex-shrink-0' : 'text-slate-400 flex-shrink-0'}
                  />
                  <span className="truncate font-medium">{thread.title || 'Untitled Chat'}</span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onDeleteThread(thread.id)
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-400 transition-opacity"
                  title="Delete conversation"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            )
          })}
        </div>

        {/* Footer Info & Export Actions */}
        <div className="p-3 border-t border-slate-800/80 space-y-3 bg-slate-950/60">
          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>LangChain Pipeline</span>
              </span>
              <span className="text-cyan-400 font-semibold">Active</span>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span className="flex items-center gap-1">
                <Database size={10} className="text-purple-400" />
                <span>Pinecone Index</span>
              </span>
              <span>devscribe-docs</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 text-xs transition-colors"
              title="Export active conversation as Markdown file"
            >
              {copiedExport ? <Check size={13} className="text-green-400" /> : <Download size={13} />}
              <span>{copiedExport ? 'Exported' : 'Export Chat'}</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}