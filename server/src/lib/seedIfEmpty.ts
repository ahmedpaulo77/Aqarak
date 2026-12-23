import bcrypt from 'bcryptjs'
import { prisma } from './prisma'

const ARABIC_MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
]

function monthLabel(date: Date) {
  return `${ARABIC_MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

function addMonths(base: Date, months: number, day = 1) {
  return new Date(base.getFullYear(), base.getMonth() + months, day, 12, 0, 0)
}

export async function seedIfEmpty() {
  const existingUsers = await prisma.user.count()
  if (existingUsers > 0) return

  console.log('🌱 Empty database detected — seeding initial demo data...')
  const now = new Date()
  const passwordHash = await bcrypt.hash('demo1234', 10)

  const owner1 = await prisma.owner.create({
    data: { name: 'م. طارق المنصوري', phone: '01001234567', email: 'tarek@aqarak.demo', nationalId: '28104120102345', commissionRate: 8 },
  })
  const owner2 = await prisma.owner.create({
    data: { name: 'أ. هالة الشريف', phone: '01119876543', email: 'hala@aqarak.demo', nationalId: '28609030109876', commissionRate: 10 },
  })
  const owner3 = await prisma.owner.create({
    data: { name: 'د. خالد عبد الرحمن', phone: '01225544332', email: 'khaled@aqarak.demo', nationalId: '27511200105544', commissionRate: 7.5 },
  })

  const tenants = await Promise.all([
    prisma.tenant.create({ data: { name: 'أحمد سمير حسن', phone: '01011223344', email: 'ahmed.s@aqarak.demo' } }),
    prisma.tenant.create({ data: { name: 'سارة محمود علي', phone: '01122334455', email: 'sara.m@aqarak.demo' } }),
    prisma.tenant.create({ data: { name: 'محمد عادل فؤاد', phone: '01233445566', email: 'mohamed.a@aqarak.demo' } }),
    prisma.tenant.create({ data: { name: 'ياسمين نبيل كمال', phone: '01044556677', email: 'yasmin.n@aqarak.demo' } }),
    prisma.tenant.create({ data: { name: 'شركة النور للتسويق الرقمي', phone: '01555667788', email: 'info@noor-digital.demo' } }),
    prisma.tenant.create({ data: { name: 'كريم وجيه إبراهيم', phone: '01066778899', email: 'karim.w@aqarak.demo' } }),
    prisma.tenant.create({ data: { name: 'مكتب المدار للمحاسبة', phone: '01177889900', email: 'contact@madar-acc.demo' } }),
    prisma.tenant.create({ data: { name: 'نهى رضا السيد', phone: '01288990011', email: 'noha.r@aqarak.demo' } }),
  ])

  const adminUser = await prisma.user.create({
    data: { name: 'عمر فتحي — مدير المكتب', email: 'admin@aqarak.demo', passwordHash, role: 'ADMIN' },
  })
  await prisma.user.create({
    data: { name: owner1.name, email: 'owner@aqarak.demo', passwordHash, role: 'OWNER', ownerId: owner1.id },
  })
  await prisma.user.create({
    data: { name: tenants[0].name, email: 'tenant@aqarak.demo', passwordHash, role: 'TENANT', tenantId: tenants[0].id },
  })

  const prop1 = await prisma.property.create({
    data: { ownerId: owner1.id, name: 'برج الياسمين السكني', city: 'القاهرة', district: 'التجمع الخامس', address: 'شارع التسعين الشمالي، بلوك 14', floorsCount: 5 },
  })
  const prop2 = await prisma.property.create({
    data: { ownerId: owner2.id, name: 'عمارة النرجس', city: 'الجيزة', district: 'الشيخ زايد', address: 'الحي الثامن، مجاورة 3', floorsCount: 4 },
  })
  const prop3 = await prisma.property.create({
    data: { ownerId: owner3.id, name: 'بلازا عباس الإداري', city: 'القاهرة', district: 'مدينة نصر', address: 'شارع عباس العقاد، عقار 62', floorsCount: 6 },
  })

  const u101 = await prisma.unit.create({ data: { propertyId: prop1.id, unitNumber: 'A-101', floor: 1, type: 'APARTMENT', area: 145, rooms: 3, defaultRent: 14500, status: 'RENTED' } })
  const u102 = await prisma.unit.create({ data: { propertyId: prop1.id, unitNumber: 'A-102', floor: 1, type: 'APARTMENT', area: 130, rooms: 2, defaultRent: 12000, status: 'RENTED' } })
  const u201 = await prisma.unit.create({ data: { propertyId: prop1.id, unitNumber: 'A-201', floor: 2, type: 'APARTMENT', area: 165, rooms: 3, defaultRent: 16000, status: 'RENTED' } })
  await prisma.unit.create({ data: { propertyId: prop1.id, unitNumber: 'A-301', floor: 3, type: 'APARTMENT', area: 145, rooms: 3, defaultRent: 15000, status: 'AVAILABLE' } })
  const uS01 = await prisma.unit.create({ data: { propertyId: prop1.id, unitNumber: 'S-01', floor: 0, type: 'SHOP', area: 65, rooms: 1, defaultRent: 22000, status: 'RENTED' } })
  const uN101 = await prisma.unit.create({ data: { propertyId: prop2.id, unitNumber: 'N-101', floor: 1, type: 'APARTMENT', area: 180, rooms: 3, defaultRent: 18000, status: 'RENTED' } })
  const uN201 = await prisma.unit.create({ data: { propertyId: prop2.id, unitNumber: 'N-201', floor: 2, type: 'APARTMENT', area: 150, rooms: 3, defaultRent: 15500, status: 'RENTED' } })
  const uN301 = await prisma.unit.create({ data: { propertyId: prop2.id, unitNumber: 'N-301', floor: 3, type: 'VILLA', area: 260, rooms: 4, defaultRent: 32000, status: 'MAINTENANCE' } })
  const uB101 = await prisma.unit.create({ data: { propertyId: prop3.id, unitNumber: 'O-101', floor: 1, type: 'OFFICE', area: 95, rooms: 2, defaultRent: 19000, status: 'RENTED' } })
  const uB202 = await prisma.unit.create({ data: { propertyId: prop3.id, unitNumber: 'O-202', floor: 2, type: 'OFFICE', area: 120, rooms: 3, defaultRent: 24000, status: 'RENTED' } })
  await prisma.unit.create({ data: { propertyId: prop3.id, unitNumber: 'O-301', floor: 3, type: 'OFFICE', area: 85, rooms: 2, defaultRent: 17500, status: 'AVAILABLE' } })
  await prisma.unit.create({ data: { propertyId: prop3.id, unitNumber: 'SH-01', floor: 0, type: 'SHOP', area: 55, rooms: 1, defaultRent: 28000, status: 'AVAILABLE' } })

  let receiptCounter = 1001
  async function mkContract(
    contractNumber: string,
    unitId: string,
    tenantId: string,
    startOffsetMonths: number,
    monthlyRent: number,
    overdueMonths = 0,
    underReviewCurrent = false
  ) {
    const startDate = addMonths(now, startOffsetMonths, 1)
    const endDate = addMonths(startDate, 12, 1)
    const contract = await prisma.contract.create({
      data: { contractNumber, unitId, tenantId, startDate, endDate, monthlyRent, deposit: monthlyRent * 2, dueDay: 1, annualIncrease: 10, status: 'ACTIVE' },
    })
    const methods = ['INSTAPAY', 'BANK_TRANSFER', 'CASH']
    for (let m = 0; m < 12; m++) {
      const dueDate = addMonths(startDate, m, 1)
      const isCurrent = dueDate.getFullYear() === now.getFullYear() && dueDate.getMonth() === now.getMonth()
      const isPast = dueDate.getTime() < new Date(now.getFullYear(), now.getMonth(), 1).getTime()
      let status = 'PENDING'
      let paidAt: Date | null = null
      let method: string | null = null
      let receiptNumber: string | null = null
      let reference: string | null = null
      if (isPast) {
        const ago = (now.getFullYear() - dueDate.getFullYear()) * 12 + (now.getMonth() - dueDate.getMonth())
        if (overdueMonths && ago <= overdueMonths) status = 'OVERDUE'
        else {
          status = 'PAID'
          paidAt = new Date(dueDate.getFullYear(), dueDate.getMonth(), 3, 14, 0, 0)
          method = methods[m % methods.length]
          receiptNumber = `REC-${receiptCounter++}`
          reference = method === 'INSTAPAY' ? `IP-${Math.floor(100000 + Math.random() * 900000)}` : null
        }
      } else if (isCurrent) {
        if (underReviewCurrent) {
          status = 'UNDER_REVIEW'
          method = 'INSTAPAY'
          reference = `IP-${Math.floor(100000 + Math.random() * 900000)}`
        } else if (overdueMonths > 0) status = 'OVERDUE'
        else {
          status = 'PAID'
          paidAt = new Date(now.getFullYear(), now.getMonth(), Math.min(now.getDate(), 4), 11, 30, 0)
          method = 'INSTAPAY'
          receiptNumber = `REC-${receiptCounter++}`
        }
      }
      await prisma.payment.create({
        data: { contractId: contract.id, periodLabel: monthLabel(dueDate), dueDate, amount: monthlyRent, status, paidAt, method, receiptNumber, reference },
      })
    }
  }

  await mkContract('AQ-2026-001', u101.id, tenants[0].id, -5, 14500, 0, true)
  await mkContract('AQ-2026-002', u102.id, tenants[1].id, -11, 12000)
  await mkContract('AQ-2026-003', u201.id, tenants[2].id, -6, 16000, 2)
  await mkContract('AQ-2026-004', uS01.id, tenants[4].id, -4, 22000)
  await mkContract('AQ-2026-005', uN101.id, tenants[3].id, -8, 18000)
  await mkContract('AQ-2026-006', uN201.id, tenants[5].id, -11, 15500, 1)
  await mkContract('AQ-2026-007', uB101.id, tenants[6].id, -3, 19000)
  await mkContract('AQ-2026-008', uB202.id, tenants[7].id, -7, 24000)

  await prisma.maintenanceRequest.createMany({
    data: [
      { unitId: u101.id, tenantId: tenants[0].id, title: 'تسريب مياه أسفل حوض المطبخ', category: 'PLUMBING', priority: 'HIGH', status: 'IN_PROGRESS', cost: 650, chargedTo: 'OWNER' },
      { unitId: u201.id, tenantId: tenants[2].id, title: 'صيانة تكييف الصالة', category: 'AC', priority: 'MEDIUM', status: 'OPEN', cost: 0, chargedTo: 'TENANT' },
      { unitId: uN301.id, tenantId: null, title: 'إعادة دهان وتجديد أبواب الفيلا', category: 'CARPENTRY', priority: 'LOW', status: 'IN_PROGRESS', cost: 4200, chargedTo: 'OWNER' },
      { unitId: u102.id, tenantId: tenants[1].id, title: 'تغيير مفتاح كهرباء رئيسي', category: 'ELECTRICAL', priority: 'HIGH', status: 'RESOLVED', cost: 480, chargedTo: 'OWNER' },
    ],
  })

  await prisma.activityLog.createMany({
    data: [
      { userId: adminUser.id, actorName: adminUser.name, action: 'CREATE_CONTRACT', entity: 'عقد إيجار', details: 'تم إنشاء العقد AQ-2026-007 لمكتب المدار وتوليد 12 دفعة تلقائياً.' },
      { userId: adminUser.id, actorName: adminUser.name, action: 'PAYMENT_RECEIVED', entity: 'تحصيل إيجار', details: 'تم تأكيد دفع إيجار الوحدة S-01 بمبلغ 22,000 ج.م عبر إنستاباي.' },
      { actorName: tenants[0].name, action: 'SUBMIT_RECEIPT', entity: 'مراجعة إيصال', details: 'رفع المستأجر إشعار تحويل للوحدة A-101 بانتظار الاعتماد.' },
    ],
  })

  console.log('✅ Auto-seed finished.')
}
