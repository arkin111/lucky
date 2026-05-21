import { Router } from 'express'
import { authMiddleware, AuthRequest } from '../middleware/auth.js'

const router = Router()

const plans = [
  { id: 'monthly', name: '月度会员', price: 29.9, period: 'month', features: ['全部测算服务', 'AI解读去限制', '每月3次深度报告'] },
  { id: 'yearly', name: '年度会员', price: 199, period: 'year', features: ['全部测算服务', '无限AI解读', '无限深度报告', '专属直播', '优先咨询'] },
  { id: 'lifetime', name: '永久会员', price: 499, period: 'lifetime', features: ['终身全部服务', '无限AI解读', '所有高级功能', '专属客服'] },
]

// GET /api/payment/plans
router.get('/plans', (_req, res) => {
  res.json({ plans })
})

// POST /api/payment/order
router.post('/order', authMiddleware, (req: AuthRequest, res) => {
  const { productId } = req.body
  const plan = plans.find(p => p.id === productId)

  if (!plan) {
    return res.status(400).json({ error: '无效的产品ID' })
  }

  res.json({
    orderId: `ORDER-${Date.now()}`,
    product: plan,
    amount: plan.price,
    status: 'pending',
    message: '支付功能演示版暂未开通，敬请期待',
  })
})

export default router
