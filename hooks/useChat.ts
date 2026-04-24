'use client'

import { useState, useRef, useCallback } from 'react'
import { ChatMessage } from '@/types'
import { sendChatMessage } from '@/lib/api'
import { useApiConfig } from '@/hooks/useApiConfig'

export function useChat(stageId: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  const { config } = useApiConfig()

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return

      const userMsg: ChatMessage = {
        id: Date.now().toString(),
        role: 'user',
        content,
        timestamp: Date.now(),
      }

      const assistantMsgId = (Date.now() + 1).toString()
      const assistantMsg: ChatMessage = {
        id: assistantMsgId,
        role: 'assistant',
        content: '',
        timestamp: Date.now() + 1,
      }

      setMessages((prev) => [...prev, userMsg, assistantMsg])
      setIsLoading(true)
      setError(null)

      abortRef.current = new AbortController()

      const historyMessages = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }))

      await sendChatMessage({
        messages: [...historyMessages, { role: 'user', content }],
        stageId,
        apiConfig: config,
        signal: abortRef.current.signal,
        onDelta: (delta) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId ? { ...m, content: m.content + delta } : m
            )
          )
        },
        onDone: () => {
          setIsLoading(false)
        },
        onError: (err) => {
          setError(err)
          setIsLoading(false)
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId
                ? { ...m, content: '⚠️ ' + err }
                : m
            )
          )
        },
      })
    },
    [messages, stageId, isLoading, config]
  )

  const stopGeneration = useCallback(() => {
    abortRef.current?.abort()
    setIsLoading(false)
  }, [])

  const clearMessages = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return { messages, isLoading, error, sendMessage, stopGeneration, clearMessages }
}
