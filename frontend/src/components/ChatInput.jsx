import { useState, useRef, useCallback } from 'react'
import { Send, Square } from 'lucide-react'

export function ChatInput({ onSend, isLoading }) {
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
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`
    }
  }, [])

  return (
    <div className="flex items-end gap-2 p-4 border-t border-border bg-surface">
      <textarea
        ref={textareaRef}
        value={input}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Ask about framework syntaxes, breaking changes, or migration guides..."
        className="flex-1 bg-primary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent resize-none font-sans"
        rows={1}
        disabled={isLoading}
        aria-label="Chat message input"
      />
      <button
        onClick={isLoading ? undefined : handleSubmit}
        disabled={!input.trim() || isLoading}
        className="p-3 rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex-shrink-0"
        aria-label="Send message"
      >
        {isLoading ? <Square size={18} /> : <Send size={18} />}
      </button>
    </div>
  )
}