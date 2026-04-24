'use client'

import { useState, useRef, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import BottomNav from '@/components/layout/BottomNav'
import { useChat } from '@/hooks/useChat'
import { useStage } from '@/hooks/useStage'
import { getStageById } from '@/lib/stages'
import { useApiConfig } from '@/hooks/useApiConfig'
import { useRouter } from 'next/navigation'

function StructuredMessage({ content }: { content: string }) {
  // 用正则粗略解析，支持流式渲染的不完整字符串
  const riskMatch = content.match(/1\.\s*风险等级：\s*(.+?)(?:\n|$)/)
  const explainMatch = content.match(/2\.\s*核心解释：\s*([\s\S]+?)(?:\n3\.\s*安全替代：|$)/)
  const alternativeMatch = content.match(/3\.\s*安全替代：\s*([\s\S]+)/)

  if (!riskMatch && !content.includes('1. 风险等级')) {
    return <span className="whitespace-pre-wrap">{content}</span>
  }

  const riskText = riskMatch ? riskMatch[1].trim() : '分析中...'
  const explainText = explainMatch ? explainMatch[1].trim() : ''
  const altText = alternativeMatch ? alternativeMatch[1].trim() : ''

  let badgeColor = 'bg-gray-100 text-gray-700 border-gray-200'
  if (riskText.includes('🔴') || riskText.includes('禁忌')) {
    badgeColor = 'bg-danger-50 text-danger-700 border-danger-200'
  } else if (riskText.includes('🟡') || riskText.includes('谨慎')) {
    badgeColor = 'bg-caution-50 text-caution-700 border-caution-200'
  } else if (riskText.includes('🟢') || riskText.includes('推荐') || riskText.includes('安全')) {
    badgeColor = 'bg-safe-50 text-safe-700 border-safe-200'
  }

  return (
    <div className="space-y-3">
      {/* 风险等级 */}
      {content.includes('1. 风险等级') && (
        <div className={`inline-flex px-2.5 py-1 rounded-md text-[13px] font-bold border ${badgeColor}`}>
          {riskText}
        </div>
      )}

      {/* 核心解释 */}
      {content.includes('2. 核心解释') && (
        <div className="text-[13px] leading-relaxed text-gray-700">
          <div className="font-bold text-gray-900 mb-0.5">🧠 核心解释</div>
          {explainText || <span className="animate-pulse text-gray-400">...</span>}
        </div>
      )}

      {/* 安全替代 */}
      {content.includes('3. 安全替代') && (
        <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-[13px]">
          <div className="font-bold text-gray-900 mb-0.5">💡 安全替代</div>
          <div className="text-gray-600">{altText || <span className="animate-pulse text-gray-400">...</span>}</div>
        </div>
      )}
    </div>
  )
}

function ChatContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { stageId } = useStage()
  const currentStage = getStageById(stageId)
  const { messages, isLoading, sendMessage, stopGeneration, clearMessages } = useChat(stageId)
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const { hasValidConfig } = useApiConfig()

  // 接收首页传来的预填查询
  useEffect(() => {
    const q = searchParams.get('q')
    if (q) {
      setInput(q)
      inputRef.current?.focus()
    }
  }, [searchParams])

  // 自动滚动到底部
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    const text = input.trim()
    if (!text) return
    if (!hasValidConfig) {
      if (confirm('尚未配置大模型通讯密钥。是否前往「我的」页面进行配置？')) {
        router.push('/profile')
      }
      return
    }
    setInput('')
    sendMessage(text)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-screen">
      {/* 顶部标题栏 */}
      <div className="glass border-b border-white/60 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="text-sm font-semibold text-gray-800">💬 AI 饮食安全助手</h1>
          {currentStage && (
            <p className="text-[11px] text-gray-500">
              {currentStage.emoji} {currentStage.label}
            </p>
          )}
        </div>
        {messages.length > 0 && (
          <button
            onClick={clearMessages}
            className="text-[11px] text-gray-400 hover:text-red-400 transition-colors px-2 py-1"
          >
            清空对话
          </button>
        )}
      </div>

      {/* 消息列表 */}
      <div className="flex-1 overflow-y-auto px-4 py-4 pb-36 space-y-4">
        {messages.length === 0 && (
          <div className="text-center pt-10 animate-fade-in">
            <div className="text-5xl mb-4">👩‍⚕️</div>
            <p className="text-gray-600 font-medium text-sm">您好！我是您的饮食安全顾问</p>
            <p className="text-gray-400 text-xs mt-1">请直接问我任何食材是否安全</p>
            {/* 快捷提问 */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {['螃蟹可以吃吗？', '薏米要避免吗？', '山楂有什么风险？', '什么鱼最安全？'].map(
                (q) => (
                  <button
                    key={q}
                    onClick={() => { setInput(q); inputRef.current?.focus() }}
                    className="text-xs px-3 py-1.5 rounded-full border border-primary-200 text-primary-600 bg-primary-50 hover:bg-primary-100 transition-colors"
                  >
                    {q}
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}
          >
            {msg.role === 'assistant' && (
              <span className="text-xl mr-2 mt-1 shrink-0">👩‍⚕️</span>
            )}
            <div
              className={`max-w-[82%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap
                ${msg.role === 'user'
                  ? 'bg-primary-500 text-white rounded-tr-sm'
                  : 'bg-white text-gray-800 shadow-card rounded-tl-sm'
                }
                ${msg.role === 'assistant' && !msg.content ? 'typing-cursor' : ''}
              `}
            >
              {msg.role === 'assistant' ? (
                <StructuredMessage content={msg.content} />
              ) : (
                msg.content
              )}
              {msg.role === 'assistant' && isLoading && msg === messages[messages.length - 1] && !msg.content && (
                <span className="inline-flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce-dot" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce-dot" style={{ animationDelay: '160ms' }} />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce-dot" style={{ animationDelay: '320ms' }} />
                </span>
              )}
            </div>
            {msg.role === 'user' && (
              <span className="text-xl ml-2 mt-1 shrink-0">👤</span>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* 输入区域 */}
      <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-md px-4 pb-2 z-20">
        <div className="glass border border-white/60 rounded-2xl shadow-card p-2 flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入食材名称或饮食问题…"
            rows={1}
            className="flex-1 resize-none bg-transparent text-sm text-gray-800 placeholder-gray-400
                       focus:outline-none py-2 px-2 max-h-28 min-h-[2rem]"
            style={{ height: 'auto' }}
            onInput={(e) => {
              const el = e.currentTarget
              el.style.height = 'auto'
              el.style.height = `${Math.min(el.scrollHeight, 112)}px`
            }}
          />
          {isLoading ? (
            <button
              onClick={stopGeneration}
              className="shrink-0 w-9 h-9 rounded-xl bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
            >
              <span className="text-gray-600 text-sm">⏹</span>
            </button>
          ) : (
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="shrink-0 w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center
                         shadow-float hover:bg-primary-600 active:scale-95 transition-all
                         disabled:opacity-40 disabled:pointer-events-none"
            >
              <span className="text-white text-sm">↑</span>
            </button>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

export default function ChatPage() {
  return (
    <Suspense>
      <ChatContent />
    </Suspense>
  )
}
