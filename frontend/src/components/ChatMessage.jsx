import { useState } from 'react'
import { Copy, Check, ThumbsUp, ThumbsDown, User, Layers, RefreshCw, AlertTriangle } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { SourceBadge } from './SourceBadge'
import { copyToClipboard } from '../utils/copyToClipboard'
import logoSrc from '../assets/logo.png'

export function ChatMessage({ message, onFeedback, onRetry }) {
  const [copied, setCopied] = useState(false)
  const [copiedCodeId, setCopiedCodeId] = useState(null)
  const isUser = message.role === 'user'

  const handleCopyMessage = async () => {
    const success = await copyToClipboard(message.content)
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleCopyCode = async (codeText, id) => {
    const success = await copyToClipboard(codeText)
    if (success) {
      setCopiedCodeId(id)
      setTimeout(() => setCopiedCodeId(null), 2000)
    }
  }

  return (
    <div className={`message-enter flex gap-3.5 w-full max-w-4xl mx-auto py-1.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className="flex-shrink-0 mt-1">
        {isUser ? (
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-cyan-950/40">
            <User size={16} />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-lg bg-slate-900 border border-cyan-500/40 p-1 flex items-center justify-center shadow-lg shadow-cyan-500/10 group relative">
            <img src={logoSrc} alt="DevScribe AI" className="w-full h-full object-contain" />
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg blur opacity-30 group-hover:opacity-60 transition duration-300 -z-10"></div>
          </div>
        )}
      </div>

      {/* Message Content — user bubbles stay narrow, AI takes full width */}
      <div className={`flex flex-col gap-1.5 ${isUser ? 'items-end max-w-[75%]' : 'items-start flex-1 min-w-0'}`}>
        {/* Name & Time */}
        <div className="flex items-center gap-2 px-1 text-[11px] text-slate-400 font-mono">
          <span className="font-semibold text-slate-300">
            {isUser ? 'You' : 'DevScribe AI'}
          </span>
          {message.timestamp && <span>• {message.timestamp}</span>}
        </div>

        {/* ── USER bubble ── */}
        {isUser && (
          <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm leading-relaxed shadow-lg shadow-cyan-900/30">
            <p className="whitespace-pre-wrap font-sans">{message.content}</p>
          </div>
        )}

        {/* ── ASSISTANT response — flat, full-width, document style ── */}
        {!isUser && !message.isError && (
          <div className="w-full space-y-1">
            <div className="text-sm text-slate-200 leading-7 w-full">
              <ReactMarkdown
                components={{
                  // Paragraphs — good line-height, no orphan words
                  p({ children }) {
                    return (
                      <p className="mb-3 last:mb-0 text-slate-200 leading-7 text-sm text-balance">
                        {children}
                      </p>
                    )
                  },
                  // Headings
                  h1({ children }) {
                    return <h1 className="text-xl font-bold text-slate-100 mt-5 mb-2 border-b border-slate-800 pb-1">{children}</h1>
                  },
                  h2({ children }) {
                    return <h2 className="text-base font-bold text-slate-100 mt-4 mb-2">{children}</h2>
                  },
                  h3({ children }) {
                    return <h3 className="text-sm font-semibold text-cyan-300 mt-3 mb-1.5">{children}</h3>
                  },
                  // Lists
                  ul({ children }) {
                    return <ul className="my-2 space-y-1 pl-5 list-disc marker:text-cyan-500">{children}</ul>
                  },
                  ol({ children }) {
                    return <ol className="my-2 space-y-1 pl-5 list-decimal marker:text-cyan-500">{children}</ol>
                  },
                  li({ children }) {
                    return <li className="text-slate-300 text-sm leading-6 pl-1">{children}</li>
                  },
                  // Blockquote
                  blockquote({ children }) {
                    return (
                      <blockquote className="my-3 pl-4 border-l-2 border-cyan-500 text-slate-400 italic text-sm">
                        {children}
                      </blockquote>
                    )
                  },
                  // Strong / Em
                  strong({ children }) {
                    return <strong className="font-semibold text-slate-100">{children}</strong>
                  },
                  em({ children }) {
                    return <em className="italic text-slate-300">{children}</em>
                  },
                  // Horizontal rule
                  hr() {
                    return <hr className="my-4 border-slate-800" />
                  },
                  // Inline + block code
                  code({ node, inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || '')
                    const language = match ? match[1] : ''
                    const codeString = String(children).replace(/\n$/, '')
                    const codeId = `code_${Math.random().toString(36).substr(2, 9)}`
                    const lines = codeString.split('\n')

                    // Treat as inline if: explicitly inline, OR single short line (≤60 chars, no language tag)
                    const isShortSnippet = !inline && lines.length === 1 && codeString.trim().length <= 60 && !language

                    if (inline || isShortSnippet) {
                      return (
                        <code className="bg-slate-800/90 text-cyan-300 border border-slate-700/50 rounded px-1.5 py-0.5 font-mono text-[0.82em] mx-0.5 whitespace-nowrap">
                          {children}
                        </code>
                      )
                    }

                    return (
                      <div className="my-4 rounded-xl overflow-hidden border border-slate-700/60 bg-slate-950 shadow-xl">
                        {/* Header Bar */}
                        <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800">
                          <span className="text-cyan-400 font-mono font-semibold uppercase tracking-wider text-[11px]">
                            {language || 'code'}
                          </span>
                          <button
                            onClick={() => handleCopyCode(codeString, codeId)}
                            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-800 hover:bg-cyan-950 text-slate-300 hover:text-cyan-300 transition-colors border border-slate-700"
                            aria-label="Copy code"
                          >
                            {copiedCodeId === codeId ? (
                              <>
                                <Check size={12} className="text-green-400" />
                                <span className="text-green-400">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy size={12} />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        {/* Code Body */}
                        <pre className="p-4 overflow-x-auto font-mono text-[0.82rem] leading-6 text-cyan-100 bg-[#050810]">
                          <code className={className} {...props}>
                            {children}
                          </code>
                        </pre>
                      </div>
                    )
                  },
                  // Tables
                  table({ children }) {
                    return (
                      <div className="my-3 overflow-x-auto rounded-xl border border-slate-800">
                        <table className="w-full text-sm border-collapse">{children}</table>
                      </div>
                    )
                  },
                  thead({ children }) {
                    return <thead className="bg-slate-900/80">{children}</thead>
                  },
                  th({ children }) {
                    return <th className="px-4 py-2 text-left text-xs font-semibold text-cyan-300 font-mono border-b border-slate-800">{children}</th>
                  },
                  td({ children }) {
                    return <td className="px-4 py-2 text-slate-300 text-sm border-b border-slate-800/60">{children}</td>
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          </div>
        )}

        {/* ── ERROR response ── */}
        {!isUser && message.isError && (
          <div className="w-full flex items-start gap-3 p-4 rounded-xl bg-red-950/30 border border-red-800/50 text-red-200">
            <AlertTriangle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-red-300 text-sm mb-1">Error</p>
              <p className="text-sm text-red-200/80 leading-relaxed">{message.content}</p>
            </div>
          </div>
        )}

        {/* Sources */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="mt-2 space-y-1.5 w-full">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
              <Layers size={12} className="text-cyan-400" />
              <span>Retrieved from {message.sources.length} source{message.sources.length > 1 ? 's' : ''}:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {message.sources.map((source, i) => (
                <SourceBadge key={i} source={source} />
              ))}
            </div>
          </div>
        )}

        {/* Action Toolbar — assistant only */}
        {!isUser && (
          <div className="flex items-center gap-1 mt-1 px-0.5 text-slate-500">
            <button
              onClick={handleCopyMessage}
              className="p-1.5 rounded-lg hover:bg-slate-800/80 hover:text-cyan-400 transition-colors"
              title="Copy full response"
            >
              {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
            </button>
            <button
              onClick={() => onFeedback && onFeedback(message.id, 'like')}
              className={`p-1.5 rounded-lg hover:bg-slate-800/80 transition-colors ${message.feedback === 'like' ? 'text-cyan-400' : ''}`}
              title="Helpful"
            >
              <ThumbsUp size={14} />
            </button>
            <button
              onClick={() => onFeedback && onFeedback(message.id, 'dislike')}
              className={`p-1.5 rounded-lg hover:bg-slate-800/80 transition-colors ${message.feedback === 'dislike' ? 'text-red-400' : ''}`}
              title="Not helpful"
            >
              <ThumbsDown size={14} />
            </button>
            {onRetry && (
              <button
                onClick={onRetry}
                className="p-1.5 rounded-lg hover:bg-slate-800/80 hover:text-purple-400 transition-colors"
                title="Regenerate response"
              >
                <RefreshCw size={13} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}