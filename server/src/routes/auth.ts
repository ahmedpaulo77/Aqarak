import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from '../lib/prisma'
import { asyncHandler } from '../lib/asyncHandler'
import {
  AuthPayload,
  Role,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from '../lib/auth'
import { AuthRequest, requireAuth } from '../middleware/auth'

const router = Router()

const loginSchema = z.object({
  email: z.string().email('بريد إلكتروني غير صحيح'),
  password: z.string().min(4, 'كلمة المرور قصيرة'),
})

router.post('/login', asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' })
    return
  }

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } })
  if (!user) {
    res.status(401).json({ error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' })
    return
  }

  const valid = await bcrypt.compare(parsed.data.password, user.passwordHash)
  if (!valid) {
    res.status(401).json({ error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' })
    return
  }

  const payload: AuthPayload = {
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role as Role,
    ownerId: user.ownerId,
    tenantId: user.tenantId,
  }

  res.json({
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
    user: payload,
  })
}))

router.post('/refresh', asyncHandler(async (req, res) => {
  const token = req.body?.refreshToken
  if (!token || typeof token !== 'string') {
    res.status(400).json({ error: 'Refresh token مطلوب' })
    return
  }

  try {
    const decoded = verifyRefreshToken(token)
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } })
    if (!user) {
      res.status(401).json({ error: 'المستخدم غير موجود' })
      return
    }
    const payload: AuthPayload = {
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role as Role,
      ownerId: user.ownerId,
      tenantId: user.tenantId,
    }
    res.json({
      accessToken: signAccessToken(payload),
      refreshToken: signRefreshToken(payload),
      user: payload,
    })
  } catch {
    res.status(401).json({ error: 'انتهت صلاحية التحديث، يرجى تسجيل الدخول' })
  }
}))

router.get('/me', requireAuth, asyncHandler<AuthRequest>(async (req, res) => {
  res.json({ user: req.user })
}))

export default router
