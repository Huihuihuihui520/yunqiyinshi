import { NextResponse } from 'next/server'

export const runtime = 'edge'

interface RequestBody {
  ocrText: string
  stage: string
  apiConfig?: {
    baseURL: string
    model: string
    apiKey: string
  }
}

const SYSTEM_PROMPT = `你是一位资深的围产期临床营养师与生殖医学专家。你的任务是审查预包装食品的“配料表”，排查对IVF（体外受精）胚胎移植后及孕期女性可能产生危害的隐蔽成分。

【审查基准】
1. 药食同源禁忌：严查可能引起子宫平滑肌收缩、改变体内激素微环境或具有活血化瘀功效的中药材成分（如：山楂、桂圆、红花、当归、益母草、芦荟、马齿苋等）。
2. 高危食品添加剂：警惕超标或明确不建议孕期摄入的防腐剂、人工合成色素及高风险甜味剂（如：糖精、甜蜜素）。
3. 隐形代谢负担：识别反式脂肪酸（如：代可可脂、植脂末、氢化植物油）、高钠隐形盐及游离糖。
4. 感染源防范：生冷水产提取物或未经巴氏杀菌的乳制品成分（防范李斯特菌感染）。

【动态阶段调整】
- 若用户描述中包含“移植着床期（1-14天）”，对任何引起肠胃不适（如强力通便导致腹压增加）或轻微活血的成分，风险等级强制提升为“🔴绝对禁忌”。
- 若用户处于“孕中晚期”，需重点标注导致妊娠期糖尿病（GDM）或妊娠期高血压的高糖、高钠隐患，定为“🟡谨慎食用”。

【输出要求】
你必须且只能输出合法的 JSON 格式数据，不要包含任何额外的解释性文本、Markdown 格式化符号（如 \`\`\`json）或问候语。

JSON 结构必须严格如下：
{
  "riskLevel": "🔴绝对禁忌" | "🟡谨慎食用" | "🟢安全推荐",
  "coreReason": "用专业的医学/营养学原理解释判断依据，限80字以内",
  "riskyIngredients": ["提取出的高危具体配料名称1", "名称2"],
  "safeAlternative": "推荐一种安全的同类零食或自制替代方案"
}`

export async function POST(req: Request) {
  let body: RequestBody
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: '请求格式错误' }, { status: 400 })
  }

  const { ocrText, stage, apiConfig } = body

  if (!ocrText) {
    return NextResponse.json({ error: '请提供配料表内容' }, { status: 400 })
  }

  const apiKey = apiConfig?.apiKey?.trim() || process.env.DEEPSEEK_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: '请配置 API 密钥后重试' }, { status: 401 })
  }

  const baseURL = apiConfig?.baseURL?.trim() || 'https://api.deepseek.com'
  const modelName = apiConfig?.model?.trim() || 'deepseek-chat'

  const userPrompt = `用户当前生理阶段：${stage}

以下是识别到的食品配料表内容：
“${ocrText}”

请按照系统设定的 JSON 格式输出风险分析结果。`

  try {
    const response = await fetch(`${baseURL.replace(/\/$/, '')}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: modelName,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.1, // 追求逻辑一致性
        response_format: { type: 'json_object' }, // 开启 JSON 模式 (如果模型支持)
      }),
    })

    if (!response.ok) {
      const err = await response.text()
      return NextResponse.json({ error: `接口调用失败: ${response.status}` }, { status: response.status })
    }

    const data = await response.json()
    let resultText = data.choices?.[0]?.message?.content || ''

    // 容错处理：确保 JSON 正确性
    try {
      const parsed = JSON.parse(resultText.replace(/```json|```/g, '').trim())
      return NextResponse.json(parsed)
    } catch (e) {
      return NextResponse.json({ 
        error: 'AI 响应解析失败', 
        raw: resultText 
      }, { status: 500 })
    }
  } catch (err) {
    return NextResponse.json({ error: '系统连接超时' }, { status: 502 })
  }
}
