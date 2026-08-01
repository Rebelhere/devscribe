import { useState } from 'react'
import { ChatMessage } from './ChatMessage'
import { ChatInput } from './ChatInput'
import { LoadingIndicator } from './LoadingIndicator'
import { SideDrawer } from './SideDrawer'
import { Sparkles } from 'lucide-react'
import { useChat } from '../hooks/useChat'

export function ChatContainer() {
  const { messages, isLoading, sendMessage } = useChat()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleSend = (text) => {
    sendMessage(text)
  }

  return (
    <div className="flex h-screen bg-bg">
      <SideDrawer isOpen={drawerOpen} onToggle={() => setDrawerOpen(!drawerOpen)} />

      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center gap-3 px-6 py-4 border-b border-border bg-surface/50 backdrop-blur-sm">
          <Sparkles size={20} className="text-accent" />
          <h1 className="text-lg font-semibold text-foreground font-sans">
            DevScribe
          </h1>
          <span className="text-xs text-muted-foreground font-mono bg-muted px-2 py-0.5 rounded-full">
            v1.0
          </span>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4">
          {messages.length === 0 && !isLoading && (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center max-w-md">
                <Sparkles size={40} className="mx-auto mb-4 text-accent/60" />
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Welcome to DevScribe
                </h2>
                <p className="text-sm text-muted-foreground">
                  Ask about framework syntaxes, breaking changes, or migration guides.
                  Your questions are answered using retrieved documentation context.
                </p>
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <ChatMessage key={i} message={msg} />
          ))}

          {isLoading && <LoadingIndicator />}
        </div>

        {/* Input */}
        <ChatInput onSend={handleSend} isLoading={isLoading} />
      </main>
    </div>
  )
}