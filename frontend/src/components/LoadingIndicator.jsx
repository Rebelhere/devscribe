import { Loader2 } from 'lucide-react'

export function LoadingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3" role="status" aria-label="Loading response">
      <span className="typing-dot w-2 h-2 rounded-full bg-accent inline-block" />
      <span className="typing-dot w-2 h-2 rounded-full bg-accent inline-block" />
      <span className="typing-dot w-2 h-2 rounded-full bg-accent inline-block" />
    </div>
  )
}