'use client'

import { useState, useEffect } from 'react'
import { DEFAULT_STAGE_ID } from '@/lib/stages'

const STORAGE_KEY = 'yunqi_stage_id'

export function useStage() {
  const [stageId, setStageIdRaw] = useState<string>(DEFAULT_STAGE_ID)

  // 初始化时从 localStorage 读取
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) setStageIdRaw(saved)
  }, [])

  const setStageId = (id: string) => {
    setStageIdRaw(id)
    localStorage.setItem(STORAGE_KEY, id)
  }

  return { stageId, setStageId }
}
