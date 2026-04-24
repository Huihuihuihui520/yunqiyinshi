'use client'

import { AnalysisResult } from '@/hooks/useIngredientAnalysis'
import RiskBadge from './RiskBadge'

interface Props {
  result: AnalysisResult
}

export default function AnalysisResultCard({ result }: Props) {
  const isOpaque = (result.riskyIngredients || []).some(i => i.includes('香辛料') || i.includes('香精'))

  const getMappedLevel = (levelStr: string) => {
    if (levelStr.includes('禁忌')) return 'RED'
    if (levelStr.includes('谨慎')) return 'YELLOW'
    return 'GREEN'
  }

  return (
    <div className="card border-primary-100 bg-white animate-scale-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
          🔍 配料表安全审查结果
        </h3>
        <RiskBadge level={getMappedLevel(result.riskLevel)} />
      </div>

      {isOpaque && (
        <div className="mb-3 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg flex items-center gap-2">
          <span className="grayscale">🌚</span>
          <span className="text-[11px] text-gray-400 font-medium tracking-tight">
            包含成分不透明提示：部分成分表述模糊
          </span>
        </div>
      )}

      <div className="space-y-4">
        {/* 原因 */}
        <div className="bg-gray-50/50 p-3 rounded-xl">
          <p className="text-[11px] text-gray-400 mb-1 font-medium">📋 编辑点评 / 分析依据</p>
          <p className="text-sm text-gray-700 leading-relaxed font-medium">
            {result.coreReason}
          </p>
        </div>

        {/* 风险成分标签 */}
        {result.riskyIngredients.length > 0 && (
          <div>
            <p className="text-[11px] text-gray-400 mb-2 font-medium">⚠️ 需关注的具体成分</p>
            <div className="flex flex-wrap gap-1.5">
              {result.riskyIngredients.map((item, idx) => (
                <span 
                  key={idx} 
                  className="px-2 py-1 bg-danger-50 text-danger-600 border border-danger-100 rounded text-[11px] font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 替代方案 */}
        <div className="border-t border-dashed border-gray-100 pt-3 flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-safe-50 flex items-center justify-center shrink-0">
            <span className="text-sm">💡</span>
          </div>
          <div>
            <p className="text-[11px] text-safe-600 font-bold">安全替代方案</p>
            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
              {result.safeAlternative}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
