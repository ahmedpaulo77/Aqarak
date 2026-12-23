import { Router } from 'express'
import { prisma } from '../lib/prisma'
import { asyncHandler } from '../lib/asyncHandler'
import { AuthRequest, requireAuth, requireRole } from '../middleware/auth'

const router = Router()

router.get('/owner-statements', requireAuth, requireRole('ADMIN', 'OWNER'), asyncHandler<AuthRequest>(async (req, res) => {
  const user = req.user!
  const where = user.role === 'OWNER' && user.ownerId ? { id: user.ownerId } : {}

  const monthParam = typeof req.query.month === 'string' ? req.query.month : null
  const now = new Date()
  let rangeStart = new Date(now.getFullYear(), now.getMonth(), 1)
  let rangeEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59)

  if (monthParam === 'ALL') {
    rangeStart = new Date(2020, 0, 1)
    rangeEnd = new Date(2035, 11, 31, 23, 59, 59)
  } else if (monthParam && /^\d{4}-\d{2}$/.test(monthParam)) {
    const [y, m] = monthParam.split('-').map(Number)
    rangeStart = new Date(y, m - 1, 1)
    rangeEnd = new Date(y, m, 0, 23, 59, 59)
  }

  const owners = await prisma.owner.findMany({
    where,
    include: {
      properties: {
        include: {
          units: {
            include: {
              contracts: {
                include: {
                  tenant: true,
                  payments: {
                    where: { dueDate: { gte: rangeStart, lte: rangeEnd } },
                  },
                },
              },
              maintenanceRequests: {
                where: {
                  chargedTo: 'OWNER',
                  createdAt: monthParam === 'ALL' ? undefined : { gte: rangeStart, lte: rangeEnd },
                },
              },
            },
          },
        },
      },
    },
  })

  const statements = owners.map((owner) => {
    let totalCollected = 0
    let totalExpected = 0
    let totalOverdue = 0
    let maintenanceCost = 0
    let unitCount = 0
    let rentedCount = 0
    const lines: {
      propertyName: string
      unitNumber: string
      tenantName: string
      periodLabel: string
      amount: number
      status: string
    }[] = []

    for (const property of owner.properties) {
      for (const unit of property.units) {
        unitCount++
        if (unit.status === 'RENTED') rentedCount++
        for (const reqItem of unit.maintenanceRequests) {
          maintenanceCost += reqItem.cost
        }
        for (const contract of unit.contracts) {
          for (const payment of contract.payments) {
            totalExpected += payment.amount
            if (payment.status === 'PAID') totalCollected += payment.amount
            if (payment.status === 'OVERDUE') totalOverdue += payment.amount
            lines.push({
              propertyName: property.name,
              unitNumber: unit.unitNumber,
              tenantName: contract.tenant.name,
              periodLabel: payment.periodLabel,
              amount: payment.amount,
              status: payment.status,
            })
          }
        }
      }
    }

    const commissionAmount = Math.round((totalCollected * owner.commissionRate) / 100)
    const netPayout = totalCollected - commissionAmount - maintenanceCost

    return {
      ownerId: owner.id,
      ownerName: owner.name,
      ownerPhone: owner.phone,
      commissionRate: owner.commissionRate,
      propertyCount: owner.properties.length,
      unitCount,
      rentedCount,
      totalExpected,
      totalCollected,
      totalOverdue,
      commissionAmount,
      maintenanceCost,
      netPayout,
      lines,
    }
  })

  res.json(statements)
}))

export default router
