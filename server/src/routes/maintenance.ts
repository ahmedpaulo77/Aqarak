import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma'
import { logActivity } from '../lib/activity'
import { asyncHandler } from '../lib/asyncHandler'
import { AuthRequest, requireAuth, requireRole } from '../middleware/auth'

const router = Router()

const createSchema = z.object({
  unitId: z.string().min(1),
  title: z.string().min(3),
  description: z.string().optional(),
  category: z.enum(['PLUMBING', 'ELECTRICAL', 'AC', 'CARPENTRY', 'OTHER']).default('OTHER'),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).default('MEDIUM'),
  cost: z.coerce.number().min(0).default(0),
  chargedTo: z.enum(['OWNER', 'TENANT']).default('OWNER'),
})

const updateSchema = z.object({
  status: z.enum(['OPEN', 'IN_PROGRESS', 'RESOLVED']).optional(),
  cost: z.coerce.number().min(0).optional(),
  chargedTo: z.enum(['OWNER', 'TENANT']).optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
})

router.get('/', requireAuth, asyncHandler<AuthRequest>(async (req, res) => {
  const user = req.user!
  const where =
    user.role === 'OWNER' && user.ownerId
      ? { unit: { property: { ownerId: user.ownerId } } }
      : user.role === 'TENANT' && user.tenantId
        ? { tenantId: user.tenantId }
        : {}

  const requests = await prisma.maintenanceRequest.findMany({
    where,
    include: {
      unit: { include: { property: { include: { owner: { select: { id: true, name: true } } } } } },
      tenant: { select: { id: true, name: true, phone: true } },
    },
    orderBy: { createdAt: 'desc' },
  })
  res.json(requests)
}))

router.post('/', requireAuth, requireRole('ADMIN', 'TENANT'), asyncHandler<AuthRequest>(async (req, res) => {
  const parsed = createSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' })
    return
  }

  let tenantId: string | null = null
  if (req.user!.role === 'TENANT') {
    tenantId = req.user!.tenantId || null
    if (!tenantId) {
      res.status(403).json({ error: 'حساب المستأجر غير مرتبط بأي عقد نشط.' })
      return
    }
    // Prevent IDOR: verify this tenant actually holds an ACTIVE contract for the target unit.
    const activeLease = await prisma.contract.findFirst({
      where: {
        unitId: parsed.data.unitId,
        tenantId,
        status: 'ACTIVE',
      },
      select: { id: true },
    })
    if (!activeLease) {
      res.status(403).json({ error: 'لا يمكنك فتح طلب صيانة لوحدة غير مؤجرة لك.' })
      return
    }
  }

  const created = await prisma.maintenanceRequest.create({
    data: {
      ...parsed.data,
      cost: req.user!.role === 'ADMIN' ? parsed.data.cost : 0,
      chargedTo: req.user!.role === 'ADMIN' ? parsed.data.chargedTo : 'OWNER',
      tenantId,
      status: 'OPEN',
    },
    include: { unit: { include: { property: true } }, tenant: true },
  })

  await logActivity({
    userId: req.user!.userId,
    actorName: req.user!.name,
    action: 'OPEN_MAINTENANCE',
    entity: 'طلب صيانة',
    details: `تم فتح طلب صيانة "${created.title}" للوحدة ${created.unit.unitNumber}.`,
  })

  res.status(201).json(created)
}))

router.patch('/:id', requireAuth, requireRole('ADMIN'), asyncHandler<AuthRequest>(async (req, res) => {
  const parsed = updateSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' })
    return
  }

  const updated = await prisma.maintenanceRequest.update({
    where: { id: req.params.id },
    data: {
      ...parsed.data,
      resolvedAt: parsed.data.status === 'RESOLVED' ? new Date() : undefined,
    },
    include: { unit: { include: { property: true } }, tenant: true },
  })

  await logActivity({
    userId: req.user!.userId,
    actorName: req.user!.name,
    action: 'UPDATE_MAINTENANCE',
    entity: 'طلب صيانة',
    details: `تحديث حالة صيانة "${updated.title}" إلى ${updated.status}.`,
  })

  res.json(updated)
}))

export default router
