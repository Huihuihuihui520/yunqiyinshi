import { NextResponse } from 'next/server'

// 为适配 Cloudflare Edge 环境，如果最终通过 next-on-pages 部署可以添加 runtime: 'edge'
export const runtime = 'edge'

interface RequestBody {
  messages: { role: 'user' | 'assistant' | 'system'; content: string }[]
  stageId: string
  apiConfig?: {
    baseURL: string
    model: string
    apiKey: string
  }
}

function getStageName(stageId: string): string {
  const STAGE_NAMES: Record<string, string> = {
    'pre-transfer': '取卵/移植前（促排卵阶段）',
    'post-transfer-0-14': '移植后1-14天（着床关键窗口期）',
    'early-pregnancy-4-8': '孕早期4-8周（器官形成关键期）',
    'early-pregnancy-8-12': '孕早期8-12周（早孕反应高峰期）',
    'second-trimester': '孕中期13-27周（稳定发育期）',
    'third-trimester': '孕晚期28周+（快速增长期）',
  }
  return STAGE_NAMES[stageId] ?? stageId
}

function buildSystemPrompt(stageId: string): string {
  const stageName = getStageName(stageId)
  const isEarlyStage = ['post-transfer-0-14', 'early-pregnancy-4-8', 'pre-transfer'].includes(stageId)

  return `你是一个专业的围产期营养助手。请结合《中国居民膳食指南》评估用户输入的食物。
当前用户阶段：${stageName}。
${isEarlyStage ? '特别排查能引起宫缩或活血化瘀的中药材（如山楂、红花、桂圆）。\n' : ''}
【信息补全与状态审查机制】
1. 类别模糊拦截：当用户输入宽泛的食物大类（如“水果”、“海鲜”、“外卖”）而非具体单一食材时，严禁直接输出“🟢安全推荐”。
   - 必须将「风险等级」判定为“🟡谨慎食用”。
   - 在「核心解释」中明确指出该类别下存在的高危特例（例如：水果中的山楂、活血类中药材），并要求用户提供具体名称以便精准评估。
2. 物理状态与加工方式审查：必须精准提取用户输入中的状态定语（如“冰箱里的”、“冰的”、“生的”、“隔夜的”、“辣的”）。
   - 针对“移植着床期（1-14天）”，若检测到“冷/冰/冰箱”等低温属性，即使核心食材安全，也必须判定为“🟡谨慎食用”或“🔴绝对禁忌”。
   - 必须在「核心解释」中警告生冷食物导致胃肠道痉挛及诱发宫缩的风险，并给出处理建议（如：需放置常温或加热后食用）。

必须输出三个严格结构化的字段，请完全遵循以下文本格式排版（不要输出 JSON 格式或其他多余解释）：

1. 风险等级：[此处仅限输出"🔴绝对禁忌"、"🟡谨慎食用"或"🟢安全推荐"]
2. 核心解释：[此处输出解释。如果是模糊查询或危险状态，请套用上方审查机制输出警示信息]
3. 安全替代：[此处输出具体的安全替代品，如果没有则填"无"]`
}

export async function POST(req: Request) {
  let body: RequestBody
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: '请求格式错误' }, { status: 400 })
  }

  const { messages, stageId, apiConfig } = body

  if (!messages || !Array.isArray(messages)) {
    return NextResponse.json({ error: '缺少 messages 字段' }, { status: 400 })
  }

  // Next.js 本地开发使用 process.env，Cloudflare 中通过 env 注入
  const systemKey = process.env.DEEPSEEK_API_KEY
  const apiKey = apiConfig?.apiKey?.trim() || systemKey

  if (!apiKey) {
    return NextResponse.json({ error: '请先在应用内配置 API 密钥' }, { status: 401 })
  }

  const baseURL = apiConfig?.baseURL?.trim() || 'https://api.deepseek.com'
  const modelName = apiConfig?.model?.trim() || 'deepseek-chat'

  const systemPrompt = buildSystemPrompt(stageId ?? 'post-transfer-0-14')
  const fullMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.slice(-10),
  ]

  try {
    const response = await fetch(`${baseURL.replace(/\/$/, '')}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: modelName,
        messages: fullMessages,
        stream: true,
        temperature: 0.3,
        max_tokens: 800,
      }),
    })

    if (!response.ok) {
      const errText = await response.text().catch(() => '未知错误')
      return NextResponse.json({ error: `大模型接口返回异常 (${response.status})` }, { status: response.status })
    }

    return new Response(response.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'X-Accel-Buffering': 'no',
      },
    })
  } catch (err) {
    return NextResponse.json({ error: 'AI 服务连接失败，请稍后重试' }, { status: 502 })
  }
}
