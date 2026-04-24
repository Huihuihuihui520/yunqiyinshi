'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import BottomNav from '@/components/layout/BottomNav'
import FoodCard from '@/components/ui/FoodCard'
import { useStage } from '@/hooks/useStage'
import { FOOD_DATABASE, searchFoods, getTCMRiskFoods, getFoodsByRisk } from '@/lib/foodDatabase'
import { FoodRisk, RiskLevel } from '@/types'

type FilterMode = 'all' | 'red' | 'yellow' | 'green' | 'tcm'

const FILTER_OPTIONS: { id: FilterMode; label: string; emoji: string }[] = [
  { id: 'all', label: '全部', emoji: '📋' },
  { id: 'red', label: '禁忌', emoji: '🔴' },
  { id: 'yellow', label: '谨慎', emoji: '🟡' },
  { id: 'green', label: '安全', emoji: '🟢' },
  { id: 'tcm', label: '中医高危', emoji: '🌿' },
]

function FoodsContent() {
  const searchParams = useSearchParams()
  const { stageId } = useStage()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<FilterMode>((searchParams.get('filter') as FilterMode) ?? 'all')

  const getDisplayFoods = (): FoodRisk[] => {
    let base: FoodRisk[] = FOOD_DATABASE
    if (filter === 'tcm') base = getTCMRiskFoods()
    else if (filter !== 'all') base = getFoodsByRisk(filter.toUpperCase() as RiskLevel)

    if (query.trim()) {
      const q = query.toLowerCase()
      base = base.filter((f) =>
        [f.name, ...(f.aliases ?? [])].some((n) => n.toLowerCase().includes(q))
      )
    }
    return base
  }

  const foods = getDisplayFoods()

  return (
    <div className="pb-24">
      {/* 顶部 */}
      <div className="sticky top-0 z-10 glass border-b border-white/60 px-4 pt-4 pb-3 space-y-3">
        <h1 className="text-base font-bold text-gray-800">🔍 食材安全库</h1>

        {/* 搜索框 */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索食材名称…"
          className="input-field"
        />

        {/* 筛选标签 */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setFilter(opt.id)}
              className={`stage-chip shrink-0 ${filter === opt.id ? 'selected' : ''}`}
            >
              {opt.emoji} {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 食材列表 */}
      <div className="px-4 mt-3 space-y-2">
        {foods.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <div className="text-4xl mb-3">🥗</div>
            <p className="text-sm">暂无匹配的食材数据</p>
          </div>
        ) : (
          foods.map((food) => (
            <FoodCard key={food.id} food={food} currentStageId={stageId} />
          ))
        )}
        <p className="text-center text-[11px] text-gray-400 py-4">
          共 {foods.length} 条 · 更多食材可通过 AI 助手查询
        </p>
      </div>

      <BottomNav />
    </div>
  )
}

export default function FoodsPage() {
  return (
    <Suspense>
      <FoodsContent />
    </Suspense>
  )
}
