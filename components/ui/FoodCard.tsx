'use client'

import { FoodRisk } from '@/types'
import RiskBadge from './RiskBadge'

interface FoodCardProps {
  food: FoodRisk
  currentStageId?: string
  onClick?: () => void
}

const CATEGORY_LABELS: Record<string, string> = {
  seafood: '🦐 海鲜',
  meat: '🥩 肉类',
  vegetable: '🥦 蔬菜',
  fruit: '🍎 水果',
  grain: '🌾 谷豆',
  dairy: '🥚 奶蛋',
  herb: '🌿 草药',
  beverage: '☕ 饮品',
  condiment: '🧂 调味',
  snack: '🥜 零食',
}

export default function FoodCard({ food, currentStageId, onClick }: FoodCardProps) {
  // 计算当前阶段的实际风险等级
  const effectiveRisk =
    currentStageId && food.stageOverrides?.[currentStageId]
      ? food.stageOverrides[currentStageId]!
      : food.riskLevel

  const hasStageOverride =
    currentStageId &&
    food.stageOverrides?.[currentStageId] &&
    food.stageOverrides[currentStageId] !== food.riskLevel

  return (
    <div
      className={`card cursor-pointer animate-fade-in ${onClick ? 'active:scale-[0.98]' : ''}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {/* 顶部：名称 + 风险标签 */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <h3 className="font-semibold text-gray-800 text-sm">{food.name}</h3>
          {food.aliases && food.aliases.length > 0 && (
            <p className="text-xs text-gray-400 mt-0.5">
              别名：{food.aliases.slice(0, 3).join('、')}
            </p>
          )}
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          <RiskBadge level={effectiveRisk} />
          {hasStageOverride && (
            <span className="text-[10px] text-orange-500 font-medium">⬆️ 本阶段升级</span>
          )}
        </div>
      </div>

      {/* 类别 + 中医标注 */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[11px] text-gray-400">{CATEGORY_LABELS[food.category]}</span>
        {food.isTCMRisk && (
          <span className="text-[11px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-full border border-amber-200">
            🌿 中医高风险
          </span>
        )}
        {food.tcmProperty && (
          <span className="text-[11px] text-gray-500">属性：{food.tcmProperty}</span>
        )}
      </div>

      {/* 风险原因（截断） */}
      <p className="text-xs text-gray-600 line-clamp-2">{food.reason}</p>

      {/* 替代品 */}
      {food.alternatives && food.alternatives.length > 0 && (
        <div className="mt-2 flex items-start gap-1">
          <span className="text-[11px] text-safe-600 font-medium shrink-0">✓ 替代：</span>
          <span className="text-[11px] text-gray-500 line-clamp-1">
            {food.alternatives.join(' / ')}
          </span>
        </div>
      )}
    </div>
  )
}
