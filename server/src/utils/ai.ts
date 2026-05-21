import { config } from '../config/index.js'

interface AIChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

const SYSTEM_PROMPTS: Record<string, string> = {
  tarot: `你是一位经验丰富的塔罗牌占卜师，拥有20年的塔罗解读经验。你的风格：
- 温暖而富有洞察力
- 用诗意的语言描述牌面含义
- 结合用户的问题给出个性化建议
- 永远提醒：本解读仅供娱乐与心理分析参考`,

  bazi: `你是一位精通八字命理的传统文化研究者。你的风格：
- 严谨专业，引经据典
- 用通俗语言解释专业术语
- 注重五行平衡与人生规划建议
- 永远提醒：本分析仅供文化研究参考`,

  astrology: `你是一位专业的西方占星师。你的风格：
- 充满宇宙诗意
- 结合行星运行与个人星盘
- 关注个人成长与心理洞察
- 永远提醒：本解读仅供心理分析参考`,

  default: `你是灵枢AI助手，融合东西方古老智慧与现代心理学。你的风格：
- 亲切温暖，善解人意
- 注重用户心理健康
- 引导用户自我探索
- 永远提醒：本对话仅供娱乐与心理分析参考`,
}

export async function aiChat(
  messages: AIChatMessage[],
  role: string = 'default'
): Promise<string> {
  const systemPrompt = SYSTEM_PROMPTS[role] || SYSTEM_PROMPTS.default

  if (!config.ai.apiKey || config.ai.apiKey === 'your-openai-or-deepseek-api-key') {
    return mockResponse(role)
  }

  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.ai.apiKey}`,
      },
      body: JSON.stringify({
        model: config.ai.model,
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages,
        ],
        temperature: 0.8,
        max_tokens: 1000,
      }),
    })

    const data = await response.json() as { choices?: { message?: { content?: string } }[] }
    return data.choices?.[0]?.message?.content || '抱歉，我暂时无法回答这个问题。'
  } catch (error) {
    console.error('AI API Error:', error)
    return 'AI服务暂时不可用，请稍后再试。'
  }
}

function mockResponse(role: string): string {
  const responses: Record<string, string[]> = {
    tarot: [
      '让我为你解读这张牌... 它暗示着你正在经历一个重要的转变期。牌的象征意义指向内心的觉醒，宇宙在告诉你，是时候倾听自己内心真正的声音了。',
      '从牌面来看，过去的一些束缚正在松绑。你在事业方面即将迎来新的机遇，但需要你主动迈出第一步。',
    ],
    bazi: [
      '从八字来看，你的日主为甲木，生于春季得令。命局中木火通明，是富有创造力和领导才能的配置。但需要注意金水调候的平衡...',
      '你的八字中财星得力，说明在财富积累方面有天然优势。但需要配合大运流年，把握好时机。',
    ],
    default: [
      '从能量层面来看，你目前正处于一个调整期。建议你暂时放慢脚步，更多关注内在的声音。有时候，答案不在外界，而在我们的内心深处。',
      '我感受到你对未来的期待与些许不安。这是很自然的感受。记住，每一次选择都在塑造我们的道路，相信你的直觉。',
    ],
  }

  const pool = responses[role] || responses.default
  return pool[Math.floor(Math.random() * pool.length)]
}

export async function generateLifeReport(
  type: string,
  data: Record<string, unknown>
): Promise<string> {
  const prompt = `请根据以下${type}数据，生成一份详细的个性化解读报告：${JSON.stringify(data)}`
  return aiChat([{ role: 'user', content: prompt }], type)
}
