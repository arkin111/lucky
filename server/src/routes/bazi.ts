import { Router } from 'express'
import { authMiddleware, AuthRequest } from '../middleware/auth.js'

const router = Router()

// POST /api/bazi/calculate
router.post('/calculate', (req, res) => {
  const { year, month, day, hour, gender } = req.body

  if (!year || !month || !day || hour === undefined) {
    return res.status(400).json({ error: '请提供完整的出生信息' })
  }

  const heavenlyStems = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸']
  const earthlyBranches = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥']

  const yearStemIndex = (year - 4) % 10
  const yearBranchIndex = (year - 4) % 12
  const monthStemIndex = (yearStemIndex * 2 + month) % 10
  const monthBranchIndex = (month + 1) % 12
  const dayStemIndex = (year + month + day) % 10
  const dayBranchIndex = (year + month + day) % 12
  const hourBranchIndex = Math.floor(hour / 2) % 12
  const hourStemIndex = (dayStemIndex * 2 + hourBranchIndex) % 10

  res.json({
    yearPillar: heavenlyStems[yearStemIndex] + earthlyBranches[yearBranchIndex],
    monthPillar: heavenlyStems[monthStemIndex] + earthlyBranches[monthBranchIndex],
    dayPillar: heavenlyStems[dayStemIndex] + earthlyBranches[dayBranchIndex],
    hourPillar: heavenlyStems[hourStemIndex] + earthlyBranches[hourBranchIndex],
    dayElement: (['木','木','火','火','土','土','金','金','水','水'] as const)[dayStemIndex],
    preview: '此为免费预览版，升级解锁完整八字报告',
  })
})

// GET /api/bazi/report/:id — requires auth
router.get('/report/:id', authMiddleware, (req: AuthRequest, res) => {
  res.json({
    message: '完整八字报告（需付费后查看）',
    reportId: req.params.id,
  })
})

export default router
