import { PanelLeft, X } from 'lucide-react'
import { PromptSuggestions } from './PromptSuggestions'

export function SideDrawer({ isOpen, onToggle }) {
  return (
    <>
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-surface border border-border text-muted-foreground hover:text-foreground hover:bg-card transition-colors"
        aria-label="Toggle prompt suggestions"
      >
        <PanelLeft size={18} />
      </button>

      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-surface border-r border-border z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-sm font-semibold text-foreground">Suggestions</h2>
          <button
            onClick={onToggle}
            className="p-1 rounded text-muted-foreground hover:text-foreground"
            aria-label="Close drawer"
          >
            <X size={16} />
          </button>
        </div>
        <PromptSuggestions onSelect={() => {}} />
      </aside>
    </>
  )
}