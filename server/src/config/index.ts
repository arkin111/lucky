import dotenv from 'dotenv'
dotenv.config()

export const config = {
  port: Number(process.env.PORT) || 4000,
  databaseUrl: process.env.DATABASE_URL || 'postgresql://lucky:lucky_secret_2024@localhost:5432/lucky_ds',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  jwtSecret: process.env.JWT_SECRET || 'lucky-ds-jwt-secret-key-2024',
  encryptionKey: process.env.ENCRYPTION_KEY || 'aes256-key-32-characters-long!!',
  ai: {
    apiKey: process.env.AI_API_KEY || '',
    model: process.env.AI_MODEL || 'deepseek-chat',
  },
}
