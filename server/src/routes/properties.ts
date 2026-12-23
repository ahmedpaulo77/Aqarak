import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma'
import { logActivity } from '../lib/activity'
import { asyncHandler } from '../lib/asyncHandler'
import { AuthRequest, blockInDemo, requireAuth, requireRole } from '../middleware/auth'

const router = Router()

const propertySchema = z.object({
  ownerId: z.string().min(1),
  name: z.string().min(2),
  city: z.string().min(2),
  district: z.string().min(2),
  address: z.string().min(2),
  floorsCount: z.coerce.number().int().min(1).default(4),
  notes: z.string().optional(),
})

const unitSchema = z.object({
  propertyId: z.string().min(1),
  unitNumber: z.string().min(1),
  floor: z.coerce.number().int().min(0).default(1),
  type: z.enum(['APARTMENT', 'OFFICE', 'SHOP', 'VILLA']).default('APARTMENT'),
  area: z.coerce.number().positive().default(120),
  rooms: z.coerce.number().int().min(0).default(3),
  defaultRent: z.coerce.number().positive(),
  status: z.enum(['AVAILABLE', 'RENTED', 'MAINTENANCE']).default('AVAILABLE'),
  notes: z.string().optional(),
})

// Restricted to ADMIN and OWNER so TENANT cannot list other properties or tenants' contacts.
router.get('/', requireAuth, requireRole('ADMIN', 'OWNER'), asyncHandler<AuthRequest>(async (req, res) => {
  const user = req.user!
  const where = user.role === 'OWNER' && user.ownerId ? { ownerId: user.ownerId } : {}
  const properties = await prisma.property.findMany({
    where,
    include: {
      owner: { select: { id: true, name: true, phone: true, commissionRate: true } },
      units: {
        include: {
          contracts: {
            where: { status: 'ACTIVE' },
            include: { tenant: { select: { id: true, name: true, phone: true } } },
            take: 1,
          },
        },
        orderBy: [{ floor: 'asc' }, { unitNumber: 'asc' }],
      },
    },
    orderBy: { createdAt: 'desc' },
  })
  res.json(properties)
}))

router.post('/', requireAuth, requireRole('ADMIN'), asyncHandler<AuthRequest>(async (req, res) => {
  const parsed = propertySchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' })
    return
  }
  const property = await prisma.property.create({
    data: parsed.data,
    include: { owner: { select: { id: true, name: true } }, units: true },
  })
  await logActivity({
    userId: req.user!.userId,
    actorName: req.user!.name,
    action: 'CREATE_PROPERTY',
    entity: 'عقار',
    details: `تمت إضافة العقار "${property.name}" في ${property.district}.`,
  })
  res.status(201).json(property)
}))

router.delete('/:id', requireAuth, requireRole('ADMIN'), blockInDemo, asyncHandler<AuthRequest>(async (req, res) => {
  const existing = await prisma.property.findUnique({ where: { id: req.params.id } })
  if (!existing) {
    res.status(404).json({ error: 'العقار غير موجود' })
    return
  }
  await prisma.property.delete({ where: { id: req.params.id } })
  await logActivity({
    userId: req.user!.userId,
    actorName: req.user!.name,
    action: 'DELETE_PROPERTY',
    entity: 'عقار',
    details: `تم حذف العقار "${existing.name}".`,
  })
  res.json({ ok: true })
}))

// Units — restricted to ADMIN and OWNER.
router.get('/units', requireAuth, requireRole('ADMIN', 'OWNER'), asyncHandler<AuthRequest>(async (req, res) => {
  const user = req.user!
  const where = user.role === 'OWNER' && user.ownerId ? { property: { ownerId: user.ownerId } } : {}
  const units = await prisma.unit.findMany({
    where,
    include: {
      property: { include: { owner: { select: { id: true, name: true } } } },
      contracts: {
        where: { status: 'ACTIVE' },
        include: { tenant: { select: { id: true, name: true, phone: true } } },
        take: 1,
      },
    },
    orderBy: [{ propertyId: 'asc' }, { floor: 'asc' }, { unitNumber: 'asc' }],
  })
  res.json(units)
}))

router.post('/units', requireAuth, requireRole('ADMIN'), asyncHandler<AuthRequest>(async (req, res) => {
  const parsed = unitSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' })
    return
  }
  const unit = await prisma.unit.create({
    data: parsed.data,
    include: { property: true },
  })
  await logActivity({
    userId: req.user!.userId,
    actorName: req.user!.name,
    action: 'CREATE_UNIT',
    entity: 'وحدة',
    details: `تمت إضافة الوحدة ${unit.unitNumber} في ${unit.property.name}.`,
  })
  res.status(201).json(unit)
}))

router.patch('/units/:id', requireAuth, requireRole('ADMIN'), asyncHandler<AuthRequest>(async (req, res) => {
  const parsed = unitSchema.partial().safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' })
    return
  }
  const unit = await prisma.unit.update({
    where: { id: req.params.id },
    data: parsed.data,
  })
  res.json(unit)
}))

router.delete('/units/:id', requireAuth, requireRole('ADMIN'), blockInDemo, asyncHandler<AuthRequest>(async (req, res) => {
  await prisma.unit.delete({ where: { id: req.params.id } })
  res.json({ ok: true })
}))

export default router
