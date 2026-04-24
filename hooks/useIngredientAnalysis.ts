'use client'

import { useState } from 'react'
import { ApiConfig } from './useApiConfig'

export interface AnalysisResult {
  riskLevel: '🔴绝对禁忌' | '🟡谨慎食用' | '🟢安全推荐'
  coreReason: string
  riskyIngredients: string[]
  safeAlternative: string
}

export function useIngredientAnalysis() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const analyze = async (ocrText: string, stage: string, apiConfig: ApiConfig) => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch('/api/analyze-ingredient', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ocrText, stage, apiConfig }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || '分析失败')
      }

      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : '由于网络原因，分析失败')
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setResult(null)
    setError(null)
    setLoading(false)
  }

  return { analyze, loading, result, error, reset }
}
