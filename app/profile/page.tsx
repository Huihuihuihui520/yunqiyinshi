'use client'

import BottomNav from '@/components/layout/BottomNav'
import StageSelector from '@/components/ui/StageSelector'
import { useStage } from '@/hooks/useStage'
import { getStageById } from '@/lib/stages'
import { useApiConfig, API_PRESETS, ApiConfig } from '@/hooks/useApiConfig'
import { useState, useEffect } from 'react'

export default function ProfilePage() {
  const { stageId, setStageId } = useStage()
  const currentStage = getStageById(stageId)
  
  const { config, saveConfig, isLoaded } = useApiConfig()
  const [localConfig, setLocalConfig] = useState<ApiConfig>({ ...config })
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    if (isLoaded) setLocalConfig(config)
  }, [isLoaded, config])

  const handleProviderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const provider = e.target.value as ApiConfig['provider']
    if (provider === 'custom') {
      setLocalConfig({ ...localConfig, provider })
    } else {
      const preset = API_PRESETS[provider]
      setLocalConfig({
        ...localConfig,
        provider,
        baseURL: preset.baseURL,
        model: preset.model,
      })
    }
    setIsSaved(false)
  }

  const handleSave = () => {
    saveConfig(localConfig)
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 2000)
  }

  return (
    <div className="pb-24">
      {/* 顶部 */}
      <div className="bg-gradient-to-br from-primary-500 to-pink-400 px-5 pt-12 pb-8 text-white">
        <div className="text-4xl mb-3">{currentStage?.emoji ?? '🤰'}</div>
        <h1 className="text-lg font-bold">我的阶段设置</h1>
        <p className="text-primary-100 text-sm mt-1">
          {currentStage ? `当前：${currentStage.label}` : '请选择您的阶段'}
        </p>
      </div>

      <div className="px-4 mt-4 space-y-4">
        {/* 阶段选择 */}
        <div className="card">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">📅 选择当前阶段</h2>
          <StageSelector selectedId={stageId} onChange={setStageId} />
        </div>

        {/* API 模型配置 */}
        <div className="card border border-primary-100">
          <h2 className="text-sm font-semibold text-primary-600 mb-1 flex justify-between">
            <span>⚙️ AI 大模型设置</span>
            {isSaved && <span className="text-xs text-green-500 font-normal animate-fade-in">已保存</span>}
          </h2>
          <p className="text-xs text-gray-500 mb-3">您的密钥仅保存在本地设备，确保隐私安全</p>
          
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-medium text-gray-500 mb-1">服务提供商</label>
              <select
                value={localConfig.provider}
                onChange={handleProviderChange}
                className="w-full text-sm p-2 rounded-lg border border-gray-200 bg-gray-50 focus:ring-1 focus:ring-primary-300 outline-none"
              >
                {Object.entries(API_PRESETS).map(([key, preset]) => (
                  <option key={key} value={key}>{preset.label}</option>
                ))}
              </select>
            </div>

            {localConfig.provider === 'custom' && (
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-gray-500 mb-1">接口地址 (BaseURL)</label>
                  <input
                    type="text"
                    value={localConfig.baseURL}
                    onChange={(e) => { setLocalConfig({ ...localConfig, baseURL: e.target.value }); setIsSaved(false) }}
                    className="w-full text-sm p-2 rounded-lg border border-gray-200 focus:ring-1 focus:ring-primary-300 outline-none"
                    placeholder="https://api.example.com/v1"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-500 mb-1">模型名称 (Model)</label>
                  <input
                    type="text"
                    value={localConfig.model}
                    onChange={(e) => { setLocalConfig({ ...localConfig, model: e.target.value }); setIsSaved(false) }}
                    className="w-full text-sm p-2 rounded-lg border border-gray-200 focus:ring-1 focus:ring-primary-300 outline-none"
                    placeholder="gpt-3.5-turbo"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-medium text-gray-500 mb-1">API 密钥 (API Key)</label>
              <input
                type="password"
                value={localConfig.apiKey}
                onChange={(e) => { setLocalConfig({ ...localConfig, apiKey: e.target.value }); setIsSaved(false) }}
                className="w-full text-sm p-2 rounded-lg border border-gray-200 focus:ring-1 focus:ring-primary-300 outline-none"
                placeholder="sk-..."
              />
            </div>

            <button
              onClick={handleSave}
              className="w-full mt-2 py-2.5 rounded-xl bg-gray-800 text-white font-medium text-sm hover:bg-gray-700 active:scale-[0.98] transition-all"
            >
              保存配置
            </button>
          </div>
        </div>

        {/* 使用说明 */}
        <div className="card">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">📖 使用说明</h2>
          <div className="space-y-3 text-xs text-gray-600">
            <div className="flex gap-2">
              <span className="text-lg">🏠</span>
              <div>
                <p className="font-medium text-gray-700">首页快速查询</p>
                <p className="text-gray-500 mt-0.5">直接输入食材名称，即时获取本地数据库结果</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="text-lg">💬</span>
              <div>
                <p className="font-medium text-gray-700">AI 助手对话</p>
                <p className="text-gray-500 mt-0.5">用自然语言提问，AI 结合您的阶段给出专业建议</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="text-lg">🔍</span>
              <div>
                <p className="font-medium text-gray-700">食材安全库</p>
                <p className="text-gray-500 mt-0.5">按风险等级浏览，支持中医高危专项筛选</p>
              </div>
            </div>
          </div>
        </div>

        {/* 风险等级说明 */}
        <div className="card">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">🚦 风险等级说明</h2>
          <div className="space-y-2">
            {[
              { level: '🔴 RED 禁忌', desc: '明确禁止，整个孕期应完全回避', bg: 'bg-danger-50 border-danger-100' },
              { level: '🟡 YELLOW 谨慎', desc: '需限量或特定条件下可食用，关注剂量', bg: 'bg-caution-50 border-caution-100' },
              { level: '🟢 GREEN 安全', desc: '适合孕期, 营养丰富，可正常食用', bg: 'bg-safe-50 border-safe-100' },
            ].map((item) => (
              <div key={item.level} className={`p-3 rounded-xl border ${item.bg}`}>
                <p className="text-xs font-semibold text-gray-700">{item.level}</p>
                <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 免责声明 */}
        <div className="card bg-gray-50 border border-gray-100">
          <p className="text-[11px] text-gray-400 leading-relaxed">
            ⚕️ <strong>免责声明：</strong>本工具提供的信息仅供参考，不构成医疗建议。
            孕期饮食有个体差异，请结合主治医生的具体建议进行判断。
            如有任何疑问或不适，请及时就医。
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
