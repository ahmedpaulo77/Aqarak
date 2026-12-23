import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const ARABIC_MONTHS = [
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

function monthLabel(date: Date) {
  return `${ARABIC_MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

function addMonths(base: Date, months: number, day = 1) {
  const d = new Date(base.getFullYear(), base.getMonth() + months, day, 12, 0, 0)
  return d
}

export async function runSeed() {
  // Clear existing data in dependency order
  await prisma.activityLog.deleteMany()
  await prisma.maintenanceRequest.deleteMany()
  await prisma.payment.deleteMany()
  await prisma.contract.deleteMany()
  await prisma.unit.deleteMany()
  await prisma.property.deleteMany()
  await prisma.user.deleteMany()
  await prisma.tenant.deleteMany()
  await prisma.owner.deleteMany()

  const now = new Date()
  const passwordHash = await bcrypt.hash('demo1234', 10)

  // Owners
  const owner1 = await prisma.owner.create({
    data: {
      name: 'م. طارق المنصوري',
      phone: '01001234567',
      email: 'tarek@aqarak.demo',
      nationalId: '28104120102345',
      commissionRate: 8,
      notes: 'يفضل تحويل صافي الإيجار في اليوم الخامس من كل شهر.',
    },
  })

  const owner2 = await prisma.owner.create({
    data: {
      name: 'أ. هالة الشريف',
      phone: '01119876543',
      email: 'hala@aqarak.demo',
      nationalId: '28609030109876',
      commissionRate: 10,
      notes: 'عمولة الإدارة 10% تشمل المتابعة وتحصيل الإيجارات.',
    },
  })

  const owner3 = await prisma.owner.create({
    data: {
      name: 'د. خالد عبد الرحمن',
      phone: '01225544332',
      email: 'khaled@aqarak.demo',
      nationalId: '27511200105544',
      commissionRate: 7.5,
      notes: 'عمارة تجارية وإدارية في مدينة نصر.',
    },
  })

  // Tenants
  const tenants = await Promise.all([
    prisma.tenant.create({
      data: { name: 'أحمد سمير حسن', phone: '01011223344', email: 'ahmed.s@aqarak.demo', nationalId: '29201150101122' },
    }),
    prisma.tenant.create({
      data: { name: 'سارة محمود علي', phone: '01122334455', email: 'sara.m@aqarak.demo', nationalId: '29504200102233' },
    }),
    prisma.tenant.create({
      data: { name: 'محمد عادل فؤاد', phone: '01233445566', email: 'mohamed.a@aqarak.demo', nationalId: '28908120103344' },
    }),
    prisma.tenant.create({
      data: { name: 'ياسمين نبيل كمال', phone: '01044556677', email: 'yasmin.n@aqarak.demo', nationalId: '29306070104455' },
    }),
    prisma.tenant.create({
      data: { name: 'شركة النور للتسويق الرقمي', phone: '01555667788', email: 'info@noor-digital.demo', nationalId: 'REG-78412' },
    }),
    prisma.tenant.create({
      data: { name: 'كريم وجيه إبراهيم', phone: '01066778899', email: 'karim.w@aqarak.demo', nationalId: '29002190106677' },
    }),
    prisma.tenant.create({
      data: { name: 'مكتب المدار للمحاسبة', phone: '01177889900', email: 'contact@madar-acc.demo', nationalId: 'REG-55290' },
    }),
    prisma.tenant.create({
      data: { name: 'نهى رضا السيد', phone: '01288990011', email: 'noha.r@aqarak.demo', nationalId: '29410100108899' },
    }),
  ])

  // Users (3 quick demo accounts)
  const adminUser = await prisma.user.create({
    data: {
      name: 'عمر فتحي — مدير المكتب',
      email: 'admin@aqarak.demo',
      passwordHash,
      role: 'ADMIN',
    },
  })

  await prisma.user.create({
    data: {
      name: owner1.name,
      email: 'owner@aqarak.demo',
      passwordHash,
      role: 'OWNER',
      ownerId: owner1.id,
    },
  })

  await prisma.user.create({
    data: {
      name: tenants[0].name,
      email: 'tenant@aqarak.demo',
      passwordHash,
      role: 'TENANT',
      tenantId: tenants[0].id,
    },
  })

  // Properties
  const prop1 = await prisma.property.create({
    data: {
      ownerId: owner1.id,
      name: 'برج الياسمين السكني',
      city: 'القاهرة',
      district: 'التجمع الخامس',
      address: 'شارع التسعين الشمالي، بلوك 14',
      floorsCount: 5,
      notes: 'قريب من الجامعة الأمريكية، جراج خاص وأمن 24 ساعة.',
    },
  })

  const prop2 = await prisma.property.create({
    data: {
      ownerId: owner2.id,
      name: 'عمارة النرجس',
      city: 'الجيزة',
      district: 'الشيخ زايد',
      address: 'الحي الثامن، مجاورة 3',
      floorsCount: 4,
      notes: 'وحدات سكنية فاخرة بموقع هادئ.',
    },
  })

  const prop3 = await prisma.property.create({
    data: {
      ownerId: owner3.id,
      name: 'بلازا عباس الإداري',
      city: 'القاهرة',
      district: 'مدينة نصر',
      address: 'شارع عباس العقاد، عقار 62',
      floorsCount: 6,
      notes: 'مكاتب إدارية ومحلات تجارية بواجهة رئيسية.',
    },
  })

  // Units
  const u101 = await prisma.unit.create({ data: { propertyId: prop1.id, unitNumber: 'A-101', floor: 1, type: 'APARTMENT', area: 145, rooms: 3, defaultRent: 14500, status: 'RENTED' } })
  const u102 = await prisma.unit.create({ data: { propertyId: prop1.id, unitNumber: 'A-102', floor: 1, type: 'APARTMENT', area: 130, rooms: 2, defaultRent: 12000, status: 'RENTED' } })
  const u201 = await prisma.unit.create({ data: { propertyId: prop1.id, unitNumber: 'A-201', floor: 2, type: 'APARTMENT', area: 165, rooms: 3, defaultRent: 16000, status: 'RENTED' } })
  const u301 = await prisma.unit.create({ data: { propertyId: prop1.id, unitNumber: 'A-301', floor: 3, type: 'APARTMENT', area: 145, rooms: 3, defaultRent: 15000, status: 'AVAILABLE' } })
  const uS01 = await prisma.unit.create({ data: { propertyId: prop1.id, unitNumber: 'S-01', floor: 0, type: 'SHOP', area: 65, rooms: 1, defaultRent: 22000, status: 'RENTED' } })

  const uN101 = await prisma.unit.create({ data: { propertyId: prop2.id, unitNumber: 'N-101', floor: 1, type: 'APARTMENT', area: 180, rooms: 3, defaultRent: 18000, status: 'RENTED' } })
  const uN201 = await prisma.unit.create({ data: { propertyId: prop2.id, unitNumber: 'N-201', floor: 2, type: 'APARTMENT', area: 150, rooms: 3, defaultRent: 15500, status: 'RENTED' } })
  const uN301 = await prisma.unit.create({ data: { propertyId: prop2.id, unitNumber: 'N-301', floor: 3, type: 'VILLA', area: 260, rooms: 4, defaultRent: 32000, status: 'MAINTENANCE' } })

  const uB101 = await prisma.unit.create({ data: { propertyId: prop3.id, unitNumber: 'O-101', floor: 1, type: 'OFFICE', area: 95, rooms: 2, defaultRent: 19000, status: 'RENTED' } })
  const uB202 = await prisma.unit.create({ data: { propertyId: prop3.id, unitNumber: 'O-202', floor: 2, type: 'OFFICE', area: 120, rooms: 3, defaultRent: 24000, status: 'RENTED' } })
  const uB301 = await prisma.unit.create({ data: { propertyId: prop3.id, unitNumber: 'O-301', floor: 3, type: 'OFFICE', area: 85, rooms: 2, defaultRent: 17500, status: 'AVAILABLE' } })
  const uBG01 = await prisma.unit.create({ data: { propertyId: prop3.id, unitNumber: 'SH-01', floor: 0, type: 'SHOP', area: 55, rooms: 1, defaultRent: 28000, status: 'AVAILABLE' } })

  // Keep reference to avoid unused lint
  void u301; void uN301; void uB301; void uBG01

  let receiptCounter = 1001
  async function createContractWithPayments(opts: {
    contractNumber: string
    unitId: string
    tenantId: string
    startOffsetMonths: number
    durationMonths: number
    monthlyRent: number
    deposit: number
    overdueMonths?: number
    underReviewCurrent?: boolean
  }) {
    const startDate = addMonths(now, opts.startOffsetMonths, 1)
    const endDate = addMonths(startDate, opts.durationMonths, 1)
    const contract = await prisma.contract.create({
      data: {
        contractNumber: opts.contractNumber,
        unitId: opts.unitId,
        tenantId: opts.tenantId,
        startDate,
        endDate,
        monthlyRent: opts.monthlyRent,
        deposit: opts.deposit,
        dueDay: 1,
        annualIncrease: 10,
        status: 'ACTIVE',
      },
    })

    const methods = ['INSTAPAY', 'BANK_TRANSFER', 'CASH']
    for (let m = 0; m < opts.durationMonths; m++) {
      const dueDate = addMonths(startDate, m, 1)
      const isCurrentMonth =
        dueDate.getFullYear() === now.getFullYear() && dueDate.getMonth() === now.getMonth()
      const isPast = dueDate.getTime() < new Date(now.getFullYear(), now.getMonth(), 1).getTime()

      let status = 'PENDING'
      let paidAt: Date | null = null
      let method: string | null = null
      let receiptNumber: string | null = null
      let reference: string | null = null

      if (isPast) {
        const monthsAgo =
          (now.getFullYear() - dueDate.getFullYear()) * 12 + (now.getMonth() - dueDate.getMonth())
        if (opts.overdueMonths && monthsAgo <= opts.overdueMonths) {
          status = 'OVERDUE'
        } else {
          status = 'PAID'
          paidAt = new Date(dueDate.getFullYear(), dueDate.getMonth(), 3, 14, 0, 0)
          method = methods[m % methods.length]
          receiptNumber = `REC-${receiptCounter++}`
          reference = method === 'INSTAPAY' ? `IP-${Math.floor(100000 + Math.random() * 900000)}` : null
        }
      } else if (isCurrentMonth) {
        if (opts.underReviewCurrent) {
          status = 'UNDER_REVIEW'
          method = 'INSTAPAY'
          reference = `IP-${Math.floor(100000 + Math.random() * 900000)}`
        } else if (opts.overdueMonths && opts.overdueMonths > 0) {
          status = 'OVERDUE'
        } else if (m % 2 === 0) {
          status = 'PAID'
          paidAt = new Date(now.getFullYear(), now.getMonth(), Math.min(now.getDate(), 4), 11, 30, 0)
          method = 'INSTAPAY'
          receiptNumber = `REC-${receiptCounter++}`
          reference = `IP-${Math.floor(100000 + Math.random() * 900000)}`
        } else {
          status = 'PENDING'
        }
      }

      await prisma.payment.create({
        data: {
          contractId: contract.id,
          periodLabel: monthLabel(dueDate),
          dueDate,
          amount: opts.monthlyRent,
          status,
          paidAt,
          method,
          receiptNumber,
          reference,
        },
      })
    }
    return contract
  }

  // Create 8 active contracts — including expiring soon and overdue cases!
  await createContractWithPayments({ contractNumber: 'AQ-2026-001', unitId: u101.id, tenantId: tenants[0].id, startOffsetMonths: -5, durationMonths: 12, monthlyRent: 14500, deposit: 29000, underReviewCurrent: true })
  await createContractWithPayments({ contractNumber: 'AQ-2026-002', unitId: u102.id, tenantId: tenants[1].id, startOffsetMonths: -11, durationMonths: 12, monthlyRent: 12000, deposit: 24000 }) // expires in ~1 month!
  await createContractWithPayments({ contractNumber: 'AQ-2026-003', unitId: u201.id, tenantId: tenants[2].id, startOffsetMonths: -6, durationMonths: 12, monthlyRent: 16000, deposit: 32000, overdueMonths: 2 }) // 2 months overdue!
  await createContractWithPayments({ contractNumber: 'AQ-2026-004', unitId: uS01.id, tenantId: tenants[4].id, startOffsetMonths: -4, durationMonths: 12, monthlyRent: 22000, deposit: 44000 })
  await createContractWithPayments({ contractNumber: 'AQ-2026-005', unitId: uN101.id, tenantId: tenants[3].id, startOffsetMonths: -8, durationMonths: 12, monthlyRent: 18000, deposit: 36000 })
  await createContractWithPayments({ contractNumber: 'AQ-2026-006', unitId: uN201.id, tenantId: tenants[5].id, startOffsetMonths: -11, durationMonths: 12, monthlyRent: 15500, deposit: 31000, overdueMonths: 1 }) // expiring soon + overdue
  await createContractWithPayments({ contractNumber: 'AQ-2026-007', unitId: uB101.id, tenantId: tenants[6].id, startOffsetMonths: -3, durationMonths: 12, monthlyRent: 19000, deposit: 38000 })
  await createContractWithPayments({ contractNumber: 'AQ-2026-008', unitId: uB202.id, tenantId: tenants[7].id, startOffsetMonths: -7, durationMonths: 12, monthlyRent: 24000, deposit: 48000 })

  // Maintenance requests
  await prisma.maintenanceRequest.createMany({
    data: [
      {
        unitId: u101.id,
        tenantId: tenants[0].id,
        title: 'تسريب مياه خفيف أسفل حوض المطبخ',
        description: 'يوجد تنقيط بسيط عند فتح المياه الساخنة ويحتاج تغيير محبس.',
        category: 'PLUMBING',
        priority: 'HIGH',
        status: 'IN_PROGRESS',
        cost: 650,
        chargedTo: 'OWNER',
      },
      {
        unitId: u201.id,
        tenantId: tenants[2].id,
        title: 'صيانة وتنظيف تكييف الصالة',
        description: 'التبريد ضعف خلال الأسبوع الماضي ويحتاج فحص فريون.',
        category: 'AC',
        priority: 'MEDIUM',
        status: 'OPEN',
        cost: 0,
        chargedTo: 'TENANT',
      },
      {
        unitId: uN301.id,
        tenantId: null,
        title: 'إعادة دهان وتجديد أبواب الفيلا',
        description: 'تجهيز الوحدة قبل عرضها للإيجار مرة أخرى.',
        category: 'CARPENTRY',
        priority: 'LOW',
        status: 'IN_PROGRESS',
        cost: 4200,
        chargedTo: 'OWNER',
      },
      {
        unitId: u102.id,
        tenantId: tenants[1].id,
        title: 'تغيير مفتاح كهرباء رئيسي في الحمام',
        description: 'تم التغيير واختبار الأمان بنجاح.',
        category: 'ELECTRICAL',
        priority: 'HIGH',
        status: 'RESOLVED',
        cost: 480,
        chargedTo: 'OWNER',
        resolvedAt: addMonths(now, 0, Math.max(1, now.getDate() - 3)),
      },
      {
        unitId: uB101.id,
        tenantId: tenants[6].id,
        title: 'إصلاح قفل الباب الزجاجي للمكتب',
        description: 'تمت الصيانة وتغيير القلب.',
        category: 'CARPENTRY',
        priority: 'MEDIUM',
        status: 'RESOLVED',
        cost: 900,
        chargedTo: 'OWNER',
        resolvedAt: addMonths(now, 0, Math.max(1, now.getDate() - 6)),
      },
    ],
  })

  // Activity Logs
  await prisma.activityLog.createMany({
    data: [
      {
        userId: adminUser.id,
        actorName: adminUser.name,
        action: 'CREATE_CONTRACT',
        entity: 'عقد إيجار',
        details: 'تم إنشاء العقد AQ-2026-007 لمكتب المدار للمحاسبة وتوليد 12 دفعة تلقائياً.',
      },
      {
        userId: adminUser.id,
        actorName: adminUser.name,
        action: 'PAYMENT_RECEIVED',
        entity: 'تحصيل إيجار',
        details: 'تم تأكيد دفع إيجار الوحدة S-01 بمبلغ 22,000 ج.م عبر إنستاباي.',
      },
      {
        actorName: tenants[0].name,
        action: 'SUBMIT_RECEIPT',
        entity: 'مراجعة إيصال',
        details: 'رفع المستأجر إيصال تحويل للوحدة A-101 بانتظار موافقة مدير المكتب.',
      },
      {
        actorName: tenants[0].name,
        action: 'OPEN_MAINTENANCE',
        entity: 'طلب صيانة',
        details: 'فتح طلب صيانة سباكة عاجل للوحدة A-101.',
      },
    ],
  })

  console.log('✅ Seed completed: 3 owners, 8 tenants, 3 properties, 12 units, 8 contracts, payments, 5 maintenance requests.')
  console.log('   Demo logins (password: demo1234):')
  console.log('   - Admin : admin@aqarak.demo')
  console.log('   - Owner : owner@aqarak.demo')
  console.log('   - Tenant: tenant@aqarak.demo')
}

if (require.main === module) {
  runSeed()
    .catch((e) => {
      console.error('❌ Seed failed:', e)
      process.exit(1)
    })
    .finally(async () => {
      await prisma.$disconnect()
    })
}
