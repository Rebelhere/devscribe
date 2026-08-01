import { FileText } from 'lucide-react'

export function SourceBadge({ source }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted text-muted-foreground text-xs font-mono border border-border">
      <FileText size={12} />
      {source}
    </span>
  )
}