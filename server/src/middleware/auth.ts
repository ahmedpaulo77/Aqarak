import { Request, Response, NextFunction } from 'express'
import { AuthPayload, Role, verifyAccessToken } from '../lib/auth'

export interface AuthRequest extends Request {
  user?: AuthPayload
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'يرجى تسجيل الدخول أولاً' })
    return
  }

  const token = header.slice(7)
  try {
    req.user = verifyAccessToken(token)
    next()
  } catch {
    res.status(401).json({ error: 'انتهت صلاحية الجلسة، يرجى تسجيل الدخول مجدداً' })
  }
}

export function requireRole(...roles: Role[]) {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'غير مصرح' })
      return
    }
    if (!roles.includes(req.user.role)) {
      res.status(403).json({ error: 'ليس لديك صلاحية تنفيذ هذا الإجراء' })
      return
    }
    next()
  }
}

export function blockInDemo(_req: Request, res: Response, next: NextFunction): void {
  if (process.env.DEMO_MODE === 'true') {
    res.status(403).json({ error: 'عمليات الحذف معطّلة في النسخة التجريبية لحماية البيانات.' })
    return
  }
  next()
}
