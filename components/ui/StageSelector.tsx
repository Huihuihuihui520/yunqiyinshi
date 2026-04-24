'use client'

import { Stage } from '@/types'
import { STAGES } from '@/lib/stages'

interface StageSelectorProps {
  selectedId: string
  onChange: (id: string) => void
}

export default function StageSelector({ selectedId, onChange }: StageSelectorProps) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-gray-500 font-medium px-1">选择您当前所处阶段</p>
      <div className="flex flex-wrap gap-2">
        {STAGES.map((stage: Stage) => (
          <button
            key={stage.id}
            onClick={() => onChange(stage.id)}
            className={`stage-chip ${selectedId === stage.id ? 'selected' : ''}`}
          >
            <span>{stage.emoji}</span>
            <span>{stage.label}</span>
          </button>
        ))}
      </div>
      {/* 当前阶段提示 */}
      {(() => {
        const current = STAGES.find((s) => s.id === selectedId)
        if (!current) return null
        return (
          <div className="mt-2 p-3 rounded-xl bg-primary-50 border border-primary-100 animate-fade-in">
            <p className="text-xs font-semibold text-primary-700 mb-1">
              {current.emoji} {current.label} · {current.sublabel}
            </p>
            {current.restrictions.length > 0 && (
              <ul className="space-y-0.5">
                {current.restrictions.map((r, i) => (
                  <li key={i} className="text-xs text-primary-600 flex items-start gap-1">
                    <span className="mt-0.5 opacity-60">•</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      })()}
    </div>
  )
}
