import { Request, Response, NextFunction } from 'express'

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  console.error('Server Error:', err.message)
  res.status(500).json({
    error: '服务器内部错误，请稍后再试',
    ...(process.env.NODE_ENV === 'development' && { detail: err.message }),
  })
}
