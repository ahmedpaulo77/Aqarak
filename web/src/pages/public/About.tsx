import { Link } from 'react-router-dom'
import { Target, ShieldCheck, Layers, ArrowLeft } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { Reveal, CountUp } from '../../components/Motion'
import { assetUrl } from '../../lib/publicData'

export function About() {
  return (
    <PublicLayout>
      <section className="page-banner">
        <img src={assetUrl('images/hero-tower.jpg')} alt="برج عقاري حديث" className="page-banner-img" />
        <div className="container page-banner-content">
          <span className="eyebrow">عن نظام عقارك</span>
          <h1>صُمم ليجعل إدارة العقارات واضحة، دقيقة، ومربحة</h1>
          <p>نجمع بين بساطة الواجهة العربية وقوة الأنظمة المالية حتى يركز مالك العقار ومدير المكتب على تنمية المحفظة بدلاً من الجداول اليدوية.</p>
        </div>
      </section>

      <section className="section">
        <div className="container split-row">
          <Reveal direction="right">
            <span className="section-kicker">القصة والهدف</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', fontWeight: 900, marginBottom: '0.85rem' }}>
              لماذا بنينا «عقارك»؟
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              أغلب ملاك العمارات والمكاتب العقارية في مصر والخليج يعتمدون على مزيج مرهق من ملفات إكسيل ومحادثات واتساب ودفاتر ورقية. النتيجة المعتادة: دفعات متأخرة لا تُكتشف إلا متأخراً، ومصروفات صيانة غير واضحة عند تسوية حساب المالك.
            </p>
            <p style={{ color: 'var(--text-muted)' }}>
              «عقارك» يعيد بناء هذه الدورة بالكامل في نظام واحد سريع ومترابط يضع الأرقام الدقيقة أمام كل طرف في الوقت المناسب.
            </p>
          </Reveal>
          <Reveal direction="left" delay={100}>
            <div className="split-img">
              <img src={assetUrl('images/architect-desk.jpg')} alt="مخططات معمارية ومفاتيح عقارية" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container grid-4" style={{ textAlign: 'center' }}>
          {[
            { num: 120, suffix: '+', label: 'وحدة عقارية في النماذج' },
            { num: 96, suffix: '%', label: 'متوسط نسبة التحصيل' },
            { num: 3, suffix: '', label: 'بوابات بصلاحيات منفصلة' },
            { num: 100, suffix: '%', label: 'دعم عربي RTL ووضع داكن' },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80}>
              <div>
                <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#e89b72' }}>
                  <CountUp to={stat.num} suffix={stat.suffix} />
                </div>
                <div style={{ fontSize: '0.9rem', color: 'rgba(248,245,239,0.75)' }}>{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
            {[
              { icon: Target, title: 'الوضوح المالي أولاً', desc: 'كل دفعة، عمولة، ومصروف صيانة موثق بحالته وتاريخه وطريقة سداده.' },
              { icon: ShieldCheck, title: 'أمان وصلاحيات صارمة', desc: 'عزل كامل لبيانات الملاك والمستأجرين عبر JWT و RBAC على السيرفر.' },
              { icon: Layers, title: 'بنية قابلة للتوسع', desc: 'مبني بـ React و TypeScript و Node.js و Prisma ليكون سهل التطوير والربط مستقبلاً.' },
            ].map((v, i) => {
              const Icon = v.icon
              return (
                <Reveal key={v.title} delay={i * 90}>
                  <div className="card card-hover" style={{ height: '100%' }}>
                    <div className="feature-icon"><Icon size={22} /></div>
                    <h3>{v.title}</h3>
                    <p className="muted">{v.desc}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div className="card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', padding: '1.75rem' }}>
            <div>
              <h3 style={{ marginBottom: '0.25rem' }}>جاهز لتجربة النسخة الحية؟</h3>
              <p className="muted">ادخل الآن باستخدام أي دور من الأدوار الثلاثة وشاهد النظام يعمل فعلياً.</p>
            </div>
            <Link to="/login" className="btn btn-primary">
              <span>جرّب النسخة التجريبية</span>
              <ArrowLeft size={16} />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
