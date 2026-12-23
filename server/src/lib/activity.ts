import { prisma } from './prisma'

export async function logActivity(opts: {
  userId?: string
  actorName: string
  action: string
  entity: string
  details: string
}) {
  try {
    await prisma.activityLog.create({
      data: {
        userId: opts.userId,
        actorName: opts.actorName,
        action: opts.action,
        entity: opts.entity,
        details: opts.details,
      },
    })
  } catch (err) {
    console.error('Activity log error:', err)
  }
}
