import { Link } from 'react-router-dom'
import {
  ArrowLeft,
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
import { assetUrl, DISTRICTS_MARQUEE, SHOWCASE_PROPERTIES, TESTIMONIALS } from '../../lib/publicData'

export function Home() {
  const featured = SHOWCASE_PROPERTIES.slice(0, 3)

  return (
    <PublicLayout>
      {/* Cinematic Architectural Hero */}
      <section className="cine-hero">
        <img src={assetUrl('images/hero-tower.jpg')} alt="برج سكني حديث في التجمع الخامس وقت الغروب" className="hero-bg-img" />
        <div className="hero-overlay" />
        <div className="container cine-hero-grid">
          <div>
            <Reveal delay={60}>
              <div className="eyebrow">
                <ShieldCheck size={15} />
                <span>إدارة أملاك بمستوى معماري</span>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <h1>
                أدر عماراتك، عقودك، و<span>تحصيل الإيجارات</span> بثقة ووضوح تام
              </h1>
            </Reveal>
            <Reveal delay={220}>
              <p className="lead">
                «عقارك» يحوّل إدارة العقارات المؤجرة من دفاتر وجداول مبعثرة إلى منصة رقمية واحدة
                تربط مدير المكتب، المالك، والمستأجر في تجربة راقية وسهلة.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="hero-cta-row">
                <Link to="/login" className="btn btn-primary btn-lg">
                  <span>جرّب النسخة التجريبية</span>
                  <ArrowLeft size={18} />
                </Link>
                <Link to="/properties" className="btn btn-outline-light btn-lg">
                  استعرض العقارات
                </Link>
              </div>
            </Reveal>
            <Reveal delay={380}>
              <div className="hero-stat-strip">
                <div>
                  <strong><CountUp to={120} prefix="+" /></strong>
                  <span>وحدة تحت الإدارة</span>
                </div>
                <div>
                  <strong><CountUp to={96} suffix="%" /></strong>
                  <span>نسبة انتظام التحصيل</span>
                </div>
                <div>
                  <strong><CountUp to={3} /></strong>
                  <span>بوابات بصلاحيات مستقلة</span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={280} direction="left">
            <div className="float-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.12)', paddingBottom: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.9rem' }}>
                  <Building2 size={18} color="#e89b72" />
                  <span>ملخص محفظة أكتوبر</span>
                </div>
                <span className="badge badge-gold">مباشر</span>
              </div>
              <div className="float-kpi-grid">
                <div className="float-kpi">
                  <small>إجمالي المحصّل</small>
                  <strong style={{ color: '#4ade80' }}>685,000 ج.م</strong>
                </div>
                <div className="float-kpi">
                  <small>نسبة الإشغال</small>
                  <strong>89%</strong>
                </div>
                <div className="float-kpi">
                  <small>متأخرات للمتابعة</small>
                  <strong style={{ color: '#fb7185' }}>31,500 ج.م</strong>
                </div>
                <div className="float-kpi">
                  <small>صافي أرباح الملاك</small>
                  <strong style={{ color: '#e89b72' }}>612,400 ج.م</strong>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', color: 'rgba(248,245,239,0.72)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <TrendingUp size={15} color="#4ade80" /> ارتفاع التحصيل بنسبة 14%
                </span>
                <Link to="/login" style={{ color: '#e89b72', fontWeight: 700 }}>افتح اللوحة ←</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Districts Marquee */}
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[...DISTRICTS_MARQUEE, ...DISTRICTS_MARQUEE].map((d, i) => (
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
              <span className="section-kicker">نماذج من المحفظة العقارية</span>
              <h2>عقارات مدارة بأرقام واضحة وصافية</h2>
              <p>استعرض أمثلة للعمارات السكنية، الإدارية والتجارية وكيف يتابع «عقارك» إشغالها وعائدها الشهري.</p>
            </div>
          </Reveal>

          <div className="grid-3">
            {featured.map((prop, i) => (
              <Reveal key={prop.id} delay={i * 90}>
                <article className="prop-card">
                  <div className="prop-card-img">
                    <img src={assetUrl(prop.image)} alt={prop.name} />
                    <span className={`badge prop-card-badge ${prop.status === 'مؤجر بالكامل' ? 'badge-success' : 'badge-warning'}`}>
                      {prop.status}
                    </span>
                  </div>
                  <div className="prop-card-body">
                    <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 700 }}>{prop.type}</div>
                    <h3 style={{ margin: 0 }}>{prop.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      <MapPin size={14} />
                      <span>{prop.city} — {prop.district}</span>
                    </div>
                    <div className="prop-meta">
                      <span><strong>{prop.unitsCount}</strong> وحدة · إشغال <strong>{prop.occupancy}%</strong></span>
                      <strong style={{ color: 'var(--primary)' }}>{prop.rentRange.split('–')[0].trim()}+</strong>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
              <Link to="/properties" className="btn btn-dark btn-lg">
                <span>عرض جميع العقارات</span>
                <ArrowLeft size={17} />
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
              <img src={assetUrl('images/interior-living.jpg')} alt="تصميم داخلي فاخر لشقة حديثة" />
            </div>
          </Reveal>
          <Reveal direction="left" delay={120}>
            <span className="section-kicker">أتمتة العمليات اليومية</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.7vw, 2.25rem)', fontWeight: 900, marginBottom: '0.85rem', lineHeight: 1.3 }}>
              من توقيع العقد وحتى كشف حساب المالك — بدون ورقة واحدة
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.35rem' }}>
              صُمم «عقارك» ليكون العمود الفقري لأي مكتب عقاري أو مالك عمارات يبحث عن الدقة والشفافية وسرعة التحصيل.
            </p>
            <ul className="check-list" style={{ marginTop: 0 }}>
              <li><CheckCircle2 size={18} color="var(--primary)" /> توليد جدول الأقساط الشهرية تلقائياً فور حفظ العقد</li>
              <li><CheckCircle2 size={18} color="var(--primary)" /> رسائل واتساب جاهزة لتذكير المتأخرين بضغطة واحدة</li>
              <li><CheckCircle2 size={18} color="var(--primary)" /> خصم تكلفة الصيانة وعمولة المكتب تلقائياً من صافي المالك</li>
            </ul>
            <Link to="/features" className="btn btn-primary">
              <span>اكتشف كل المميزات</span>
              <ArrowLeft size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="section-kicker">3 بوابات متكاملة</span>
              <h2>تجربة مخصصة لكل طرف في العملية العقارية</h2>
            </div>
          </Reveal>
          <div className="grid-3">
            {[
              { icon: FileText, title: 'بوابة مدير المكتب', desc: 'تحكم كامل في العمارات، الوحدات، العقود، مراجعة إيصالات الدفع، الصيانة والتقارير المالية.' },
              { icon: Wallet, title: 'بوابة مالك العقار', desc: 'متابعة شفافة لعماراته فقط: الإيجار المحصّل، المتأخرات، المصروفات وكشف الحساب الشهري.' },
              { icon: Wrench, title: 'بوابة المستأجر', desc: 'الاطلاع على العقد والدفعات، رفع إشعار تحويل الإيجار، وفتح طلبات صيانة ومتابعة حالتها.' },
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
              <span className="section-kicker">آراء العملاء</span>
              <h2>ثقة ملاك العقارات ومديري الأملاك</h2>
            </div>
          </Reveal>
          <div className="grid-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 90}>
                <div className="card card-hover" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  <Quote size={26} color="var(--gold)" />
                  <p style={{ color: 'var(--text)', fontSize: '0.95rem', flex: 1 }}>«{t.quote}»</p>
                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.8rem' }}>
                    <strong style={{ display: 'block' }}>{t.name}</strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.role}</span>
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
            <span className="eyebrow" style={{ marginBottom: '1rem' }}>جاهز للتجربة؟</span>
            <h2 style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.7rem)', fontWeight: 900, marginBottom: '0.9rem' }}>
              ابدأ الآن وجرّب الـ 3 لوحات ببيانات واقعية
            </h2>
            <p style={{ color: 'rgba(248,245,239,0.75)', marginBottom: '1.75rem' }}>
              سواء كنت مالك عمارة أو تدير محفظة عقارية لشركتك، يمكنك تجربة النظام بالكامل في أقل من دقيقة.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/login" className="btn btn-primary btn-lg">
                <span>دخول للنسخة التجريبية</span>
                <ArrowLeft size={18} />
              </Link>
              <Link to="/contact" className="btn btn-outline-light btn-lg">
                احجز عرضاً مباشراً
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  )
}
