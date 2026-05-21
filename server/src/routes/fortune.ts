import { Router } from 'express'

const router = Router()

// GET /api/fortune/daily/:sign
router.get('/daily/:sign', (req, res) => {
  const { sign } = req.params
  const seed = `${sign}-${new Date().toISOString().slice(0, 10)}`
  const hash = Array.from(seed).reduce((a, b) => a + b.charCodeAt(0), 0)

  res.json({
    sign,
    date: new Date().toISOString().slice(0, 10),
    overall: (hash % 40) + 60,
    love: ((hash * 3) % 40) + 55,
    career: ((hash * 7) % 45) + 50,
    wealth: ((hash * 11) % 40) + 55,
    health: ((hash * 13) % 30) + 65,
    luckyColor: ['紫罗兰','金色','深蓝','翠绿','玫瑰红'][hash % 5],
    luckyNumber: (hash % 9) + 1,
    description: '今日能量流动良好，适合开展创造性工作和社交活动。',
  })
})

// GET /api/fortune/zodiac/:zodiac
router.get('/zodiac/:zodiac', (req, res) => {
  const { zodiac } = req.params
  const seed = `cn-${zodiac}-${new Date().toISOString().slice(0, 10)}`
  const hash = Array.from(seed).reduce((a, b) => a + b.charCodeAt(0), 0)

  res.json({
    zodiac,
    date: new Date().toISOString().slice(0, 10),
    overall: (hash % 40) + 60,
    love: ((hash * 3) % 40) + 55,
    career: ((hash * 7) % 45) + 50,
    wealth: ((hash * 11) % 40) + 55,
    health: ((hash * 13) % 30) + 65,
  })
})

export default router
