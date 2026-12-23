import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  MapPin,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  Quote,
  Wallet,
  Wrench,
  FileText,
} from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { Reveal, CountUp } from '../../components/Motion'
import { useLang } from '../../context/LangContext'
import { assetUrl, DISTRICTS_MARQUEE, DISTRICTS_MARQUEE_EN, SHOWCASE_PROPERTIES, TESTIMONIALS } from '../../lib/publicData'

export function Home() {
  const { tr, isEn } = useLang()
  const featured = SHOWCASE_PROPERTIES.slice(0, 3)
  const Arrow = isEn ? ArrowRight : ArrowLeft

  return (
    <PublicLayout>
      {/* Cinematic Architectural Hero */}
      <section className="cine-hero">
        <img src={assetUrl('images/hero-tower.jpg')} alt={tr('برج سكني حديث في التجمع الخامس وقت الغروب', 'Modern luxury residential tower at sunset')} className="hero-bg-img" />
        <div className="hero-overlay" />
        <div className="container cine-hero-grid">
          <div>
            <Reveal delay={60}>
              <div className="eyebrow">
                <ShieldCheck size={15} />
                <span>{tr('إدارة أملاك بمستوى معماري', 'Architectural-Grade Property Management')}</span>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <h1>
                {isEn ? (
                  <>Manage buildings, leases &amp; <span>rent collection</span> with total clarity</>
                ) : (
                  <>أدر عماراتك، عقودك، و<span>تحصيل الإيجارات</span> بثقة ووضوح تام</>
                )}
              </h1>
            </Reveal>
            <Reveal delay={220}>
              <p className="lead">
                {tr(
                  '«عقارك» يحوّل إدارة العقارات المؤجرة من دفاتر وجداول مبعثرة إلى منصة رقمية واحدة تربط مدير المكتب، المالك، والمستأجر في تجربة راقية وسهلة.',
                  'Aqarak turns rental property management from scattered spreadsheets into one platform connecting office admins, property owners, and tenants.'
                )}
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="hero-cta-row">
                <Link to="/login" className="btn btn-primary btn-lg">
                  <span>{tr('جرّب النسخة التجريبية', 'Try Live Demo')}</span>
                  <Arrow size={18} />
                </Link>
                <Link to="/properties" className="btn btn-outline-light btn-lg">
                  {tr('استعرض العقارات', 'Explore Properties')}
                </Link>
              </div>
            </Reveal>
            <Reveal delay={380}>
              <div className="hero-stat-strip">
                <div>
                  <strong><CountUp to={120} prefix="+" /></strong>
                  <span>{tr('وحدة تحت الإدارة', 'Units managed')}</span>
                </div>
                <div>
                  <strong><CountUp to={96} suffix="%" /></strong>
                  <span>{tr('نسبة انتظام التحصيل', 'On-time collection')}</span>
                </div>
                <div>
                  <strong><CountUp to={3} /></strong>
                  <span>{tr('بوابات بصلاحيات مستقلة', 'Role-scoped portals')}</span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={280} direction={isEn ? 'right' : 'left'}>
            <div className="float-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.12)', paddingBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.9rem' }}>
                  <Building2 size={18} color="#e89b72" />
                  <span>{tr('ملخص محفظة أكتوبر', 'Portfolio Summary')}</span>
                </div>
                <span className="badge badge-gold">{tr('مباشر', 'Live')}</span>
              </div>
              <div className="float-kpi-grid">
                <div className="float-kpi">
                  <small>{tr('إجمالي المحصّل', 'Collected')}</small>
                  <strong style={{ color: '#4ade80' }}>685,000 {tr('ج.م', 'EGP')}</strong>
                </div>
                <div className="float-kpi">
                  <small>{tr('نسبة الإشغال', 'Occupancy')}</small>
                  <strong>89%</strong>
                </div>
                <div className="float-kpi">
                  <small>{tr('متأخرات للمتابعة', 'Overdue')}</small>
                  <strong style={{ color: '#fb7185' }}>31,500 {tr('ج.م', 'EGP')}</strong>
                </div>
                <div className="float-kpi">
                  <small>{tr('صافي أرباح الملاك', 'Owner Net Payout')}</small>
                  <strong style={{ color: '#e89b72' }}>612,400 {tr('ج.م', 'EGP')}</strong>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', color: 'rgba(248,245,239,0.72)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <TrendingUp size={15} color="#4ade80" /> {tr('ارتفاع التحصيل بنسبة 14%', 'Collection up 14%')}
                </span>
                <Link to="/login" style={{ color: '#e89b72', fontWeight: 700 }}>{tr('افتح اللوحة ←', 'Open App →')}</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Districts Marquee */}
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[...(isEn ? DISTRICTS_MARQUEE_EN : DISTRICTS_MARQUEE), ...(isEn ? DISTRICTS_MARQUEE_EN : DISTRICTS_MARQUEE)].map((d, i) => (
            <span className="marquee-item" key={`${d}-${i}`}>
              <i className="marquee-dot" />
              <span>{d}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Featured Managed Properties */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="section-kicker">{tr('نماذج من المحفظة العقارية', 'Featured Portfolio')}</span>
              <h2>{tr('عقارات مدارة بأرقام واضحة وصافية', 'Managed properties with transparent numbers')}</h2>
              <p>{tr(
                'استعرض أمثلة للعمارات السكنية، الإدارية والتجارية وكيف يتابع «عقارك» إشغالها وعائدها الشهري.',
                'Sample residential, office, and retail buildings tracked end-to-end inside Aqarak.'
              )}</p>
            </div>
          </Reveal>

          <div className="grid-3">
            {featured.map((prop, i) => (
              <Reveal key={prop.id} delay={i * 90}>
                <article className="prop-card">
                  <div className="prop-card-img">
                    <img src={assetUrl(prop.image)} alt={isEn ? prop.nameEn : prop.name} />
                    <span className={`badge prop-card-badge ${prop.status === 'مؤجر بالكامل' ? 'badge-success' : 'badge-warning'}`}>
                      {isEn ? prop.statusEn : prop.status}
                    </span>
                  </div>
                  <div className="prop-card-body">
                    <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 700 }}>{isEn ? prop.typeEn : prop.type}</div>
                    <h3 style={{ margin: 0 }}>{isEn ? prop.nameEn : prop.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      <MapPin size={14} />
                      <span>{isEn ? `${prop.cityEn} — ${prop.districtEn}` : `${prop.city} — ${prop.district}`}</span>
                    </div>
                    <div className="prop-meta">
                      <span><strong>{prop.unitsCount}</strong> {tr('وحدة', 'units')} · {tr('إشغال', 'Occ.')} <strong>{prop.occupancy}%</strong></span>
                      <strong style={{ color: 'var(--primary)' }}>{(isEn ? prop.rentRangeEn : prop.rentRange).split('–')[0].trim()}+</strong>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
              <Link to="/properties" className="btn btn-dark btn-lg">
                <span>{tr('عرض جميع العقارات', 'View All Properties')}</span>
                <Arrow size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Editorial Split Showcase */}
      <section className="section section-alt">
        <div className="container split-row">
          <Reveal direction="right">
            <div className="split-img">
              <img src={assetUrl('images/interior-living.jpg')} alt="Modern apartment interior" />
            </div>
          </Reveal>
          <Reveal direction="left" delay={120}>
            <span className="section-kicker">{tr('أتمتة العمليات اليومية', 'Workflow Automation')}</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.7vw, 2.25rem)', fontWeight: 900, marginBottom: '0.85rem', lineHeight: 1.3 }}>
              {tr(
                'من توقيع العقد وحتى كشف حساب المالك — بدون ورقة واحدة',
                'From signing the lease to the owner payout statement — zero paperwork'
              )}
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.35rem' }}>
              {tr(
                'صُمم «عقارك» ليكون العمود الفقري لأي مكتب عقاري أو مالك عمارات يبحث عن الدقة والشفافية وسرعة التحصيل.',
                'Built as the operational backbone for brokerage offices and landlords who care about speed, accuracy, and trust.'
              )}
            </p>
            <ul className="check-list" style={{ marginTop: 0 }}>
              <li><CheckCircle2 size={18} color="var(--primary)" /> {tr('توليد جدول الأقساط الشهرية تلقائياً فور حفظ العقد', 'Auto-generate monthly payment schedules inside a DB transaction')}</li>
              <li><CheckCircle2 size={18} color="var(--primary)" /> {tr('رسائل واتساب جاهزة لتذكير المتأخرين بضغطة واحدة', 'One-click WhatsApp reminders for overdue rent')}</li>
              <li><CheckCircle2 size={18} color="var(--primary)" /> {tr('خصم تكلفة الصيانة وعمولة المكتب تلقائياً من صافي المالك', 'Auto-deduct maintenance and office commission from owner payout')}</li>
            </ul>
            <Link to="/features" className="btn btn-primary">
              <span>{tr('اكتشف كل المميزات', 'Explore Features')}</span>
              <Arrow size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="section-kicker">{tr('3 بوابات متكاملة', '3 Integrated Portals')}</span>
              <h2>{tr('تجربة مخصصة لكل طرف في العملية العقارية', 'A tailored experience for every role')}</h2>
            </div>
          </Reveal>
          <div className="grid-3">
            {[
              {
                icon: FileText,
                title: tr('بوابة مدير المكتب', 'Admin Portal'),
                desc: tr('تحكم كامل في العمارات، الوحدات، العقود، مراجعة إيصالات الدفع، الصيانة والتقارير المالية.', 'Full control over buildings, units, leases, receipt approvals, maintenance, and financial reports.'),
              },
              {
                icon: Wallet,
                title: tr('بوابة مالك العقار', 'Owner Portal'),
                desc: tr('متابعة شفافة لعماراته فقط: الإيجار المحصّل، المتأخرات، المصروفات وكشف الحساب الشهري.', 'Scoped strictly to their own buildings: collected rent, overdue balances, costs, and monthly statements.'),
              },
              {
                icon: Wrench,
                title: tr('بوابة المستأجر', 'Tenant Portal'),
                desc: tr('الاطلاع على العقد والدفعات، رفع إشعار تحويل الإيجار، وفتح طلبات صيانة ومتابعة حالتها.', 'View active lease, submit payment transfer references, and open tracked maintenance requests.'),
              },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={idx * 90}>
                  <div className="card card-hover" style={{ height: '100%' }}>
                    <div className="feature-icon"><Icon size={22} /></div>
                    <h3>{item.title}</h3>
                    <p className="muted">{item.desc}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="section-kicker">{tr('آراء العملاء', 'Testimonials')}</span>
              <h2>{tr('ثقة ملاك العقارات ومديري الأملاك', 'Trusted by landlords & property managers')}</h2>
            </div>
          </Reveal>
          <div className="grid-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 90}>
                <div className="card card-hover" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  <Quote size={26} color="var(--gold)" />
                  <p style={{ color: 'var(--text)', fontSize: '0.95rem', flex: 1 }}>«{isEn ? t.quoteEn : t.quote}»</p>
                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.8rem' }}>
                    <strong style={{ display: 'block' }}>{isEn ? t.nameEn : t.name}</strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{isEn ? t.roleEn : t.role}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Closing CTA */}
      <section className="section section-dark">
        <div className="container" style={{ textAlign: 'center', maxWidth: 720 }}>
          <Reveal>
            <span className="eyebrow" style={{ marginBottom: '1rem' }}>{tr('جاهز للتجربة؟', 'Ready to try?')}</span>
            <h2 style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.7rem)', fontWeight: 900, marginBottom: '0.9rem' }}>
              {tr('ابدأ الآن وجرّب الـ 3 لوحات ببيانات واقعية', 'Test all 3 portals with realistic sample data')}
            </h2>
            <p style={{ color: 'rgba(248,245,239,0.75)', marginBottom: '1.75rem' }}>
              {tr(
                'سواء كنت مالك عمارة أو تدير محفظة عقارية لشركتك، يمكنك تجربة النظام بالكامل في أقل من دقيقة.',
                'Whether you own one building or manage a full portfolio, explore the entire workflow in under a minute.'
              )}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/login" className="btn btn-primary btn-lg">
                <span>{tr('دخول للنسخة التجريبية', 'Open Live Demo')}</span>
                <Arrow size={18} />
              </Link>
              <Link to="/contact" className="btn btn-outline-light btn-lg">
                {tr('احجز عرضاً مباشراً', 'Request a Custom Copy')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  )
}
