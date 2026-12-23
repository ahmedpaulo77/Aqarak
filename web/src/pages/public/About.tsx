import { Link } from 'react-router-dom'
import { Target, ShieldCheck, Layers, ArrowLeft, ArrowRight } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { Reveal, CountUp } from '../../components/Motion'
import { useLang } from '../../context/LangContext'
import { assetUrl } from '../../lib/publicData'

export function About() {
  const { tr, isEn } = useLang()
  const Arrow = isEn ? ArrowRight : ArrowLeft

  return (
    <PublicLayout>
      <section className="page-banner">
        <img src={assetUrl('images/hero-tower.jpg')} alt="Modern residential tower" className="page-banner-img" />
        <div className="container page-banner-content">
          <span className="eyebrow">{tr('عن نظام عقارك', 'About Aqarak')}</span>
          <h1>{tr('صُمم ليجعل إدارة العقارات واضحة، دقيقة، ومربحة', 'Built to make property management clear, accurate, and profitable')}</h1>
          <p>{tr(
            'نجمع بين بساطة الواجهة وقوة الأنظمة المالية حتى يركز مالك العقار ومدير المكتب على تنمية المحفظة بدلاً من الجداول اليدوية.',
            'Combining a calm interface with strong relational accounting so landlords and offices can focus on growing their portfolios.'
          )}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split-row">
          <Reveal direction="right">
            <span className="section-kicker">{tr('القصة والهدف', 'Our Mission')}</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', fontWeight: 900, marginBottom: '0.85rem' }}>
              {tr('لماذا بنينا «عقارك»؟', 'Why we built Aqarak')}
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              {tr(
                'أغلب ملاك العمارات والمكاتب العقارية في مصر والخليج يعتمدون على مزيج مرهق من ملفات إكسيل ومحادثات واتساب ودفاتر ورقية. النتيجة المعتادة: دفعات متأخرة لا تُكتشف إلا متأخراً، ومصروفات صيانة غير واضحة عند تسوية حساب المالك.',
                'Most landlords and brokerage offices rely on scattered spreadsheets, WhatsApp threads, and paper ledgers — leading to late rent discoveries and messy owner payout settlements.'
              )}
            </p>
            <p style={{ color: 'var(--text-muted)' }}>
              {tr(
                '«عقارك» يعيد بناء هذه الدورة بالكامل في نظام واحد سريع ومترابط يضع الأرقام الدقيقة أمام كل طرف في الوقت المناسب.',
                'Aqarak unifies the entire cycle inside one fast, role-scoped platform that keeps accurate numbers in front of every stakeholder.'
              )}
            </p>
          </Reveal>
          <Reveal direction="left" delay={100}>
            <div className="split-img">
              <img src={assetUrl('images/architect-desk.jpg')} alt="Architectural blueprints and brass keys" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container grid-4" style={{ textAlign: 'center' }}>
          {[
            { num: 120, suffix: '+', label: tr('وحدة عقارية في النماذج', 'Sample managed units') },
            { num: 96, suffix: '%', label: tr('متوسط نسبة التحصيل', 'Average collection rate') },
            { num: 3, suffix: '', label: tr('بوابات بصلاحيات منفصلة', 'Role-scoped portals') },
            { num: 100, suffix: '%', label: tr('دعم عربي وإنجليزي + وضع داكن', 'AR/EN bilingual + dark mode') },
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
              { icon: Target, title: tr('الوضوح المالي أولاً', 'Financial Clarity First'), desc: tr('كل دفعة، عمولة، ومصروف صيانة موثق بحالته وتاريخه وطريقة سداده.', 'Every payment, commission, and maintenance expense is tracked with status, date, and method.') },
              { icon: ShieldCheck, title: tr('أمان وصلاحيات صارمة', 'Strict Security & RBAC'), desc: tr('عزل كامل لبيانات الملاك والمستأجرين عبر JWT و RBAC على السيرفر.', 'Full tenant and owner data isolation enforced server-side with JWT & RBAC.') },
              { icon: Layers, title: tr('بنية قابلة للتوسع', 'Built to Scale'), desc: tr('مبني بـ React و TypeScript و Node.js و Prisma و PostgreSQL ليكون سهل التطوير والربط مستقبلاً.', 'Powered by React, TypeScript, Node.js, Prisma, and PostgreSQL for long-term maintainability.') },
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
              <h3 style={{ marginBottom: '0.25rem' }}>{tr('جاهز لتجربة النسخة الحية؟', 'Ready to try the live demo?')}</h3>
              <p className="muted">{tr('ادخل الآن باستخدام أي دور من الأدوار الثلاثة وشاهد النظام يعمل فعلياً.', 'Jump in with any of the three roles and test the full system live.')}</p>
            </div>
            <Link to="/login" className="btn btn-primary">
              <span>{tr('جرّب النسخة التجريبية', 'Open Live Demo')}</span>
              <Arrow size={16} />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
