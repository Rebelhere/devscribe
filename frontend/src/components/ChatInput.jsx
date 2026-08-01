import { useState, useRef, useCallback } from 'react'
import { Send, Square, Trash2, Sparkles, Command } from 'lucide-react'

export function ChatInput({ onSend, isLoading, onStop, onClear, disabled }) {
  const [input, setInput] = useState('')
  const textareaRef = useRef(null)

  const handleSubmit = useCallback(() => {
    const trimmed = input.trim()
    if (!trimmed || isLoading) return
    onSend(trimmed)
    setInput('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }, [input, isLoading, onSend])

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        handleSubmit()
      }
    },
    [handleSubmit]
  )

  const handleChange = useCallback((e) => {
    setInput(e.target.value)
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`
    }
  }, [])

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-4">
      <div className="relative glass-panel rounded-2xl p-2 border border-slate-700/60 shadow-2xl focus-within:border-cyan-500/60 focus-within:shadow-glow-cyan transition-all duration-300">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask DevScribe about framework syntaxes, breaking changes, or migration code..."
          className="w-full bg-transparent px-3 py-2 text-sm text-slate-100 placeholder-slate-400 focus:outline-none resize-none font-sans min-h-[44px] max-h-40 leading-relaxed"
          rows={1}
          disabled={disabled}
          aria-label="Chat message input"
        />

        {/* Input Footer Bar */}
        <div className="flex items-center justify-between pt-1.5 px-2 text-xs border-t border-slate-800/80">
          <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono">
            <span className="inline-flex items-center gap-1">
              <Command size={10} className="text-cyan-400" />
              <span>Enter to send</span>
            </span>
            <span className="hidden sm:inline">• Shift+Enter for newline</span>
          </div>

          <div className="flex items-center gap-2">
            {onClear && (
              <button
                type="button"
                onClick={onClear}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-red-400 transition-colors"
                title="Clear current conversation"
              >
                <Trash2 size={15} />
              </button>
            )}

            {isLoading ? (
              <button
                type="button"
                onClick={onStop}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600/80 hover:bg-red-600 text-white font-medium text-xs transition-all shadow-md animate-pulse"
                title="Stop generation"
              >
                <Square size={13} />
                <span>Stop</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!input.trim() || disabled}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white font-medium text-xs hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md shadow-cyan-950/40 hover:scale-105 active:scale-95"
                aria-label="Send message"
              >
                <span>Send</span>
                <Send size={13} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}