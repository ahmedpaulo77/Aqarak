import { FormEvent, useEffect, useState } from 'react'
import { Building2, Plus, X, MapPin } from 'lucide-react'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useLang } from '../../context/LangContext'
import { formatMoney, UNIT_STATUS_META, UNIT_TYPE_LABELS } from '../../lib/format'

const UNIT_TYPE_EN: Record<string, string> = { APARTMENT: 'Apartment', OFFICE: 'Office', SHOP: 'Retail Shop', VILLA: 'Villa' }
const UNIT_STATUS_EN: Record<string, string> = { RENTED: 'Rented', AVAILABLE: 'Available', MAINTENANCE: 'Maintenance' }

interface Unit {
  id: string
  unitNumber: string
  floor: number
  type: string
  area: number
  rooms: number
  defaultRent: number
  status: string
  contracts: { tenant: { name: string; phone: string } }[]
}

interface Property {
  id: string
  name: string
  city: string
  district: string
  address: string
  floorsCount: number
  owner: { id: string; name: string; commissionRate: number }
  units: Unit[]
}

interface Owner {
  id: string
  name: string
}

export function Properties() {
  const { user } = useAuth()
  const { tr, isEn } = useLang()
  const [properties, setProperties] = useState<Property[]>([])
  const [owners, setOwners] = useState<Owner[]>([])
  const [showPropModal, setShowPropModal] = useState(false)
  const [showUnitModal, setShowUnitModal] = useState<string | null>(null)
  const [error, setError] = useState('')

  const [propForm, setPropForm] = useState({
    ownerId: '',
    name: '',
    city: 'القاهرة',
    district: '',
    address: '',
    floorsCount: '4',
  })

  const [unitForm, setUnitForm] = useState({
    unitNumber: '',
    floor: '1',
    type: 'APARTMENT',
    area: '140',
    rooms: '3',
    defaultRent: '15000',
  })

  const money = (v: number) => (isEn ? `${Math.round(v || 0).toLocaleString('en-US')} EGP` : formatMoney(v))

  const load = async () => {
    try {
      const [propsData, ownersData] = await Promise.all([
        api<Property[]>('/properties'),
        api<Owner[]>('/people/owners'),
      ])
      setProperties(propsData)
      setOwners(ownersData)
      if (!propForm.ownerId && ownersData[0]) {
        setPropForm((prev) => ({ ...prev, ownerId: ownersData[0].id }))
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : tr('تعذر تحميل العقارات', 'Failed to load properties'))
    }
  }

  useEffect(() => {
    void load()
  }, [])

  const handleAddProperty = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      await api('/properties', {
        method: 'POST',
        body: JSON.stringify({ ...propForm, floorsCount: Number(propForm.floorsCount) }),
      })
      setShowPropModal(false)
      setPropForm({ ownerId: owners[0]?.id || '', name: '', city: 'القاهرة', district: '', address: '', floorsCount: '4' })
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : tr('تعذر إضافة العقار', 'Failed to add property'))
    }
  }

  const handleAddUnit = async (e: FormEvent) => {
    e.preventDefault()
    if (!showUnitModal) return
    setError('')
    try {
      await api('/properties/units', {
        method: 'POST',
        body: JSON.stringify({
          propertyId: showUnitModal,
          unitNumber: unitForm.unitNumber,
          floor: Number(unitForm.floor),
          type: unitForm.type,
          area: Number(unitForm.area),
          rooms: Number(unitForm.rooms),
          defaultRent: Number(unitForm.defaultRent),
        }),
      })
      setShowUnitModal(null)
      setUnitForm({ unitNumber: '', floor: '1', type: 'APARTMENT', area: '140', rooms: '3', defaultRent: '15000' })
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : tr('تعذر إضافة الوحدة', 'Failed to add unit'))
    }
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>{tr('العمارات والوحدات', 'Properties & Units')}</h1>
          <p>{tr('استعراض المباني العقارية والوحدات السكنية والتجارية وحالة إشغال كل وحدة.', 'Manage buildings, residential/commercial units, and live occupancy status.')}</p>
        </div>
        {user?.role === 'ADMIN' && (
          <button className="btn btn-primary btn-sm" onClick={() => setShowPropModal(true)}>
            <Plus size={16} />
            <span>{tr('إضافة عمارة جديدة', 'Add Property')}</span>
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {properties.map((prop) => {
          const rented = prop.units.filter((u) => u.status === 'RENTED').length
          return (
            <div className="card" key={prop.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div className="feature-icon" style={{ margin: 0 }}>
                    <Building2 size={22} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0 }}>{prop.name}</h3>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <MapPin size={14} />
                      <span>{prop.city} — {prop.district} ({prop.address})</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="badge badge-muted">{tr('المالك:', 'Owner:')} {prop.owner.name}</span>
                  <span className="badge badge-success">{rented} / {prop.units.length} {tr('مؤجرة', 'rented')}</span>
                  {user?.role === 'ADMIN' && (
                    <button className="btn btn-outline btn-sm" onClick={() => setShowUnitModal(prop.id)}>
                      <Plus size={14} />
                      <span>{tr('إضافة وحدة', 'Add Unit')}</span>
                    </button>
                  )}
                </div>
              </div>

              {prop.units.length === 0 ? (
                <div className="empty-state" style={{ padding: '1rem 0' }}>{tr('لا توجد وحدات مضافة بعد.', 'No units added yet.')}</div>
              ) : (
                <div className="grid-4">
                  {prop.units.map((unit) => {
                    const meta = UNIT_STATUS_META[unit.status] || { label: unit.status, badge: 'badge-muted' }
                    const tenant = unit.contracts[0]?.tenant
                    return (
                      <div key={unit.id} style={{ background: 'var(--surface-2)', borderRadius: 12, padding: '0.85rem', border: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                          <strong>{tr('وحدة', 'Unit')} {unit.unitNumber}</strong>
                          <span className={`badge ${meta.badge}`}>{isEn ? UNIT_STATUS_EN[unit.status] || meta.label : meta.label}</span>
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          {isEn ? UNIT_TYPE_EN[unit.type] || unit.type : UNIT_TYPE_LABELS[unit.type] || unit.type} · {tr('الدور', 'Floor')} {unit.floor} · {unit.area} {tr('م²', 'sqm')}
                        </div>
                        <div style={{ fontWeight: 800, color: 'var(--primary)', marginTop: '0.35rem' }}>
                          {money(unit.defaultRent)} <small style={{ color: 'var(--text-muted)', fontWeight: 600 }}>/ {tr('شهر', 'mo')}</small>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                          {tenant ? `${tr('المستأجر:', 'Tenant:')} ${tenant.name}` : tr('غير مؤجرة حالياً', 'Currently vacant')}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {showPropModal && (
        <div className="modal-backdrop" onClick={() => setShowPropModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{tr('إضافة عمارة جديدة', 'Add New Property')}</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowPropModal(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleAddProperty} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="field">
                <label>{tr('اسم العقار / العمارة', 'Property Name')}</label>
                <input className="input" required value={propForm.name} onChange={(e) => setPropForm({ ...propForm, name: e.target.value })} placeholder={tr('مثال: برج السلام', 'e.g. Al-Salam Tower')} />
              </div>
              <div className="field">
                <label>{tr('المالك', 'Owner')}</label>
                <select className="select" required value={propForm.ownerId} onChange={(e) => setPropForm({ ...propForm, ownerId: e.target.value })}>
                  {owners.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                </select>
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>{tr('المدينة', 'City')}</label>
                  <input className="input" required value={propForm.city} onChange={(e) => setPropForm({ ...propForm, city: e.target.value })} />
                </div>
                <div className="field">
                  <label>{tr('الحي / المنطقة', 'District')}</label>
                  <input className="input" required value={propForm.district} onChange={(e) => setPropForm({ ...propForm, district: e.target.value })} />
                </div>
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>{tr('العنوان التفصيلي', 'Address')}</label>
                  <input className="input" required value={propForm.address} onChange={(e) => setPropForm({ ...propForm, address: e.target.value })} />
                </div>
                <div className="field">
                  <label>{tr('عدد الأدوار', 'Floors')}</label>
                  <input className="input" type="number" min={1} required value={propForm.floorsCount} onChange={(e) => setPropForm({ ...propForm, floorsCount: e.target.value })} />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowPropModal(false)}>{tr('إلغاء', 'Cancel')}</button>
                <button type="submit" className="btn btn-primary">{tr('حفظ العقار', 'Save Property')}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showUnitModal && (
        <div className="modal-backdrop" onClick={() => setShowUnitModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{tr('إضافة وحدة جديدة', 'Add New Unit')}</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowUnitModal(null)}><X size={18} /></button>
            </div>
            <form onSubmit={handleAddUnit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="form-grid">
                <div className="field">
                  <label>{tr('رقم الوحدة', 'Unit Number')}</label>
                  <input className="input" required value={unitForm.unitNumber} onChange={(e) => setUnitForm({ ...unitForm, unitNumber: e.target.value })} placeholder="A-302" />
                </div>
                <div className="field">
                  <label>{tr('النوع', 'Type')}</label>
                  <select className="select" value={unitForm.type} onChange={(e) => setUnitForm({ ...unitForm, type: e.target.value })}>
                    <option value="APARTMENT">{tr('شقة', 'Apartment')}</option>
                    <option value="OFFICE">{tr('مكتب إداري', 'Office')}</option>
                    <option value="SHOP">{tr('محل تجاري', 'Retail Shop')}</option>
                    <option value="VILLA">{tr('فيلا', 'Villa')}</option>
                  </select>
                </div>
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>{tr('الدور', 'Floor')}</label>
                  <input className="input" type="number" min={0} required value={unitForm.floor} onChange={(e) => setUnitForm({ ...unitForm, floor: e.target.value })} />
                </div>
                <div className="field">
                  <label>{tr('المساحة (م²)', 'Area (sqm)')}</label>
                  <input className="input" type="number" min={10} required value={unitForm.area} onChange={(e) => setUnitForm({ ...unitForm, area: e.target.value })} />
                </div>
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>{tr('عدد الغرف', 'Rooms')}</label>
                  <input className="input" type="number" min={0} required value={unitForm.rooms} onChange={(e) => setUnitForm({ ...unitForm, rooms: e.target.value })} />
                </div>
                <div className="field">
                  <label>{tr('الإيجار الشهري الافتراضي (ج.م)', 'Default Monthly Rent (EGP)')}</label>
                  <input className="input" type="number" min={100} required value={unitForm.defaultRent} onChange={(e) => setUnitForm({ ...unitForm, defaultRent: e.target.value })} />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowUnitModal(null)}>{tr('إلغاء', 'Cancel')}</button>
                <button type="submit" className="btn btn-primary">{tr('حفظ الوحدة', 'Save Unit')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
