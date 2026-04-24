import { Stage } from '@/types'

export const STAGES: Stage[] = [
  {
    id: 'pre-transfer',
    label: '取卵 / 移植前',
    sublabel: '促排卵阶段',
    emoji: '🌱',
    restrictions: [
      '避免大量生冷食物',
      '避免辛辣刺激',
      '注意补充叶酸',
    ],
  },
  {
    id: 'post-transfer-0-14',
    label: '移植后 1–14 天',
    sublabel: '着床关键窗口期',
    emoji: '🤍',
    restrictions: [
      '严禁活血化瘀类食物',
      '严禁生冷寒凉食物',
      '避免腹部受压、剧烈运动',
      '禁止饮酒、咖啡因限量',
    ],
  },
  {
    id: 'early-pregnancy-4-8',
    label: '孕早期 4–8 周',
    sublabel: '器官形成关键期',
    weekRange: [4, 8],
    emoji: '🌸',
    restrictions: [
      '避免高汞鱼类（金枪鱼、旗鱼等）',
      '避免生食（生鱼片、未熟肉蛋）',
      '避免弓形虫高风险食物',
      '叶酸持续补充',
    ],
  },
  {
    id: 'early-pregnancy-8-12',
    label: '孕早期 8–12 周',
    sublabel: '早孕反应高峰期',
    weekRange: [8, 12],
    emoji: '🌸',
    restrictions: [
      '少量多餐，避免刺激性食物',
      '注意补充 B6 缓解孕吐',
      '避免高汞鱼类',
    ],
  },
  {
    id: 'second-trimester',
    label: '孕中期 13–27 周',
    sublabel: '稳定发育期',
    weekRange: [13, 27],
    emoji: '🌷',
    restrictions: [
      '注意控制糖分摄入（妊娠糖尿病风险）',
      '补充铁、钙、DHA',
      '避免高汞鱼类',
    ],
  },
  {
    id: 'third-trimester',
    label: '孕晚期 28 周+',
    sublabel: '快速增长期',
    weekRange: [28, 42],
    emoji: '🤰',
    restrictions: [
      '控制钠盐摄入（预防水肿）',
      '避免过度进补（控制体重）',
      '注意 DHA 补充',
      '避免高汞鱼类',
    ],
  },
]

export function getStageById(id: string): Stage | undefined {
  return STAGES.find((s) => s.id === id)
}

export const DEFAULT_STAGE_ID = 'post-transfer-0-14'
