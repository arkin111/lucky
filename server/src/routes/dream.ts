import { Router } from 'express'

const router = Router()

const dreamDB: Record<string, string> = {
  '水': '水象征情感与潜意识。梦到水代表内心情绪波动，清澈的水表示心境平和，浑浊的水暗示困扰。',
  '飞': '飞翔代表对自由的渴望，或想要逃避现实压力。高飞表示自信满满，低飞则暗示缺乏安全感。',
  '蛇': '蛇象征转变与智慧，也可能代表隐藏的威胁。梦中蛇的行为反映了你对某种情况的直觉。',
  '死亡': '梦见死亡通常不代表真正的死亡，而是象征结束与新生。',
  '考试': '梦见考试反映现实中的压力和焦虑。',
  '坠落': '坠落梦通常与失控感和不安全感有关。',
  '追逐': '被追逐的梦暗示你在逃避某个问题或情绪。',
  '牙齿': '梦见掉牙通常与外貌焦虑或沟通障碍有关。',
  '火': '火象征激情、愤怒或转变的力量。梦见大火可能代表内心压抑的情绪即将爆发。',
  '猫': '猫在梦中象征直觉、独立性和神秘感。黑猫可能代表对未知的恐惧。',
  '狗': '狗代表忠诚、友谊和保护。梦见友好的狗预示可靠的伙伴关系。',
  '鱼': '鱼象征潜意识中的灵感和财富。梦见活鱼通常代表好运和丰收。',
}

// POST /api/dream/interpret
router.post('/interpret', (req, res) => {
  const { keyword } = req.body

  if (!keyword) {
    return res.status(400).json({ error: '请输入梦境关键词' })
  }

  const match = Object.entries(dreamDB).find(([k]) => keyword.includes(k))

  res.json({
    keyword,
    interpretation: match
      ? match[1]
      : `关于"${keyword}"的梦境没有直接匹配的传统解梦词条。从心理分析角度看，这类梦境可能反映了近期潜意识中的某些情绪波动。`,
    source: match ? 'traditional' : 'ai-generated',
  })
})

// GET /api/dream/keywords
router.get('/keywords', (_req, res) => {
  res.json({ keywords: Object.keys(dreamDB) })
})

export default router
