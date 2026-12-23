import { Router } from 'express'
import { prisma } from '../lib/prisma'
import { ARABIC_MONTHS } from '../lib/dates'
import { asyncHandler } from '../lib/asyncHandler'
import { AuthRequest, requireAuth } from '../middleware/auth'

const router = Router()

router.get('/summary', requireAuth, asyncHandler<AuthRequest>(async (req, res) => {
  const user = req.user!
  const now = new Date()
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59)
  const in45Days = new Date(now.getTime() + 45 * 24 * 60 * 60 * 1000)

  const unitWhere =
    user.role === 'OWNER' && user.ownerId
      ? { property: { ownerId: user.ownerId } }
      : user.role === 'TENANT' && user.tenantId
        ? { contracts: { some: { tenantId: user.tenantId, status: 'ACTIVE' } } }
        : {}

  const contractWhere =
    user.role === 'OWNER' && user.ownerId
      ? { unit: { property: { ownerId: user.ownerId } } }
      : user.role === 'TENANT' && user.tenantId
        ? { tenantId: user.tenantId }
        : {}

  const paymentWhere =
    user.role === 'OWNER' && user.ownerId
      ? { contract: { unit: { property: { ownerId: user.ownerId } } } }
      : user.role === 'TENANT' && user.tenantId
        ? { contract: { tenantId: user.tenantId } }
        : {}

  const maintenanceWhere =
    user.role === 'OWNER' && user.ownerId
      ? { unit: { property: { ownerId: user.ownerId } } }
      : user.role === 'TENANT' && user.tenantId
        ? { tenantId: user.tenantId }
        : {}

  const [units, contracts, payments, maintenance, activities] = await Promise.all([
    prisma.unit.findMany({ where: unitWhere }),
    prisma.contract.findMany({
      where: { ...contractWhere, status: 'ACTIVE' },
      include: { unit: { include: { property: true } }, tenant: true },
    }),
    prisma.payment.findMany({ where: paymentWhere }),
    prisma.maintenanceRequest.findMany({
      where: maintenanceWhere,
      include: { unit: { include: { property: true } } },
      orderBy: { createdAt: 'desc' },
    }),
    user.role === 'ADMIN'
      ? prisma.activityLog.findMany({ orderBy: { createdAt: 'desc' }, take: 8 })
      : Promise.resolve([]),
  ])

  const totalUnits = units.length
  const rentedUnits = units.filter((u) => u.status === 'RENTED').length
  const availableUnits = units.filter((u) => u.status === 'AVAILABLE').length
  const maintenanceUnits = units.filter((u) => u.status === 'MAINTENANCE').length
  const occupancyRate = totalUnits > 0 ? Math.round((rentedUnits / totalUnits) * 100) : 0

  const thisMonthPayments = payments.filter(
    (p) => p.dueDate >= monthStart && p.dueDate <= monthEnd
  )
  const collectedThisMonth = thisMonthPayments
    .filter((p) => p.status === 'PAID')
    .reduce((sum, p) => sum + p.amount, 0)
  const expectedThisMonth = thisMonthPayments.reduce((sum, p) => sum + p.amount, 0)

  const overduePayments = payments.filter((p) => p.status === 'OVERDUE')
  const overdueAmount = overduePayments.reduce((sum, p) => sum + p.amount, 0)
  const underReviewCount = payments.filter((p) => p.status === 'UNDER_REVIEW').length

  const expiringContracts = contracts
    .filter((c) => c.endDate <= in45Days)
    .map((c) => ({
      id: c.id,
      contractNumber: c.contractNumber,
      unitNumber: c.unit.unitNumber,
      propertyName: c.unit.property.name,
      tenantName: c.tenant.name,
      tenantPhone: c.tenant.phone,
      endDate: c.endDate,
      daysLeft: Math.max(0, Math.ceil((c.endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))),
    }))
    .sort((a, b) => a.daysLeft - b.daysLeft)

  const openMaintenance = maintenance.filter((m) => m.status !== 'RESOLVED')
  const maintenanceCostThisMonth = maintenance
    .filter((m) => m.chargedTo === 'OWNER')
    .reduce((sum, m) => sum + m.cost, 0)

  const monthlyChart = []
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const start = new Date(d.getFullYear(), d.getMonth(), 1)
    const end = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59)
    const monthPays = payments.filter((p) => p.dueDate >= start && p.dueDate <= end)
    monthlyChart.push({
      month: ARABIC_MONTHS[d.getMonth()],
      expected: monthPays.reduce((s, p) => s + p.amount, 0),
      collected: monthPays.filter((p) => p.status === 'PAID').reduce((s, p) => s + p.amount, 0),
      overdue: monthPays.filter((p) => p.status === 'OVERDUE').reduce((s, p) => s + p.amount, 0),
    })
  }

  res.json({
    stats: {
      totalUnits,
      rentedUnits,
      availableUnits,
      maintenanceUnits,
      occupancyRate,
      activeContracts: contracts.length,
      collectedThisMonth,
      expectedThisMonth,
      overdueAmount,
      overdueCount: overduePayments.length,
      underReviewCount,
      openMaintenanceCount: openMaintenance.length,
      maintenanceCostTotal: maintenanceCostThisMonth,
    },
    expiringContracts,
    recentMaintenance: openMaintenance.slice(0, 5),
    monthlyChart,
    activities,
  })
}))

export default router
