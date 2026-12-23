import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, FileText, Wallet, Wrench, BarChart3, Shield, MessageCircle } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { Reveal } from '../../components/Motion'
import { assetUrl } from '../../lib/publicData'

export function Features() {
  const chapters = [
    {
      kicker: 'إدارة العقود والدفعات',
      title: 'أنشئ عقداً واحداً واترك الباقي للنظام',
      body: 'بمجرد تسجيل بيانات العقد (تاريخ البداية، النهاية، الإيجار والتأمين)، يولّد السيرفر جدول الأقساط الشهرية تلقائياً داخل Transaction ويحوّل حالة الوحدة إلى مؤجرة بدون أي إدخال يدوي مكرر.',
      bullets: ['تحديد يوم الاستحقاق ونسبة الزيادة السنوية', 'منع ازدواجية أو نسيان أي دفعة شهرية', 'إنهاء العقد وإعادة الوحدة شاغرة بضغطة واحدة'],
      img: 'images/architect-desk.jpg',
      reverse: false,
    },
    {
      kicker: 'التقارير المالية وكشف المالك',
      title: 'حسابات صافية ودقيقة لكل مالك على حدة',
      body: 'لم يعد هناك خلاف حول صافي الدخل الشهري: النظام يحسب إجمالي الإيجارات المحصّلة، ويخصم عمولة المكتب وتكاليف الصيانة المحمّلة على المالك، ويُصدر كشف حساب جاهز للطباعة كـ PDF.',
      bullets: ['نسبة عمولة إدارة مخصصة لكل مالك', 'فصل مصروفات المالك عن مصروفات المستأجر', 'عرض المتأخرات غير المحصّلة بكل وضوح'],
      img: 'images/executive-office.jpg',
      reverse: true,
    },
    {
      kicker: 'تشغيل احترافي للعمارات والمكاتب',
      title: 'متابعة الصيانة وتذكيرات واتساب الفورية',
      body: 'المستأجر يفتح طلب صيانة مباشرة من بوابته، والمدير يحدّث حالته وتكلفته، كما يتيح النظام إرسال تذكير واتساب جاهز للمتأخرين باسمهم والمبلغ والشهر.',
      bullets: ['تصنيف الأعطال (سباكة، كهرباء، تكييف، نجارة)', 'مراجعة إيصالات تحويل إنستاباي قبل الاعتماد', 'سجل نشاط (Audit Log) لكل إجراء داخل المكتب'],
      img: 'images/commercial-plaza.jpg',
      reverse: false,
    },
  ]

  return (
    <PublicLayout>
      <section className="page-banner">
        <img src={assetUrl('images/executive-office.jpg')} alt="مكتب تنفيذي حديث" className="page-banner-img" />
        <div className="container page-banner-content">
          <span className="eyebrow">المميزات والحلول</span>
          <h1>كل الأدوات التي يحتاجها مكتبك في نظام واحد</h1>
          <p>مصمم بدقة لتبسيط إدارة العقارات، رفع نسبة التحصيل، وتقديم تجربة شفافة للملاك والمستأجرين.</p>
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
            <span className="section-kicker">ملخص القدرات التقنية</span>
            <h2>بنية قوية جاهزة للتوسع</h2>
          </div>
          <div className="grid-3">
            {[
              { icon: Shield, title: 'صلاحيات RBAC معزولة', desc: 'حماية كل مسار API على السيرفر بـ JWT بحيث لا يرى كل دور إلا بياناته فقط.' },
              { icon: FileText, title: 'طباعة إيصالات وكشوف', desc: 'تنسيق طباعة احترافي لإيصالات القبض وكشوف حساب الملاك بصيغة PDF.' },
              { icon: Wallet, title: 'طرق دفع مرنة', desc: 'تسجيل نقدي، تحويل بنكي، إنستاباي أو بطاقة مع حفظ رقم المرجع.' },
              { icon: MessageCircle, title: 'تكامل واتساب سريع', desc: 'روابط جاهزة برسائل تلقائية لتذكير الإيجار أو تجديد العقود.' },
              { icon: Wrench, title: 'إدارة الصيانة', desc: 'ربط كل طلب صيانة بوحدة وتكلفة وطرف متحمّل للمصروف.' },
              { icon: BarChart3, title: 'رسوم بيانية تفاعلية', desc: 'متابعة التحصيل مقابل المتأخرات لآخر 6 أشهر لحظة بلحظة.' },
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
              <span>جرّب كل المميزات الآن</span>
              <ArrowLeft size={18} />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
