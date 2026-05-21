import { Router } from 'express'
import { authMiddleware, AuthRequest } from '../middleware/auth.js'

const router = Router()

// GET /api/user/profile
router.get('/profile', authMiddleware, (req: AuthRequest, res) => {
  res.json({
    id: req.userId,
    name: '探索者',
    email: 'user@demo.com',
    isPremium: false,
    createdAt: new Date().toISOString(),
  })
})

// PUT /api/user/profile
router.put('/profile', authMiddleware, (req: AuthRequest, res) => {
  const { name } = req.body
  res.json({
    id: req.userId,
    name: name || '探索者',
    updatedAt: new Date().toISOString(),
  })
})

export default router
