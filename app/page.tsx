'use client'

import Link from 'next/link'
import { useState } from 'react'
import BottomNav from '@/components/layout/BottomNav'
import FoodCard from '@/components/ui/FoodCard'
import { useStage } from '@/hooks/useStage'
import { getStageById, STAGES } from '@/lib/stages'
import { searchFoods } from '@/lib/foodDatabase'
import { FoodRisk } from '@/types'
import { useApiConfig } from '@/hooks/useApiConfig'
import { useIngredientAnalysis } from '@/hooks/useIngredientAnalysis'
import AnalysisResultCard from '@/components/ui/AnalysisResultCard'
import { useRouter } from 'next/navigation'
import Tesseract from 'tesseract.js'

export default function HomePage() {
  const { stageId, setStageId } = useStage()
  const currentStage = getStageById(stageId)
  const [quickQuery, setQuickQuery] = useState('')
  const [quickResults, setQuickResults] = useState<FoodRisk[]>([])
  const { config, hasValidConfig } = useApiConfig()
  const { analyze, loading, result, error, reset } = useIngredientAnalysis()
  const [ocrModal, setOcrModal] = useState(false)
  const [ocrInput, setOcrInput] = useState('')
  const [isOcrProcessing, setIsOcrProcessing] = useState(false)
  const router = useRouter()

  const handleOcrFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsOcrProcessing(true)
    try {
      const { data: { text } } = await Tesseract.recognize(file, 'chi_sim+eng')
      setOcrInput(text)
    } catch (err) {
      alert('识别失败，请尝试直接输入文字')
    } finally {
      setIsOcrProcessing(false)
    }
  }

  const handleQuickSearch = (q: string) => {
    setQuickQuery(q)
    if (q.trim().length >= 1) {
      setQuickResults(searchFoods(q))
    } else {
      setQuickResults([])
    }
  }

  return (
    <div className="pb-24">
      {/* ===== 顶部 Hero ===== */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary-500 via-primary-400 to-pink-300 px-5 pt-12 pb-8">
        {/* 装饰圆 */}
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
        <div className="absolute top-4 -right-4 w-24 h-24 rounded-full bg-white/10" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-3xl">🤰</span>
            <div>
              <h1 className="text-xl font-bold text-white leading-tight">孕育饮食安全助手</h1>
              <p className="text-primary-100 text-xs mt-0.5">IVF移植后 & 孕期饮食指南</p>
            </div>
          </div>

          {/* 阶段切换 */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {STAGES.map((s) => (
              <button
                key={s.id}
                onClick={() => setStageId(s.id)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all duration-150
                  ${stageId === s.id
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'bg-white/20 text-white/90 hover:bg-white/30'
                  }`}
              >
                {s.emoji} {s.label}
              </button>
            ))}
          </div>

          {/* 快速搜索框 */}
          <div className="relative">
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => handleQuickSearch(e.target.value)}
              placeholder="输入食材名称快速查询，如：螃蟹、山楂…"
              className="w-full px-4 py-3 pr-12 rounded-xl bg-white/95 text-gray-800 text-sm
                         placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xl">🔍</span>
          </div>
        </div>
      </div>

      <div className="px-4 mt-4 space-y-4">
        {/* ===== 当前阶段注意事项 ===== */}
        {currentStage && (
          <div className="card border border-primary-100 animate-slide-up">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{currentStage.emoji}</span>
              <div>
                <p className="text-sm font-semibold text-gray-800">{currentStage.label}</p>
                <p className="text-xs text-gray-500">{currentStage.sublabel}</p>
              </div>
            </div>
            <div className="space-y-1">
              {currentStage.restrictions.map((r, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-gray-600">
                  <span className="text-danger-500 mt-0.5 shrink-0">⚠</span>
                  <span>{r}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== 快速搜索结果 ===== */}
        {quickQuery && (
          <div className="space-y-2 animate-fade-in">
            <p className="text-xs text-gray-500 font-medium">
              搜索「{quickQuery}」— {quickResults.length > 0 ? `找到 ${quickResults.length} 条` : '本地数据库无结果，可用 AI 助手查询'}
            </p>
            {quickResults.length > 0 ? (
              quickResults.map((food) => (
                <FoodCard key={food.id} food={food} currentStageId={stageId} />
              ))
            ) : (
              <Link href={`/chat?q=${encodeURIComponent(quickQuery)}`}>
                <div className="card border border-dashed border-primary-200 text-center py-4 hover:bg-primary-50 transition-colors">
                  <p className="text-sm text-primary-600 font-medium">💬 用 AI 助手查询「{quickQuery}」</p>
                  <p className="text-xs text-gray-400 mt-1">点击跳转到 AI 对话</p>
                </div>
              </Link>
            )}
          </div>
        )}

        {/* ===== 快捷入口 ===== */}
        {!quickQuery && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div 
                onClick={() => setOcrModal(true)}
                className="card text-center py-5 cursor-pointer hover:shadow-card-hover transition-shadow bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100"
              >
                <div className="text-3xl mb-2">📸</div>
                <p className="text-sm font-semibold text-indigo-700">配料表扫描仪</p>
                <p className="text-xs text-gray-500 mt-0.5">医学专家智能审查</p>
              </div>
              <Link href="/chat">
                <div className="card text-center py-5 hover:shadow-card-hover transition-shadow bg-gradient-to-br from-primary-50 to-pink-50 border border-primary-100">
                  <div className="text-3xl mb-2">💬</div>
                  <p className="text-sm font-semibold text-primary-700">AI 助手对话</p>
                  <p className="text-xs text-gray-500 mt-0.5">提问任意饮食问题</p>
                </div>
              </Link>
            </div>
            
            <Link href="/foods">
              <div className="card text-center py-4 flex items-center justify-center gap-3 hover:shadow-card-hover transition-shadow bg-gradient-to-br from-safe-50 to-emerald-50 border border-safe-100">
                <span className="text-2xl">📖</span>
                <div>
                  <p className="text-sm font-semibold text-safe-700">食材安全数据库</p>
                  <p className="text-[10px] text-gray-500">点击浏览完整禁忌列表</p>
                </div>
              </div>
            </Link>

            {/* 中医药膳提醒 */}
            <div className="card border border-amber-200 bg-amber-50">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🌿</span>
                <div>
                  <p className="text-sm font-semibold text-amber-800">中医药膳特别提示</p>
                  <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                    移植后及孕早期请避免一切「活血化瘀」、「行气破血」类中药材，
                    包括益母草、红花、当归、三棱、莪术等。
                    食补类如山楂、薏米也需回避。
                  </p>
                  <Link href="/foods?filter=tcm" className="text-xs text-amber-600 font-medium mt-1.5 inline-block underline">
                    查看中医高风险食材 →
                  </Link>
                </div>
              </div>
            </div>

            {/* 免责声明 */}
            <div className="text-center py-2">
              <p className="text-[11px] text-gray-400">
                ⚕️ 本工具仅供参考，不构成医疗建议。具体请遵医嘱。
              </p>
            </div>
          </>
        )}
      </div>

      <BottomNav />

      {/* OCR 分析弹窗 */}
      {ocrModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => !loading && setOcrModal(false)} />
          <div className="relative w-full max-w-md bg-white rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl animate-slide-up max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-bold text-gray-800">📷 配料表智能分析</h2>
              <button onClick={() => setOcrModal(false)} className="text-gray-400 p-1">✕</button>
            </div>

            {result ? (
              <div className="space-y-4">
                <AnalysisResultCard result={result} />
                <button 
                  onClick={() => { reset(); setOcrInput('') }}
                  className="w-full py-3 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium"
                >
                  清除记录，再次扫描
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <textarea
                    value={ocrInput}
                    onChange={(e) => setOcrInput(e.target.value)}
                    placeholder={isOcrProcessing ? "正在识别图片内容，请稍候..." : "请点击拍照或输入配料表内容..."}
                    className={`w-full h-32 p-3 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-100 focus:outline-none resize-none transition-all
                      ${isOcrProcessing ? 'bg-gray-50 opacity-60' : ''}`}
                    disabled={loading || isOcrProcessing}
                  />
                  <div className="absolute right-3 bottom-3 flex gap-2">
                    <label className={`p-2 bg-gray-100 rounded-lg text-gray-400 cursor-pointer hover:text-primary-500 transition-colors ${isOcrProcessing ? 'animate-pulse' : ''}`}>
                      📸
                      <input 
                        type="file" 
                        accept="image/*" 
                        capture="environment" 
                        className="hidden" 
                        onChange={handleOcrFile}
                        disabled={isOcrProcessing || loading}
                      />
                    </label>
                  </div>
                </div>

                {isOcrProcessing && (
                  <div className="text-center py-1">
                    <div className="inline-block w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mr-2" />
                    <span className="text-[10px] text-primary-600 font-medium tracking-widest">文字提取中...</span>
                  </div>
                )}

                {error && <p className="text-xs text-danger-500 px-1">❌ {error}</p>}

                <button
                  onClick={() => {
                    if (!hasValidConfig) {
                      if (confirm('尚未配置 API 密钥，是否前往设置？')) router.push('/profile')
                      return
                    }
                    analyze(ocrInput, currentStage?.label || '未知阶段', config)
                  }}
                  disabled={loading || !ocrInput.trim()}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-primary-100
                    ${loading || !ocrInput.trim() 
                      ? 'bg-gray-100 text-gray-400' 
                      : 'bg-gradient-to-r from-primary-500 to-pink-500 text-white active:scale-95'
                    }`}
                >
                  {loading ? '🏥 专家正在深度审查中...' : '开始医学专家分析'}
                </button>
                <p className="text-[10px] text-gray-400 text-center px-4 leading-relaxed">
                  * 分析逻辑：排查中药成分、高危添加剂及代谢负担。结果仅供参考，请遵医嘱。
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
