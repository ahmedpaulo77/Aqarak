import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma'
import { generateSchedule } from '../lib/dates'
import { logActivity } from '../lib/activity'
import { asyncHandler } from '../lib/asyncHandler'
import { AuthRequest, requireAuth, requireRole } from '../middleware/auth'

const router = Router()

const createContractSchema = z.object({
  unitId: z.string().min(1),
  tenantId: z.string().min(1),
  startDate: z.string().min(4),
  endDate: z.string().min(4),
  monthlyRent: z.coerce.number().positive(),
  deposit: z.coerce.number().min(0).default(0),
  dueDay: z.coerce.number().int().min(1).max(28).default(1),
  annualIncrease: z.coerce.number().min(0).max(50).default(0),
  notes: z.string().optional(),
})

router.get('/', requireAuth, asyncHandler<AuthRequest>(async (req, res) => {
  const user = req.user!
  const where =
    user.role === 'OWNER' && user.ownerId
      ? { unit: { property: { ownerId: user.ownerId } } }
      : user.role === 'TENANT' && user.tenantId
        ? { tenantId: user.tenantId }
        : {}

  const contracts = await prisma.contract.findMany({
    where,
    include: {
      unit: { include: { property: { include: { owner: { select: { id: true, name: true } } } } } },
      tenant: true,
      payments: { orderBy: { dueDate: 'asc' } },
    },
    orderBy: { createdAt: 'desc' },
  })
  res.json(contracts)
}))

router.post('/', requireAuth, requireRole('ADMIN'), asyncHandler<AuthRequest>(async (req, res) => {
  const parsed = createContractSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات العقد غير صالحة' })
    return
  }

  const startDate = new Date(parsed.data.startDate)
  const endDate = new Date(parsed.data.endDate)
  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime()) || endDate <= startDate) {
    res.status(400).json({ error: 'تاريخ نهاية العقد يجب أن يكون بعد تاريخ البداية' })
    return
  }

  const schedule = generateSchedule({
    startDate,
    endDate,
    monthlyRent: parsed.data.monthlyRent,
    dueDay: parsed.data.dueDay,
  })

  const count = await prisma.contract.count()
  const contractNumber = `AQ-${new Date().getFullYear()}-${String(count + 1).padStart(3, '0')}`

  const created = await prisma.$transaction(async (tx) => {
    const contract = await tx.contract.create({
      data: {
        contractNumber,
        unitId: parsed.data.unitId,
        tenantId: parsed.data.tenantId,
        startDate,
        endDate,
        monthlyRent: parsed.data.monthlyRent,
        deposit: parsed.data.deposit,
        dueDay: parsed.data.dueDay,
        annualIncrease: parsed.data.annualIncrease,
        notes: parsed.data.notes,
        status: 'ACTIVE',
      },
      include: { unit: { include: { property: true } }, tenant: true },
    })

    if (schedule.length > 0) {
      await tx.payment.createMany({
        data: schedule.map((item) => ({
          contractId: contract.id,
          periodLabel: item.periodLabel,
          dueDate: item.dueDate,
          amount: item.amount,
          status: item.status,
        })),
      })
    }

    await tx.unit.update({
      where: { id: parsed.data.unitId },
      data: { status: 'RENTED' },
    })

    return contract
  })

  await logActivity({
    userId: req.user!.userId,
    actorName: req.user!.name,
    action: 'CREATE_CONTRACT',
    entity: 'عقد إيجار',
    details: `تم إنشاء العقد ${created.contractNumber} للوحدة ${created.unit.unitNumber} وتوليد ${schedule.length} دفعة تلقائياً.`,
  })

  res.status(201).json({ ...created, generatedPaymentsCount: schedule.length })
}))

router.patch('/:id/terminate', requireAuth, requireRole('ADMIN'), asyncHandler<AuthRequest>(async (req, res) => {
  const existing = await prisma.contract.findUnique({
    where: { id: req.params.id },
    include: { unit: true },
  })
  if (!existing) {
    res.status(404).json({ error: 'العقد غير موجود' })
    return
  }

  const updated = await prisma.$transaction(async (tx) => {
    const contract = await tx.contract.update({
      where: { id: req.params.id },
      data: { status: 'TERMINATED' },
    })
    await tx.unit.update({
      where: { id: existing.unitId },
      data: { status: 'AVAILABLE' },
    })
    return contract
  })

  await logActivity({
    userId: req.user!.userId,
    actorName: req.user!.name,
    action: 'TERMINATE_CONTRACT',
    entity: 'عقد إيجار',
    details: `تم إنهاء العقد ${existing.contractNumber} وإعادة الوحدة ${existing.unit.unitNumber} لحالة متاحة.`,
  })

  res.json(updated)
}))

export default router
