import { useState, useRef, useEffect } from 'react'
import { ChatMessage } from './ChatMessage'
import { ChatInput } from './ChatInput'
import { LoadingIndicator } from './LoadingIndicator'
import { SideDrawer } from './SideDrawer'
import { PromptSuggestions } from './PromptSuggestions'
import { useChat } from '../hooks/useChat'
import {
  PanelLeft,
  Sparkles,
  RotateCcw,
  Download,
  Share2,
  Database,
  Cpu,
} from 'lucide-react'
import logoSrc from '../assets/logo.png'

export function ChatContainer() {
  const {
    threads,
    activeThreadId,
    activeThread,
    messages,
    isLoading,
    sendMessage,
    createNewThread,
    selectThread,
    deleteThread,
    clearMessages,
    stopGeneration,
    setFeedback,
  } = useChat()

  const [drawerOpen, setDrawerOpen] = useState(true)
  const messagesEndRef = useRef(null)

  // Auto-scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const handleSend = (text) => {
    sendMessage(text)
  }

  // Export current conversation as Markdown file
  const handleExportMarkdown = () => {
    if (!messages || messages.length === 0) return

    let content = `# ${activeThread?.title || 'DevScribe Chat'}\n\n`
    content += `*Exported on ${new Date().toLocaleString()}*\n\n---\n\n`

    messages.forEach((msg) => {
      const role = msg.role === 'user' ? '### 👤 User' : '### ⚡ DevScribe AI'
      content += `${role} (${msg.timestamp || ''}):\n\n${msg.content}\n\n`
      if (msg.sources && msg.sources.length > 0) {
        content += `**Sources:**\n`
        msg.sources.forEach((s) => (content += `- \`${s}\`\n`))
        content += `\n`
      }
      content += `---\n\n`
    })

    const blob = new Blob([content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `DevScribe_${activeThread?.title?.replace(/[^a-zA-Z0-9]/g, '_') || 'chat'}.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex h-screen bg-bg overflow-hidden relative font-sans">
      {/* Background Radial Glow Decorations */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none -z-0" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none -z-0" />

      {/* Left Sidebar Drawer */}
      <SideDrawer
        isOpen={drawerOpen}
        onToggle={() => setDrawerOpen(!drawerOpen)}
        threads={threads}
        activeThreadId={activeThreadId}
        onSelectThread={selectThread}
        onNewThread={createNewThread}
        onDeleteThread={deleteThread}
        onExportThread={handleExportMarkdown}
        onClearAll={clearMessages}
      />

      {/* Main Chat Workspace Area */}
      <main
        className={`flex-1 flex flex-col min-w-0 h-full relative z-10 transition-all duration-300 ease-in-out ${
          drawerOpen ? 'lg:pl-72' : 'pl-0'
        }`}
      >
        {/* Top Header Bar */}
        <header className="flex items-center justify-between px-5 py-3 border-b border-slate-800/80 glass-panel">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(!drawerOpen)}
              className={`p-2 rounded-xl border transition-all shadow-sm ${
                drawerOpen
                  ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-cyan-400'
                  : 'bg-cyan-950/80 border-cyan-500/50 text-cyan-300 shadow-glow-cyan'
              }`}
              title={drawerOpen ? 'Close Navigation Sidebar' : 'Open Navigation Sidebar'}
              aria-label="Toggle Navigation Sidebar"
            >
              <PanelLeft size={18} />
            </button>

            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-slate-900 border border-cyan-500/40 p-0.5 flex items-center justify-center shadow-md">
                <img src={logoSrc} alt="DevScribe Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-sm font-extrabold text-slate-100 tracking-tight flex items-center gap-2">
                  <span>DevScribe</span>
                  <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                    AI Assistant
                  </span>
                </h1>
              </div>
            </div>
          </div>

          {/* Model info & Quick header controls */}
          <div className="flex items-center gap-2.5">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300 text-xs font-mono">
              <Cpu size={12} className="text-cyan-400" />
              <span>Nemotron Ultra</span>
              <span className="text-slate-600">|</span>
              <Database size={12} className="text-purple-400" />
              <span>Pinecone</span>
            </div>

            {messages.length > 0 && (
              <>
                <button
                  onClick={clearMessages}
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-red-400 hover:border-red-500/40 transition-colors"
                  title="Clear conversation messages"
                >
                  <RotateCcw size={16} />
                </button>

                <button
                  onClick={handleExportMarkdown}
                  className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                  title="Export Chat Markdown"
                >
                  <Download size={16} />
                </button>
              </>
            )}
          </div>
        </header>

        {/* Chat Feed / Welcome Container */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 scroll-smooth">
          {messages.length === 0 && !isLoading ? (
            <div className="h-full flex flex-col justify-center items-center py-8">
              {/* Logo & Welcome Hero Header */}
              <div className="text-center space-y-4 mb-6">
                <div className="relative inline-block group">
                  <div className="w-20 h-20 rounded-2xl bg-slate-900 border-2 border-cyan-500/50 p-2 mx-auto flex items-center justify-center shadow-glow-combined animate-float">
                    <img src={logoSrc} alt="DevScribe Hero" className="w-full h-full object-contain" />
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition duration-500 -z-10" />
                </div>
              </div>

              {/* Starter Prompt Cards */}
              <PromptSuggestions onSelect={handleSend} />
            </div>
          ) : (
            <div className="space-y-4 pb-4">
              {messages.map((msg, i) => (
                <ChatMessage
                  key={msg.id || i}
                  message={msg}
                  onFeedback={setFeedback}
                  onRetry={i === messages.length - 1 && msg.role === 'assistant' ? () => sendMessage(messages[i - 1]?.content) : null}
                />
              ))}

              {isLoading && <LoadingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Floating Bottom Input Area */}
        <ChatInput
          onSend={handleSend}
          isLoading={isLoading}
          onStop={stopGeneration}
          onClear={messages.length > 0 ? clearMessages : null}
        />
      </main>
    </div>
  )
}