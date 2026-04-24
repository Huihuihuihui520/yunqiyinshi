'use client'

import { RiskLevel } from '@/types'

interface RiskBadgeProps {
  level: RiskLevel
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

const RISK_CONFIG: Record<RiskLevel, { emoji: string; label: string; className: string }> = {
  RED: {
    emoji: '🔴',
    label: '禁忌',
    className: 'badge-red',
  },
  YELLOW: {
    emoji: '🟡',
    label: '谨慎',
    className: 'badge-yellow',
  },
  GREEN: {
    emoji: '🟢',
    label: '安全',
    className: 'badge-green',
  },
}

const SIZE_MAP = {
  sm: 'text-[10px] px-2 py-0.5',
  md: 'text-xs px-2.5 py-0.5',
  lg: 'text-sm px-3 py-1',
}

export default function RiskBadge({
  level,
  size = 'md',
  showLabel = true,
}: RiskBadgeProps) {
  const config = RISK_CONFIG[level]
  if (!config) return null

  return (
    <span className={`${config.className} ${SIZE_MAP[size]} inline-flex items-center gap-1`}>
      <span>{config.emoji}</span>
      {showLabel && <span>{config.label}</span>}
    </span>
  )
}
