import { useState, useCallback, useRef, useEffect } from 'react'

const rawUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
const API_BASE_URL = rawUrl.replace(/\/$/, '');
const STORAGE_KEY = 'devscribe_chat_threads'

export function useChat() {
  // Load initial threads from localStorage
  const [threads, setThreads] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        return JSON.parse(saved)
      }
    } catch (e) {
      console.error('Failed to load threads from storage', e)
    }
    const defaultId = 'thread_' + Date.now()
    return [
      {
        id: defaultId,
        title: 'New Conversation',
        createdAt: new Date().toISOString(),
        messages: [],
      },
    ]
  })

  const [activeThreadId, setActiveThreadId] = useState(() => {
    return threads[0]?.id || 'thread_1'
  })

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const abortControllerRef = useRef(null)

  // Save threads to localStorage on changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(threads))
    } catch (e) {
      console.error('Failed to save threads to storage', e)
    }
  }, [threads])

  // Get active thread
  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0]
  const messages = activeThread?.messages || []

  // Create new thread
  const createNewThread = useCallback(() => {
    const newId = 'thread_' + Date.now()
    const newThread = {
      id: newId,
      title: 'New Conversation',
      createdAt: new Date().toISOString(),
      messages: [],
    }
    setThreads((prev) => [newThread, ...prev])
    setActiveThreadId(newId)
    setError(null)
  }, [])

  // Switch thread
  const selectThread = useCallback((id) => {
    setActiveThreadId(id)
    setError(null)
  }, [])

  // Delete thread
  const deleteThread = useCallback((id) => {
    setThreads((prev) => {
      const updated = prev.filter((t) => t.id !== id)
      if (updated.length === 0) {
        const newId = 'thread_' + Date.now()
        return [
          {
            id: newId,
            title: 'New Conversation',
            createdAt: new Date().toISOString(),
            messages: [],
          },
        ]
      }
      return updated
    })
    setActiveThreadId((current) => (current === id ? threads[0]?.id : current))
  }, [threads])

  // Clear active messages
  const clearMessages = useCallback(() => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThreadId
          ? { ...t, messages: [], title: 'New Conversation' }
          : t
      )
    )
    setError(null)
  }, [activeThreadId])

  // Send message
  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim() || isLoading) return

      const userMessage = {
        id: 'msg_' + Date.now(),
        role: 'user',
        content: text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }

      // Update messages immediately
      setThreads((prev) =>
        prev.map((t) => {
          if (t.id === activeThreadId) {
            const updatedMessages = [...t.messages, userMessage]
            // Set thread title based on first user message
            const newTitle =
              t.messages.length === 0
                ? text.slice(0, 30) + (text.length > 30 ? '...' : '')
                : t.title
            return { ...t, title: newTitle, messages: updatedMessages }
          }
          return t
        })
      )

      setIsLoading(true)
      setError(null)

      // Setup AbortController for cancellation
      abortControllerRef.current = new AbortController()

      try {
        const response = await fetch(`${API_BASE_URL}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text }),
          signal: abortControllerRef.current.signal,
        })

        if (!response.ok) {
          throw new Error(`HTTP error ${response.status}`)
        }

        const data = await response.json()

        const aiMessage = {
          id: 'msg_' + (Date.now() + 1),
          role: 'assistant',
          content: data.answer,
          sources: data.sources || [],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          feedback: null, // 'like' | 'dislike' | null
        }

        setThreads((prev) =>
          prev.map((t) =>
            t.id === activeThreadId
              ? { ...t, messages: [...t.messages, aiMessage] }
              : t
          )
        )
      } catch (err) {
        if (err.name === 'AbortError') {
          console.log('Request aborted by user')
          return
        }
        setError(err.message)
        const errorMessage = {
          id: 'msg_' + (Date.now() + 1),
          role: 'assistant',
          content: `⚠️ **Error processing request**: ${err.message}. Please make sure backend is running or check your configuration.`,
          sources: [],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isError: true,
        }
        setThreads((prev) =>
          prev.map((t) =>
            t.id === activeThreadId
              ? { ...t, messages: [...t.messages, errorMessage] }
              : t
          )
        )
      } finally {
        setIsLoading(false)
        abortControllerRef.current = null
      }
    },
    [activeThreadId, isLoading]
  )

  // Stop current request
  const stopGeneration = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      setIsLoading(false)
    }
  }, [])

  // Toggle feedback on message
  const setFeedback = useCallback((messageId, type) => {
    setThreads((prev) =>
      prev.map((t) => ({
        ...t,
        messages: t.messages.map((m) =>
          m.id === messageId
            ? { ...m, feedback: m.feedback === type ? null : type }
            : m
        ),
      }))
    )
  }, [])

  return {
    threads,
    activeThreadId,
    activeThread,
    messages,
    isLoading,
    error,
    sendMessage,
    createNewThread,
    selectThread,
    deleteThread,
    clearMessages,
    stopGeneration,
    setFeedback,
  }
}