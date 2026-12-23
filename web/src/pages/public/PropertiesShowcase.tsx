import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Building2, CheckCircle2, X, ArrowLeft, ArrowRight } from 'lucide-react'
import { PublicLayout } from '../../components/PublicLayout'
import { Reveal } from '../../components/Motion'
import { useLang } from '../../context/LangContext'
import { assetUrl, SHOWCASE_PROPERTIES, ShowcaseProperty } from '../../lib/publicData'

export function PropertiesShowcase() {
  const { tr, isEn } = useLang()
  const Arrow = isEn ? ArrowRight : ArrowLeft
  const [typeFilter, setTypeFilter] = useState<string>('ALL')
  const [cityFilter, setCityFilter] = useState<string>('ALL')
  const [selected, setSelected] = useState<ShowcaseProperty | null>(null)

  const types = [
    { key: 'ALL', label: tr('الكل', 'All') },
    { key: 'سكني', label: tr('سكني', 'Residential') },
    { key: 'إداري وتجاري', label: tr('إداري وتجاري', 'Commercial & Office') },
    { key: 'فيلات', label: tr('فيلات', 'Villas') },
  ]
  const cities = [
    { key: 'ALL', label: tr('كل المدن', 'All Cities') },
    { key: 'القاهرة', label: tr('القاهرة', 'Cairo') },
    { key: 'الجيزة', label: tr('الجيزة', 'Giza') },
    { key: 'الرياض', label: tr('الرياض', 'Riyadh') },
  ]

  const filtered = SHOWCASE_PROPERTIES.filter(
    (p) => (typeFilter === 'ALL' || p.type === typeFilter) && (cityFilter === 'ALL' || p.city === cityFilter)
  )

  return (
    <PublicLayout>
      <section className="page-banner">
        <img src={assetUrl('images/villa-courtyard.jpg')} alt="Modern villa courtyard" className="page-banner-img" />
        <div className="container page-banner-content">
          <span className="eyebrow">{tr('نماذج العقارات المدارة', 'Managed Portfolio Showcase')}</span>
          <h1>{tr('استكشف محفظة عقارية متنوعة', 'Explore a diverse managed portfolio')}</h1>
          <p>{tr(
            'مبانٍ سكنية، مكاتب إدارية، محلات تجارية وفيلات — كلها متصلة بنظام تحصيل وعقود وصيانة موحّد.',
            'Residential towers, offices, retail plazas, and villas — all unified under one lease, collection, and maintenance engine.'
          )}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem', alignItems: 'center' }}>
            <div className="tabs">
              {types.map((t) => (
                <button key={t.key} className={`tab ${typeFilter === t.key ? 'active' : ''}`} onClick={() => setTypeFilter(t.key)}>
                  {t.label}
                </button>
              ))}
            </div>
            <select className="select" style={{ width: 190 }} value={cityFilter} onChange={(e) => setCityFilter(e.target.value)}>
              {cities.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
            </select>
          </div>

          <div className="grid-3">
            {filtered.map((prop, i) => (
              <Reveal key={prop.id} delay={i * 70}>
                <article className="prop-card" style={{ height: '100%' }}>
                  <div className="prop-card-img">
                    <img src={assetUrl(prop.image)} alt={isEn ? prop.nameEn : prop.name} />
                    <span className={`badge prop-card-badge ${prop.status === 'مؤجر بالكامل' ? 'badge-success' : prop.status === 'متاح وحدات' ? 'badge-warning' : 'badge-info'}`}>
                      {isEn ? prop.statusEn : prop.status}
                    </span>
                  </div>
                  <div className="prop-card-body">
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)' }}>{isEn ? prop.typeEn : prop.type}</span>
                    <h3 style={{ margin: 0 }}>{isEn ? prop.nameEn : prop.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', fontSize: '0.84rem' }}>
                      <MapPin size={14} />
                      <span>{isEn ? `${prop.cityEn} — ${prop.districtEn}` : `${prop.city} — ${prop.district}`}</span>
                    </div>
                    <p className="muted" style={{ fontSize: '0.86rem' }}>{isEn ? prop.descriptionEn : prop.description}</p>
                    <div className="prop-meta">
                      <span>{prop.unitsCount} {tr('وحدة', 'units')} · {tr('إشغال', 'Occ.')} {prop.occupancy}%</span>
                      <button className="btn btn-outline btn-sm" onClick={() => setSelected(prop)}>{tr('التفاصيل', 'Details')}</button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="card empty-state">{tr('لا توجد عقارات مطابقة لهذا الفلتر حالياً.', 'No properties match this filter.')}</div>
          )}
        </div>
      </section>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ position: 'relative', height: 240 }}>
              <img src={assetUrl(selected.image)} alt={isEn ? selected.nameEn : selected.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <button
                className="btn btn-light btn-sm"
                onClick={() => setSelected(null)}
                style={{ position: 'absolute', top: '1rem', left: isEn ? 'auto' : '1rem', right: isEn ? '1rem' : 'auto' }}
              >
                <X size={16} />
              </button>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h2 style={{ fontWeight: 900, margin: 0 }}>{isEn ? selected.nameEn : selected.name}</h2>
                <span className="badge badge-warning">{isEn ? selected.statusEn : selected.status}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                <Building2 size={15} />
                <span>{isEn ? `${selected.cityEn} — ${selected.districtEn} · ${selected.areaRangeEn}` : `${selected.city} — ${selected.district} · مساحات ${selected.areaRange}`}</span>
              </div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.1rem' }}>{isEn ? selected.descriptionEn : selected.description}</p>
              <div className="grid-2" style={{ marginBottom: '1.1rem' }}>
                <div className="preview-kpi">
                  <small>{tr('نطاق الإيجار الشهري', 'Monthly Rent Range')}</small>
                  <strong style={{ color: 'var(--primary)' }}>{isEn ? selected.rentRangeEn : selected.rentRange}</strong>
                </div>
                <div className="preview-kpi">
                  <small>{tr('العائد الشهري المتوقع', 'Expected Monthly Revenue')}</small>
                  <strong>{selected.monthlyRevenue.toLocaleString('en-US')} {tr('ج.م', 'EGP')}</strong>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1.25rem' }}>
                {(isEn ? selected.highlightsEn : selected.highlights).map((h) => (
                  <div key={h} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.86rem' }}>
                    <CheckCircle2 size={15} color="var(--success)" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'flex-end' }}>
                <button className="btn btn-outline" onClick={() => setSelected(null)}>{tr('إغلاق', 'Close')}</button>
                <Link to="/login" className="btn btn-primary">
                  <span>{tr('إدارة داخل اللوحة', 'Manage in Dashboard')}</span>
                  <Arrow size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </PublicLayout>
  )
}
