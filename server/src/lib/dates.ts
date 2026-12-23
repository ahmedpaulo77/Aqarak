export const ARABIC_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
]

export function getMonthLabel(date: Date): string {
  return `${ARABIC_MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

export function generateSchedule(opts: {
  startDate: Date
  endDate: Date
  monthlyRent: number
  dueDay: number
}): { periodLabel: string; dueDate: Date; amount: number; status: string }[] {
  const items: { periodLabel: string; dueDate: Date; amount: number; status: string }[] = []
  const now = new Date()
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()

  const start = new Date(opts.startDate.getFullYear(), opts.startDate.getMonth(), 1, 12, 0, 0)
  const end = new Date(opts.endDate.getFullYear(), opts.endDate.getMonth(), opts.endDate.getDate(), 12, 0, 0)
  const day = Math.min(Math.max(opts.dueDay || 1, 1), 28)

  let cursor = new Date(start)
  let guard = 0
  while (cursor.getTime() < end.getTime() && guard < 120) {
    const dueDate = new Date(cursor.getFullYear(), cursor.getMonth(), day, 12, 0, 0)
    const status = dueDate.getTime() < todayStart ? 'OVERDUE' : 'PENDING'
    items.push({
      periodLabel: getMonthLabel(dueDate),
      dueDate,
      amount: opts.monthlyRent,
      status,
    })
    cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1, 12, 0, 0)
    guard++
  }

  return items
}
