/**
 * 前端 API 调用封装
 * 对接 Cloudflare Functions /api/chat 代理端点（流式SSE）
 */

import { ApiConfig } from './../hooks/useApiConfig'

export interface SendMessageOptions {
  messages: { role: 'user' | 'assistant'; content: string }[]
  stageId: string
  apiConfig: ApiConfig
  onDelta: (text: string) => void
  onDone: () => void
  onError: (err: string) => void
  signal?: AbortSignal
}

export async function sendChatMessage(options: SendMessageOptions): Promise<void> {
  const { messages, stageId, apiConfig, onDelta, onDone, onError, signal } = options

  let response: Response
  try {
    response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, stageId, apiConfig }),
      signal,
    })
  } catch (err) {
    if ((err as Error).name === 'AbortError') return
    onError('网络请求失败，请检查网络连接')
    return
  }

  if (!response.ok) {
    const text = await response.text().catch(() => '')
    onError(`服务暂时不可用 (${response.status})${text ? '：' + text : ''}`)
    return
  }

  const reader = response.body?.getReader()
  if (!reader) {
    onError('读取响应失败')
    return
  }

  const decoder = new TextDecoder()
  let buffer = ''

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() ?? ''

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue
        const data = line.slice(6).trim()
        if (data === '[DONE]') {
          onDone()
          return
        }
        try {
          const parsed = JSON.parse(data)
          const delta = parsed?.choices?.[0]?.delta?.content
          if (delta) onDelta(delta)
        } catch {
          // 忽略非 JSON 行
        }
      }
    }
    onDone()
  } catch (err) {
    if ((err as Error).name === 'AbortError') return
    onError('读取响应时发生错误')
  } finally {
    reader.cancel().catch(() => {})
  }
}
