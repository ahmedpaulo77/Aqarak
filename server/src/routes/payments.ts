import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma'
import { logActivity } from '../lib/activity'
import { AuthRequest, requireAuth, requireRole } from '../middleware/auth'

const router = Router()

const paySchema = z.object({
  method: z.enum(['CASH', 'BANK_TRANSFER', 'INSTAPAY', 'CARD']).default('INSTAPAY'),
  reference: z.string().optional(),
  notes: z.string().optional(),
})

router.get('/', requireAuth, async (req: AuthRequest, res) => {
  const user = req.user!
  const statusFilter = typeof req.query.status === 'string' && req.query.status !== 'ALL'
    ? { status: req.query.status }
    : {}

  const scopeFilter =
    user.role === 'OWNER' && user.ownerId
      ? { contract: { unit: { property: { ownerId: user.ownerId } } } }
      : user.role === 'TENANT' && user.tenantId
        ? { contract: { tenantId: user.tenantId } }
        : {}

  const payments = await prisma.payment.findMany({
    where: { ...statusFilter, ...scopeFilter },
    include: {
      contract: {
        include: {
          tenant: true,
          unit: {
            include: {
              property: { include: { owner: { select: { id: true, name: true } } } },
            },
          },
        },
      },
    },
    orderBy: { dueDate: 'asc' },
  })
  res.json(payments)
})

// Admin marks payment as paid (or approves a submitted receipt)
router.post('/:id/mark-paid', requireAuth, requireRole('ADMIN'), async (req: AuthRequest, res) => {
  const parsed = paySchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' })
    return
  }

  const existing = await prisma.payment.findUnique({
    where: { id: req.params.id },
    include: { contract: { include: { unit: true, tenant: true } } },
  })
  if (!existing) {
    res.status(404).json({ error: 'الدفعة غير موجودة' })
    return
  }

  const receiptNumber =
    existing.receiptNumber || `REC-${Date.now().toString().slice(-6)}-${Math.floor(10 + Math.random() * 89)}`

  const updated = await prisma.payment.update({
    where: { id: req.params.id },
    data: {
      status: 'PAID',
      paidAt: new Date(),
      method: parsed.data.method,
      reference: parsed.data.reference || existing.reference,
      notes: parsed.data.notes || existing.notes,
      receiptNumber,
    },
    include: { contract: { include: { unit: { include: { property: true } }, tenant: true } } },
  })

  await logActivity({
    userId: req.user!.userId,
    actorName: req.user!.name,
    action: 'PAYMENT_RECEIVED',
    entity: 'تحصيل إيجار',
    details: `تم تأكيد دفع ${existing.periodLabel} للوحدة ${existing.contract.unit.unitNumber} (${existing.amount.toLocaleString()} ج.م) — إيصال ${receiptNumber}.`,
  })

  res.json(updated)
})

// Tenant submits payment reference for admin review
router.post('/:id/submit-receipt', requireAuth, requireRole('TENANT'), async (req: AuthRequest, res) => {
  const parsed = paySchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' })
    return
  }

  const existing = await prisma.payment.findUnique({
    where: { id: req.params.id },
    include: { contract: { include: { unit: true } } },
  })
  if (!existing || existing.contract.tenantId !== req.user!.tenantId) {
    res.status(404).json({ error: 'الدفعة غير موجودة أو غير مصرح بها' })
    return
  }

  const updated = await prisma.payment.update({
    where: { id: req.params.id },
    data: {
      status: 'UNDER_REVIEW',
      method: parsed.data.method,
      reference: parsed.data.reference || 'تحويل بنكي',
      notes: parsed.data.notes,
    },
  })

  await logActivity({
    userId: req.user!.userId,
    actorName: req.user!.name,
    action: 'SUBMIT_RECEIPT',
    entity: 'مراجعة إيصال',
    details: `رفع المستأجر إشعار دفع ${existing.periodLabel} للوحدة ${existing.contract.unit.unitNumber}.`,
  })

  res.json(updated)
})

export default router
