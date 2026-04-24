import { useState, useEffect } from 'react'

export interface ApiConfig {
  provider: 'deepseek' | 'qwen' | 'custom'
  baseURL: string
  model: string
  apiKey: string
}

export const API_PRESETS = {
  deepseek: {
    label: 'DeepSeek 官方',
    baseURL: 'https://api.deepseek.com',
    model: 'deepseek-chat',
  },
  qwen: {
    label: '阿里千问 (百炼)',
    baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    model: 'qwen-turbo',
  },
  custom: {
    label: '自定义后端',
    baseURL: '',
    model: '',
  },
}

const DEFAULT_CONFIG: ApiConfig = {
  provider: 'deepseek',
  baseURL: API_PRESETS.deepseek.baseURL,
  model: API_PRESETS.deepseek.model,
  apiKey: '',
}

export function useApiConfig() {
  const [config, setConfig] = useState<ApiConfig>(DEFAULT_CONFIG)
  const [isLoaded, setIsLoaded] = useState(false)

  // 挂载时从 localStorage 读取
  useEffect(() => {
    try {
      const stored = localStorage.getItem('yunqi-api-config')
      if (stored) {
        setConfig({ ...DEFAULT_CONFIG, ...JSON.parse(stored) })
      }
    } catch {
      // 忽略解析错误
    }
    setIsLoaded(true)
  }, [])

  // 保存配置
  const saveConfig = (newConfig: Partial<ApiConfig>) => {
    const updated = { ...config, ...newConfig }
    setConfig(updated)
    try {
      localStorage.setItem('yunqi-api-config', JSON.stringify(updated))
    } catch {
      // 忽略写入错误
    }
  }

  // 是否已填 Key（用于发起请求前拦截校验）
  const hasValidConfig = !!config.apiKey.trim()

  return { config, saveConfig, isLoaded, hasValidConfig }
}
