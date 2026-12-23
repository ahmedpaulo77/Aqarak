import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Building2, CheckCircle2, X, ArrowLeft } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { Reveal } from '../../components/Motion'
import { assetUrl, SHOWCASE_PROPERTIES, ShowcaseProperty } from '../../lib/publicData'

export function PropertiesShowcase() {
  const [typeFilter, setTypeFilter] = useState<string>('الكل')
  const [cityFilter, setCityFilter] = useState<string>('الكل')
  const [selected, setSelected] = useState<ShowcaseProperty | null>(null)

  const types = ['الكل', 'سكني', 'إداري وتجاري', 'فيلات']
  const cities = ['الكل', 'القاهرة', 'الجيزة', 'الرياض']

  const filtered = SHOWCASE_PROPERTIES.filter(
    (p) => (typeFilter === 'الكل' || p.type === typeFilter) && (cityFilter === 'الكل' || p.city === cityFilter)
  )

  return (
    <PublicLayout>
      <section className="page-banner">
        <img src={assetUrl('images/villa-courtyard.jpg')} alt="فيلا عصرية فاخرة" className="page-banner-img" />
        <div className="container page-banner-content">
          <span className="eyebrow">نماذج العقارات المدارة</span>
          <h1>استكشف محفظة عقارية متنوعة</h1>
          <p>مبانٍ سكنية، مكاتب إدارية، محلات تجارية وفيلات — كلها متصلة بنظام تحصيل وعقود وصيانة موحّد.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem', alignItems: 'center' }}>
            <div className="tabs">
              {types.map((t) => (
                <button key={t} className={`tab ${typeFilter === t ? 'active' : ''}`} onClick={() => setTypeFilter(t)}>
                  {t}
                </button>
              ))}
            </div>
            <select className="select" style={{ width: 180 }} value={cityFilter} onChange={(e) => setCityFilter(e.target.value)}>
              {cities.map((c) => <option key={c} value={c}>{c === 'الكل' ? 'كل المدن' : c}</option>)}
            </select>
          </div>

          <div className="grid-3">
            {filtered.map((prop, i) => (
              <Reveal key={prop.id} delay={i * 70}>
                <article className="prop-card" style={{ height: '100%' }}>
                  <div className="prop-card-img">
                    <img src={assetUrl(prop.image)} alt={prop.name} />
                    <span className={`badge prop-card-badge ${prop.status === 'مؤجر بالكامل' ? 'badge-success' : prop.status === 'متاح وحدات' ? 'badge-warning' : 'badge-info'}`}>
                      {prop.status}
                    </span>
                  </div>
                  <div className="prop-card-body">
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)' }}>{prop.type}</span>
                    <h3 style={{ margin: 0 }}>{prop.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', fontSize: '0.84rem' }}>
                      <MapPin size={14} />
                      <span>{prop.city} — {prop.district}</span>
                    </div>
                    <p className="muted" style={{ fontSize: '0.86rem' }}>{prop.description}</p>
                    <div className="prop-meta">
                      <span>{prop.unitsCount} وحدة · إشغال {prop.occupancy}%</span>
                      <button className="btn btn-outline btn-sm" onClick={() => setSelected(prop)}>التفاصيل</button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="card empty-state">لا توجد عقارات مطابقة لهذا الفلتر حالياً.</div>
          )}
        </div>
      </section>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ position: 'relative', height: 240 }}>
              <img src={assetUrl(selected.image)} alt={selected.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <button
                className="btn btn-light btn-sm"
                onClick={() => setSelected(null)}
                style={{ position: 'absolute', top: '1rem', left: '1rem' }}
              >
                <X size={16} />
              </button>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h2 style={{ fontWeight: 900, margin: 0 }}>{selected.name}</h2>
                <span className="badge badge-warning">{selected.status}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                <Building2 size={15} />
                <span>{selected.city} — {selected.district} · مساحات {selected.areaRange}</span>
              </div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.1rem' }}>{selected.description}</p>
              <div className="grid-2" style={{ marginBottom: '1.1rem' }}>
                <div className="preview-kpi">
                  <small>نطاق الإيجار الشهري</small>
                  <strong style={{ color: 'var(--primary)' }}>{selected.rentRange}</strong>
                </div>
                <div className="preview-kpi">
                  <small>العائد الشهري المتوقع</small>
                  <strong>{selected.monthlyRevenue.toLocaleString('en-US')} ج.م</strong>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1.25rem' }}>
                {selected.highlights.map((h) => (
                  <div key={h} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.86rem' }}>
                    <CheckCircle2 size={15} color="var(--success)" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'flex-end' }}>
                <button className="btn btn-outline" onClick={() => setSelected(null)}>إغلاق</button>
                <Link to="/login" className="btn btn-primary">
                  <span>إدارة داخل اللوحة</span>
                  <ArrowLeft size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </PublicLayout>
  )
}
