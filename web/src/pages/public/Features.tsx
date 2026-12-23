import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Wallet, Wrench, BarChart3, Shield, MessageCircle } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { Reveal } from '../../components/Motion'
import { useLang } from '../../context/LangContext'
import { assetUrl } from '../../lib/publicData'

export function Features() {
  const { tr, isEn } = useLang()
  const Arrow = isEn ? ArrowRight : ArrowLeft

  const chapters = [
    {
      kicker: tr('إدارة العقود والدفعات', 'Leases & Payment Schedules'),
      title: tr('أنشئ عقداً واحداً واترك الباقي للنظام', 'Create one lease and let the system do the rest'),
      body: tr(
        'بمجرد تسجيل بيانات العقد (تاريخ البداية، النهاية، الإيجار والتأمين)، يولّد السيرفر جدول الأقساط الشهرية تلقائياً داخل Transaction ويحوّل حالة الوحدة إلى مؤجرة بدون أي إدخال يدوي مكرر.',
        'The moment you create a lease, the server generates the full monthly installment schedule inside a Prisma transaction and flips the unit status to rented automatically.'
      ),
      bullets: [
        tr('تحديد يوم الاستحقاق ونسبة الزيادة السنوية', 'Custom due day & annual rent increase'),
        tr('منع ازدواجية أو نسيان أي دفعة شهرية', 'Zero missed or duplicate monthly installments'),
        tr('إنهاء العقد وإعادة الوحدة شاغرة بضغطة واحدة', 'Terminate lease and free the unit in one click'),
      ],
      img: 'images/architect-desk.jpg',
      reverse: false,
    },
    {
      kicker: tr('التقارير المالية وكشف المالك', 'Financials & Owner Statements'),
      title: tr('حسابات صافية ودقيقة لكل مالك على حدة', 'Transparent net-payout math for every owner'),
      body: tr(
        'لم يعد هناك خلاف حول صافي الدخل الشهري: النظام يحسب إجمالي الإيجارات المحصّلة، ويخصم عمولة المكتب وتكاليف الصيانة المحمّلة على المالك، ويُصدر كشف حساب جاهز للطباعة كـ PDF.',
        'No more spreadsheet disputes: Aqarak computes collected rent minus office commission minus owner-charged maintenance, producing print-ready PDF statements.'
      ),
      bullets: [
        tr('نسبة عمولة إدارة مخصصة لكل مالك', 'Custom management commission per owner'),
        tr('فصل مصروفات المالك عن مصروفات المستأجر', 'Separate owner vs. tenant maintenance expenses'),
        tr('عرض المتأخرات غير المحصّلة بكل وضوح', 'Clear visibility into overdue unpaid balances'),
      ],
      img: 'images/executive-office.jpg',
      reverse: true,
    },
    {
      kicker: tr('تشغيل احترافي للعمارات والمكاتب', 'Operations & Reminders'),
      title: tr('متابعة الصيانة وتذكيرات واتساب الفورية', 'Maintenance tracking & instant WhatsApp reminders'),
      body: tr(
        'المستأجر يفتح طلب صيانة مباشرة من بوابته، والمدير يحدّث حالته وتكلفته، كما يتيح النظام إرسال تذكير واتساب جاهز للمتأخرين باسمهم والمبلغ والشهر.',
        'Tenants open maintenance tickets directly from their portal while admins track progress, costs, and send pre-filled WhatsApp payment reminders in one tap.'
      ),
      bullets: [
        tr('تصنيف الأعطال (سباكة، كهرباء، تكييف، نجارة)', 'Categorized tickets (plumbing, electrical, AC, carpentry)'),
        tr('مراجعة إيصالات تحويل إنستاباي قبل الاعتماد', 'Review InstaPay transfer receipts before approval'),
        tr('سجل نشاط (Audit Log) لكل إجراء داخل المكتب', 'Full audit log for every office action'),
      ],
      img: 'images/commercial-plaza.jpg',
      reverse: false,
    },
  ]

  return (
    <PublicLayout>
      <section className="page-banner">
        <img src={assetUrl('images/executive-office.jpg')} alt="Modern executive office" className="page-banner-img" />
        <div className="container page-banner-content">
          <span className="eyebrow">{tr('المميزات والحلول', 'Features & Solutions')}</span>
          <h1>{tr('كل الأدوات التي يحتاجها مكتبك في نظام واحد', 'Every tool your property office needs in one place')}</h1>
          <p>{tr(
            'مصمم بدقة لتبسيط إدارة العقارات، رفع نسبة التحصيل، وتقديم تجربة شفافة للملاك والمستأجرين.',
            'Carefully engineered to streamline operations, lift collection rates, and keep owners and tenants aligned.'
          )}</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '4.5rem' }}>
          {chapters.map((ch) => (
            <div className="split-row" key={ch.title}>
              <Reveal direction={ch.reverse ? 'left' : 'right'} style={{ order: ch.reverse ? 2 : 1 }}>
                <div className="split-img">
                  <img src={assetUrl(ch.img)} alt={ch.title} />
                </div>
              </Reveal>
              <Reveal direction={ch.reverse ? 'right' : 'left'} delay={100} style={{ order: ch.reverse ? 1 : 2 }}>
                <span className="section-kicker">{ch.kicker}</span>
                <h2 style={{ fontSize: 'clamp(1.55rem, 2.5vw, 2.15rem)', fontWeight: 900, marginBottom: '0.75rem' }}>{ch.title}</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.15rem' }}>{ch.body}</p>
                <ul className="check-list" style={{ marginTop: 0 }}>
                  {ch.bullets.map((b) => (
                    <li key={b}><CheckCircle2 size={17} color="var(--primary)" /> {b}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">{tr('ملخص القدرات التقنية', 'Technical Capabilities')}</span>
            <h2>{tr('بنية قوية جاهزة للتوسع', 'Solid architecture built to scale')}</h2>
          </div>
          <div className="grid-3">
            {[
              { icon: Shield, title: tr('صلاحيات RBAC معزولة', 'Strict RBAC Isolation'), desc: tr('حماية كل مسار API على السيرفر بـ JWT بحيث لا يرى كل دور إلا بياناته فقط.', 'Every API route is protected with JWT and role-scoped queries on the server.') },
              { icon: FileText, title: tr('طباعة إيصالات وكشوف', 'Printable PDFs'), desc: tr('تنسيق طباعة احترافي لإيصالات القبض وكشوف حساب الملاك بصيغة PDF.', 'Clean print layouts for rent receipts and monthly owner payout statements.') },
              { icon: Wallet, title: tr('طرق دفع مرنة', 'Flexible Payment Methods'), desc: tr('تسجيل نقدي، تحويل بنكي، إنستاباي أو بطاقة مع حفظ رقم المرجع.', 'Track cash, bank transfers, InstaPay, and card payments with references.') },
              { icon: MessageCircle, title: tr('تكامل واتساب سريع', 'WhatsApp Quick Links'), desc: tr('روابط جاهزة برسائل تلقائية لتذكير الإيجار أو تجديد العقود.', 'Pre-filled WhatsApp messages for overdue rent and lease renewal reminders.') },
              { icon: Wrench, title: tr('إدارة الصيانة', 'Maintenance Tracking'), desc: tr('ربط كل طلب صيانة بوحدة وتكلفة وطرف متحمّل للمصروف.', 'Link every ticket to a unit, status, cost, and responsible party.') },
              { icon: BarChart3, title: tr('رسوم بيانية تفاعلية', 'Interactive Analytics'), desc: tr('متابعة التحصيل مقابل المتأخرات لآخر 6 أشهر لحظة بلحظة.', 'Monitor collected vs. overdue rent across the last 6 months.') },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={i * 70}>
                  <div className="card card-hover" style={{ height: '100%' }}>
                    <div className="feature-icon"><Icon size={21} /></div>
                    <h3>{item.title}</h3>
                    <p className="muted">{item.desc}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/login" className="btn btn-primary btn-lg">
              <span>{tr('جرّب كل المميزات الآن', 'Try All Features Live')}</span>
              <Arrow size={18} />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
