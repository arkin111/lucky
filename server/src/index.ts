import express from 'express'
import cors from 'cors'
import { config } from './config/index.js'
import { rateLimiter } from './middleware/rateLimiter.js'
import { errorHandler } from './middleware/errorHandler.js'
import fortuneRoutes from './routes/fortune.js'
import baziRoutes from './routes/bazi.js'
import tarotRoutes from './routes/tarot.js'
import dreamRoutes from './routes/dream.js'
import aiRoutes from './routes/ai.js'
import authRoutes from './routes/auth.js'
import userRoutes from './routes/user.js'
import paymentRoutes from './routes/payment.js'

const app = express()

app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(rateLimiter)

// API Routes
app.use('/api/fortune', fortuneRoutes)
app.use('/api/bazi', baziRoutes)
app.use('/api/tarot', tarotRoutes)
app.use('/api/dream', dreamRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/user', userRoutes)
app.use('/api/payment', paymentRoutes)

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use(errorHandler)

app.listen(config.port, () => {
  console.log(`🔮 灵枢 Server running on http://localhost:${config.port}`)
})

export default app
