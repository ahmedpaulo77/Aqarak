import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from '../lib/prisma'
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

router.post('/login', async (req, res) => {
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

  const accessToken = signAccessToken(payload)
  const refreshToken = signRefreshToken(payload)

  res.json({ accessToken, refreshToken, user: payload })
})

router.post('/refresh', async (req, res) => {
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
})

router.get('/me', requireAuth, async (req: AuthRequest, res) => {
  res.json({ user: req.user })
})

export default router
