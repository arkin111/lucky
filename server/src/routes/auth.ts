import { Router } from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { config } from '../config/index.js'
import { encrypt } from '../utils/encryption.js'

const router = Router()

// In-memory demo store (replace with PostgreSQL in production)
const users: { id: string; email: string; passwordHash: string; name: string; createdAt: string }[] = []

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { email, password, name } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: '请提供邮箱和密码' })
  }

  if (users.find(u => u.email === email)) {
    return res.status(409).json({ error: '该邮箱已注册' })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const id = encrypt(email + Date.now())

  users.push({
    id,
    email: encrypt(email),
    passwordHash,
    name: name || '探索者',
    createdAt: new Date().toISOString(),
  })

  const token = jwt.sign({ userId: id }, config.jwtSecret, { expiresIn: '30d' })

  res.json({
    token,
    user: { id, name: name || '探索者', email, isPremium: false },
  })
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: '请提供邮箱和密码' })
  }

  // Demo login: accept any email/password for demo purposes
  const existingUser = users.find(u => {
    try {
      const CryptoJS = require('crypto-js')
      const bytes = CryptoJS.AES.decrypt(u.email, config.encryptionKey)
      return bytes.toString(CryptoJS.enc.Utf8) === email
    } catch {
      return false
    }
  })

  if (existingUser) {
    const valid = await bcrypt.compare(password, existingUser.passwordHash)
    if (!valid) {
      return res.status(401).json({ error: '密码错误' })
    }
    const token = jwt.sign({ userId: existingUser.id }, config.jwtSecret, { expiresIn: '30d' })
    return res.json({
      token,
      user: { id: existingUser.id, name: existingUser.name, email, isPremium: false },
    })
  }

  // Demo mode: auto-register
  const id = 'demo-' + Date.now()
  const token = jwt.sign({ userId: id }, config.jwtSecret, { expiresIn: '30d' })
  res.json({
    token,
    user: { id, name: '探索者', email, isPremium: false },
    demo: true,
  })
})

export default router
