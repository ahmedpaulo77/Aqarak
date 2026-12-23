import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma'
import { logActivity } from '../lib/activity'
import { asyncHandler } from '../lib/asyncHandler'
import { AuthRequest, blockInDemo, requireAuth, requireRole } from '../middleware/auth'

const router = Router()

const ownerSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(6),
  email: z.string().email().optional().or(z.literal('')),
  nationalId: z.string().optional(),
  commissionRate: z.coerce.number().min(0).max(50).default(10),
  notes: z.string().optional(),
})

const tenantSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(6),
  email: z.string().email().optional().or(z.literal('')),
  nationalId: z.string().optional(),
  notes: z.string().optional(),
})

router.get('/owners', requireAuth, requireRole('ADMIN', 'OWNER'), asyncHandler<AuthRequest>(async (req, res) => {
  const user = req.user!
  const where = user.role === 'OWNER' && user.ownerId ? { id: user.ownerId } : {}
  const owners = await prisma.owner.findMany({
    where,
    include: {
      properties: { include: { units: true } },
    },
    orderBy: { createdAt: 'desc' },
  })
  res.json(owners)
}))

router.post('/owners', requireAuth, requireRole('ADMIN'), asyncHandler<AuthRequest>(async (req, res) => {
  const parsed = ownerSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' })
    return
  }
  const owner = await prisma.owner.create({
    data: { ...parsed.data, email: parsed.data.email || null },
  })
  await logActivity({
    userId: req.user!.userId,
    actorName: req.user!.name,
    action: 'CREATE_OWNER',
    entity: 'مالك',
    details: `تم تسجيل المالك "${owner.name}" بعمولة ${owner.commissionRate}%.`,
  })
  res.status(201).json(owner)
}))

router.delete('/owners/:id', requireAuth, requireRole('ADMIN'), blockInDemo, asyncHandler(async (req, res) => {
  await prisma.owner.delete({ where: { id: req.params.id } })
  res.json({ ok: true })
}))

router.get('/tenants', requireAuth, requireRole('ADMIN'), asyncHandler(async (_req, res) => {
  const tenants = await prisma.tenant.findMany({
    include: {
      contracts: {
        include: {
          unit: { include: { property: true } },
          payments: { where: { status: 'OVERDUE' } },
        },
        orderBy: { createdAt: 'desc' },
      },
    },
    orderBy: { createdAt: 'desc' },
  })
  res.json(tenants)
}))

router.post('/tenants', requireAuth, requireRole('ADMIN'), asyncHandler<AuthRequest>(async (req, res) => {
  const parsed = tenantSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' })
    return
  }
  const tenant = await prisma.tenant.create({
    data: { ...parsed.data, email: parsed.data.email || null },
  })
  await logActivity({
    userId: req.user!.userId,
    actorName: req.user!.name,
    action: 'CREATE_TENANT',
    entity: 'مستأجر',
    details: `تم تسجيل المستأجر "${tenant.name}".`,
  })
  res.status(201).json(tenant)
}))

router.delete('/tenants/:id', requireAuth, requireRole('ADMIN'), blockInDemo, asyncHandler(async (req, res) => {
  await prisma.tenant.delete({ where: { id: req.params.id } })
  res.json({ ok: true })
}))

export default router
