// ===== 风险等级 =====
export type RiskLevel = 'RED' | 'YELLOW' | 'GREEN'

// ===== 生理阶段 =====
export interface Stage {
  id: string
  label: string
  sublabel: string
  weekRange?: [number, number] // 孕周范围
  restrictions: string[]       // 特别注意事项
  emoji: string
}

// ===== 食材风险数据 =====
export interface FoodRisk {
  id: string
  name: string
  aliases?: string[]         // 别名（如方言名）
  riskLevel: RiskLevel
  reason: string             // 风险原因
  tcmProperty?: string       // 中医属性（寒/凉/平/温/热）
  tcmAction?: string         // 中医功效（如：活血化瘀）
  isTCMRisk?: boolean        // 是否属于中医药膳高风险
  alternatives?: string[]    // 安全替代品
  nutritionNote?: string     // 营养说明
  stageOverrides?: Partial<Record<string, RiskLevel>> // 特定阶段风险覆盖
  category: FoodCategory
  tags?: string[]
}

export type FoodCategory =
  | 'seafood'      // 海鲜
  | 'meat'         // 肉类
  | 'vegetable'    // 蔬菜
  | 'fruit'        // 水果
  | 'grain'        // 谷物豆类
  | 'dairy'        // 奶蛋类
  | 'herb'         // 草药药膳
  | 'beverage'     // 饮品
  | 'condiment'    // 调味料
  | 'snack'        // 零食

// ===== 对话消息 =====
export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
  riskInfo?: ParsedRiskInfo   // AI 解析出的风险信息（可选）
}

// ===== AI 解析的风险信息 =====
export interface ParsedRiskInfo {
  foodName: string
  riskLevel: RiskLevel
  reason: string
  alternatives?: string[]
  tcmNote?: string
}

// ===== 用户状态 =====
export interface UserProfile {
  stageId: string
  customWeek?: number         // 自定义孕周（孕中/晚期用户填写）
  createdAt: number
}

// ===== API 请求/响应 =====
export interface ChatRequest {
  messages: { role: 'user' | 'assistant'; content: string }[]
  stageId: string
}

export interface ChatStreamChunk {
  type: 'delta' | 'done' | 'error'
  content?: string
  error?: string
}
