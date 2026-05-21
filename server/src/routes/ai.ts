import { Router } from 'express'
import { aiChat, generateLifeReport } from '../utils/ai.js'
import { strictRateLimiter } from '../middleware/rateLimiter.js'

const router = Router()

// POST /api/ai/chat
router.post('/chat', strictRateLimiter, async (req, res) => {
  const { message, role } = req.body

  if (!message) {
    return res.status(400).json({ error: '请输入消息' })
  }

  try {
    const reply = await aiChat(
      [{ role: 'user', content: message }],
      role || 'default'
    )
    res.json({ reply, role: role || 'default' })
  } catch (error) {
    res.status(500).json({ error: 'AI服务暂时不可用' })
  }
})

// POST /api/ai/report
router.post('/report', strictRateLimiter, async (req, res) => {
  const { type, data } = req.body

  if (!type || !data) {
    return res.status(400).json({ error: '请提供报告类型和数据' })
  }

  try {
    const report = await generateLifeReport(type, data)
    res.json({ type, report, generatedAt: new Date().toISOString() })
  } catch (error) {
    res.status(500).json({ error: 'AI报告生成失败' })
  }
})

export default router
